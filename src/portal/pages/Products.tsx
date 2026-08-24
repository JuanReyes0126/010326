import { useState } from "react";
import { Icon } from "../../components/Icons";
import {
  fmtDate,
  mockAccounts,
  mockContributions,
  mockLoans,
  mockLoanPayments,
} from "../data/mock";
import { PageTitle, ProgressBar, StatusChip } from "../components/ui";
import { cx, formatDOP, usePageMeta } from "../../lib/utils";

/* ============================================================
   MIS PRODUCTOS — DEMO (datos ficticios)
   ============================================================ */

type Tab = "ahorros" | "aportaciones" | "prestamos";

export function PortalProducts() {
  usePageMeta("Mis productos | Portal del Socio — Cooperativa San Francisco Javier (DEMO)");
  const [tab, setTab] = useState<Tab>("ahorros");
  const [openLoan, setOpenLoan] = useState<string | null>(null);

  const savingsAccounts = mockAccounts.filter((a) => a.type !== "APORTACIONES");
  const contributionAccount = mockAccounts.find((a) => a.type === "APORTACIONES");

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "ahorros", label: "Ahorros", count: savingsAccounts.length },
    { id: "aportaciones", label: "Aportaciones", count: contributionAccount ? 1 : 0 },
    { id: "prestamos", label: "Préstamos", count: mockLoans.length },
  ];

  return (
    <div className="space-y-7">
      <PageTitle
        kicker="Mis productos"
        title="Tus productos con la cooperativa"
        desc="Consulta el detalle de tus ahorros, aportaciones y préstamos. Todos los datos mostrados son ficticios (demo)."
      />

      {/* Pestañas */}
      <div role="tablist" aria-label="Tipo de producto" className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={cx(
              "flex flex-none items-center gap-2 rounded-lg border px-4 py-2.5 font-display text-sm font-extrabold transition-all",
              tab === t.id ? "border-primary bg-primary text-white" : "border-line bg-surface text-inktext/70 hover:border-primary/40 hover:text-primary"
            )}
          >
            {t.label}
            <span className={cx("rounded-full px-2 py-0.5 text-[11px] font-black", tab === t.id ? "bg-white/20" : "bg-primary-soft text-primary-dark")}>{t.count}</span>
          </button>
        ))}
      </div>

      {/* AHORROS */}
      {tab === "ahorros" && (
        <div className="grid gap-5 md:grid-cols-2">
          {savingsAccounts.map((acc) => (
            <article key={acc.id} className="card card-hover rounded-xl p-6">
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <Icon name="piggy" className="h-6 w-6" />
                </span>
                <span className="font-mono text-[12px] font-bold text-muted">{acc.maskedNumber}</span>
              </div>
              <h3 className="mt-4 font-display text-lg font-extrabold text-inktext">{acc.productName}</h3>
              {acc.goal && <p className="mt-0.5 text-[12.5px] font-bold text-accent-dark">{acc.goal}</p>}
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-muted">Balance disponible</p>
                  <p className="mt-1 font-display text-xl font-extrabold tabular-nums text-primary-dark">{formatDOP(acc.availableBalance)}</p>
                </div>
                <div>
                  <p className="text-[11px] font-extrabold uppercase tracking-wide text-muted">Balance actual</p>
                  <p className="mt-1 font-display text-xl font-extrabold tabular-nums text-inktext">{formatDOP(acc.currentBalance)}</p>
                </div>
              </div>
              <p className="mt-4 border-t border-line pt-3.5 text-[12px] font-semibold text-muted">
                Último movimiento: {fmtDate(acc.lastMovementAt)}
              </p>
            </article>
          ))}
        </div>
      )}

      {/* APORTACIONES */}
      {tab === "aportaciones" && contributionAccount && (
        <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
          <article className="card rounded-xl p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-accent-soft text-accent-dark">
              <Icon name="handHeart" className="h-6 w-6" />
            </span>
            <h3 className="mt-4 font-display text-lg font-extrabold text-inktext">{contributionAccount.productName}</h3>
            <p className="mt-1 font-mono text-[12px] font-bold text-muted">{contributionAccount.maskedNumber}</p>
            <p className="mt-5 text-[11px] font-extrabold uppercase tracking-wide text-muted">Total aportado</p>
            <p className="mt-1 font-display text-3xl font-extrabold tabular-nums text-primary-dark">{formatDOP(contributionAccount.availableBalance)}</p>
            <p className="mt-4 border-t border-line pt-3.5 text-[12.5px] leading-relaxed text-muted">
              Tus aportaciones forman parte del capital social de la cooperativa y respaldan tu condición de socio.
            </p>
          </article>
          <article className="card rounded-xl p-6">
            <h3 className="font-display text-lg font-extrabold text-inktext">Historial de aportaciones</h3>
            <ul className="mt-4 divide-y divide-line/70">
              {mockContributions.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-4 py-2.5">
                  <span className="text-[13px] font-bold text-inktext">{c.month}</span>
                  <span className="text-[13px] font-extrabold tabular-nums text-success">+{formatDOP(c.amount)}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>
      )}

      {/* PRÉSTAMOS */}
      {tab === "prestamos" && (
        <div className="space-y-5">
          {mockLoans.map((loan) => {
            const open = openLoan === loan.id;
            const payments = mockLoanPayments.filter((p) => p.loanId === loan.id);
            return (
              <article key={loan.id} className="card overflow-hidden rounded-xl">
                <div className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3">
                        <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-soft text-primary">
                          <Icon name="briefcase" className="h-6 w-6" />
                        </span>
                        <div>
                          <h3 className="font-display text-lg font-extrabold text-inktext">{loan.type}</h3>
                          <p className="font-mono text-[12px] font-bold text-muted">{loan.maskedNumber}</p>
                        </div>
                      </div>
                    </div>
                    <StatusChip status={loan.status} />
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 xl:grid-cols-6">
                    {[
                      { l: "Monto original", v: formatDOP(loan.originalAmount) },
                      { l: "Balance pendiente", v: formatDOP(loan.outstandingBalance), strong: true },
                      { l: "Tasa (demo)", v: `${loan.ratePct.toFixed(1)}%` },
                      { l: "Cuota mensual", v: formatDOP(loan.installment) },
                      { l: "Próximo pago", v: fmtDate(loan.nextDueDate) },
                      { l: "Plazo", v: `${loan.termMonths} meses` },
                    ].map((f) => (
                      <div key={f.l}>
                        <p className="text-[10.5px] font-extrabold uppercase tracking-wide text-muted">{f.l}</p>
                        <p className={cx("mt-0.5 text-[13.5px] font-extrabold tabular-nums", f.strong ? "text-primary-dark" : "text-inktext")}>{f.v}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5">
                    <ProgressBar paid={loan.installmentsPaid} total={loan.installmentsPaid + loan.installmentsRemaining} label={`${loan.installmentsPaid} de ${loan.installmentsPaid + loan.installmentsRemaining} cuotas pagadas`} />
                  </div>

                  <button
                    type="button"
                    onClick={() => setOpenLoan(open ? null : loan.id)}
                    aria-expanded={open}
                    className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-extrabold text-primary transition-colors hover:text-primary-dark"
                  >
                    {open ? "Ocultar historial de pagos" : "Ver historial de pagos"}
                    <Icon name="chevron" className={cx("h-4 w-4 transition-transform duration-300", open ? "rotate-90" : "rotate-90", open && "-rotate-90")} strokeWidth={2.4} />
                  </button>
                </div>

                {open && (
                  <div className="anim-in border-t border-line bg-background/50 px-6 py-5" style={{ animationDuration: "0.35s" }}>
                    <table className="w-full text-left text-[13px]">
                      <thead>
                        <tr className="text-[10.5px] font-extrabold uppercase tracking-wide text-muted">
                          <th className="pb-2.5 pr-4 font-extrabold">#</th>
                          <th className="pb-2.5 pr-4 font-extrabold">Vencimiento</th>
                          <th className="pb-2.5 pr-4 font-extrabold">Pagado el</th>
                          <th className="pb-2.5 text-right font-extrabold">Monto</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line/60">
                        {payments.map((p) => (
                          <tr key={p.id}>
                            <td className="py-2.5 pr-4 font-bold tabular-nums text-inktext">{p.seq}</td>
                            <td className="py-2.5 pr-4 font-semibold text-muted">{fmtDate(p.dueDate)}</td>
                            <td className="py-2.5 pr-4 font-semibold text-success">{p.paidAt ? fmtDate(p.paidAt) : "Pendiente"}</td>
                            <td className="py-2.5 text-right font-extrabold tabular-nums text-inktext">{formatDOP(p.amount)}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
