import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../../components/Icons";
import { usePortalAuth } from "../lib/auth";
import {
  fmtDate,
  maskMemberNo,
  mockAccounts,
  mockApplications,
  mockLoans,
  mockNotifications,
  mockTransactions,
} from "../data/mock";
import { Amount, DashboardSkeleton, StatCard, StatusChip } from "../components/ui";
import { cx, formatDOP, usePageMeta } from "../../lib/utils";

/* ============================================================
   DASHBOARD — DEMO (datos ficticios)
   ============================================================ */

export function PortalDashboard() {
  usePageMeta("Inicio | Portal del Socio — Cooperativa San Francisco Javier (DEMO)");
  const { member } = usePortalAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 700);
    return () => window.clearTimeout(t);
  }, []);

  const savings = useMemo(() => mockAccounts.filter((a) => a.type !== "APORTACIONES"), []);
  const contributions = useMemo(() => mockAccounts.find((a) => a.type === "APORTACIONES"), []);
  const totalSavings = savings.reduce((sum, a) => sum + a.availableBalance, 0);
  const totalOutstanding = mockLoans.reduce((sum, l) => sum + l.outstandingBalance, 0);
  const nextLoan = mockLoans[0];
  const recentTx = mockTransactions.slice(0, 6);
  const unreadNotes = mockNotifications.filter((n) => !n.read);

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Buenos días" : hour < 19 ? "Buenas tardes" : "Buenas noches";

  if (loading) return <DashboardSkeleton />;

  return (
    <div className="space-y-8">
      {/* Saludo */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="kicker !text-[11px]">Portal del Socio</p>
          <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-inktext md:text-3xl">
            {greeting}, {member?.fullName.split(" ")[0]}
          </h1>
          <p className="mt-1.5 text-sm font-semibold text-muted">
            Socio {member ? maskMemberNo(member.memberNo) : ""} · Miembro desde {member ? fmtDate(member.memberSince) : ""}
          </p>
        </div>
        <Link to="/portal/solicitudes/nueva" className="btn btn-primary btn-sm">
          <Icon name="arrowUpRight" className="h-4 w-4" strokeWidth={2.2} />
          Solicitar préstamo
        </Link>
      </div>

      {/* Resumen financiero */}
      <section aria-label="Resumen financiero" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Ahorros"
          value={formatDOP(totalSavings)}
          hint={`${savings.length} cuentas activas`}
          tone="dark"
          icon={<span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-accent"><Icon name="piggy" className="h-5 w-5" /></span>}
        />
        <StatCard
          label="Aportaciones"
          value={contributions ? formatDOP(contributions.availableBalance) : "—"}
          hint="Capital social"
          icon={<span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-primary"><Icon name="handHeart" className="h-5 w-5" /></span>}
        />
        <StatCard
          label="Préstamos — Balance pendiente"
          value={formatDOP(totalOutstanding)}
          hint={`${mockLoans.length} préstamos vigentes`}
          icon={<span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary-soft text-primary"><Icon name="briefcase" className="h-5 w-5" /></span>}
        />
        <StatCard
          label="Próximo pago"
          value={formatDOP(nextLoan.installment)}
          hint={<>Vence el <strong className="text-inktext">{fmtDate(nextLoan.nextDueDate)}</strong></>}
          tone="gold"
          icon={<span className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/20 text-accent-dark"><Icon name="calendar" className="h-5 w-5" /></span>}
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
        {/* Movimientos recientes */}
        <section aria-label="Movimientos recientes" className="rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow-card)]">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-lg font-extrabold text-inktext">Movimientos recientes</h2>
            <Link to="/portal/movimientos" className="link-line text-[13px] font-extrabold text-primary">Ver todos</Link>
          </div>
          <ul className="mt-4 divide-y divide-line/70">
            {recentTx.map((tx) => (
              <li key={tx.id} className="flex items-center gap-3.5 py-3">
                <span className={cx("flex h-9 w-9 flex-none items-center justify-center rounded-full", tx.kind === "ENTRADA" ? "bg-success/10 text-success" : "bg-danger/8 text-danger")}>
                  <Icon name={tx.kind === "ENTRADA" ? "arrow" : "arrow"} className={cx("h-4 w-4", tx.kind === "SALIDA" && "rotate-[135deg]", tx.kind === "ENTRADA" && "-rotate-45")} strokeWidth={2.2} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-bold text-inktext">{tx.description}</p>
                  <p className="text-[11.5px] font-semibold text-muted">{tx.accountLabel} · {fmtDate(tx.postedAt)}</p>
                </div>
                <Amount value={tx.amount} sign={tx.kind === "ENTRADA" ? "+" : "-"} />
              </li>
            ))}
          </ul>
        </section>

        {/* Columna derecha */}
        <div className="space-y-6">
          {/* Próximos pagos */}
          <section aria-label="Próximos pagos" className="rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow-card)]">
            <h2 className="font-display text-lg font-extrabold text-inktext">Próximos pagos</h2>
            <ul className="mt-4 space-y-3">
              {mockLoans.map((loan) => (
                <li key={loan.id} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-background/60 px-4 py-3">
                  <div className="min-w-0">
                    <p className="truncate text-[13px] font-bold text-inktext">{loan.type}</p>
                    <p className="text-[11.5px] font-semibold text-muted">Vence {fmtDate(loan.nextDueDate)}</p>
                  </div>
                  <span className="text-[13.5px] font-extrabold tabular-nums text-inktext">{formatDOP(loan.installment)}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Solicitudes en proceso */}
          <section aria-label="Solicitudes en proceso" className="rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-lg font-extrabold text-inktext">Solicitudes</h2>
              <Link to="/portal/solicitudes" className="link-line text-[13px] font-extrabold text-primary">Ver todas</Link>
            </div>
            {mockApplications.length === 0 ? (
              <p className="mt-3 text-sm text-muted">No tienes solicitudes en proceso.</p>
            ) : (
              <ul className="mt-4 space-y-3">
                {mockApplications.map((app) => (
                  <li key={app.id} className="rounded-lg border border-line bg-background/60 px-4 py-3">
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-[13px] font-bold text-inktext">{app.productType}</p>
                      <StatusChip status={app.status} />
                    </div>
                    <p className="mt-1 text-[11.5px] font-semibold text-muted">{app.id} · {formatDOP(app.amount)}</p>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Notificaciones */}
          <section aria-label="Notificaciones" className="rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow-card)]">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-lg font-extrabold text-inktext">Notificaciones</h2>
              <Link to="/portal/notificaciones" className="link-line text-[13px] font-extrabold text-primary">Ver todas</Link>
            </div>
            <ul className="mt-4 space-y-3">
              {unreadNotes.slice(0, 2).map((n) => (
                <li key={n.id} className="flex items-start gap-3">
                  <span className="mt-1.5 h-2 w-2 flex-none rounded-full bg-accent" aria-hidden="true" />
                  <div>
                    <p className="text-[13px] font-bold text-inktext">{n.title}</p>
                    <p className="text-[11.5px] font-semibold text-muted">{fmtDate(n.createdAt)}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      {/* Accesos rápidos */}
      <section aria-label="Accesos rápidos">
        <h2 className="font-display text-lg font-extrabold text-inktext">Accesos rápidos</h2>
        <div className="mt-4 grid grid-cols-2 gap-3.5 sm:grid-cols-3 xl:grid-cols-6">
          {[
            { to: "/portal/solicitudes/nueva", label: "Solicitar préstamo", icon: "arrowUpRight" as const },
            { to: "/portal/estados", label: "Estado de cuenta", icon: "calculator" as const },
            { to: "/portal/productos", label: "Mis préstamos", icon: "briefcase" as const },
            { to: "/portal/productos", label: "Mis ahorros", icon: "piggy" as const },
            { to: "/portal/documentos", label: "Documentos", icon: "doc" as const },
            { to: "/portal/perfil", label: "Actualizar datos", icon: "user" as const },
          ].map((q) => (
            <Link
              key={q.label}
              to={q.to}
              className="group flex flex-col items-center gap-2.5 rounded-xl border border-line bg-surface px-3 py-5 text-center shadow-[var(--shadow-card)] transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[var(--shadow-lift)]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft/70 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white">
                <Icon name={q.icon} className="h-5.5 w-5.5" strokeWidth={2} />
              </span>
              <span className="text-[12px] font-extrabold leading-tight text-inktext">{q.label}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
