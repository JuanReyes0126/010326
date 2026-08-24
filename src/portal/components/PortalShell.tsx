import { useState, type ReactNode } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Logo } from "../../components/Logo";
import { Icon } from "../../components/Icons";
import { usePortalAuth } from "../lib/auth";
import { maskMemberNo, mockNotifications } from "../data/mock";
import { Modal } from "./ui";
import { cx } from "../../lib/utils";
import type { IconName } from "../../data/siteConfig";

/* ============================================================
   SHELL DEL PORTAL — sidebar (desktop) + bottom nav (móvil)
   ============================================================ */

const NAV: { to: string; label: string; icon: IconName; end?: boolean }[] = [
  { to: "/portal/inicio", label: "Inicio", icon: "home", end: true },
  { to: "/portal/productos", label: "Mis productos", icon: "piggy" },
  { to: "/portal/movimientos", label: "Movimientos", icon: "pulse" },
  { to: "/portal/solicitudes", label: "Solicitudes", icon: "doc" },
  { to: "/portal/estados", label: "Estados de cuenta", icon: "calculator" },
  { to: "/portal/documentos", label: "Documentos", icon: "briefcase" },
  { to: "/portal/notificaciones", label: "Notificaciones", icon: "bell" as IconName },
  { to: "/portal/perfil", label: "Mi perfil", icon: "user" },
];

const MOBILE_NAV = NAV.slice(0, 4);

function NavItem({ to, label, icon, end, onNavigate, dark = false }: { to: string; label: string; icon: IconName; end?: boolean; onNavigate?: () => void; dark?: boolean }) {
  return (
    <NavLink
      to={to}
      end={end}
      onClick={onNavigate}
      className={({ isActive }) =>
        cx(
          "group flex items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-bold transition-all duration-200",
          dark
            ? isActive
              ? "bg-white/10 text-white shadow-[inset_2.5px_0_0_var(--accent)]"
              : "text-white/60 hover:bg-white/5 hover:text-white"
            : isActive
              ? "bg-primary-soft text-primary-dark"
              : "text-inktext/70 hover:bg-background hover:text-primary"
        )
      }
    >
      <Icon name={icon} className="h-5 w-5 flex-none" strokeWidth={1.9} />
      <span className="truncate">{label}</span>
    </NavLink>
  );
}

function greeting(): string {
  const h = new Date().getHours();
  if (h < 6) return "Buenas noches";
  if (h < 12) return "Buenos días";
  if (h < 19) return "Buenas tardes";
  return "Buenas noches";
}

export function PortalShell({ children }: { children: ReactNode }) {
  const { member, logout, idleSecondsLeft, extendSession } = usePortalAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmLogout, setConfirmLogout] = useState(false);
  const unread = mockNotifications.filter((n) => !n.read).length;

  const doLogout = (reason?: string) => {
    setConfirmLogout(false);
    setMenuOpen(false);
    logout(reason);
    navigate("/portal");
  };

  return (
    <div className="flex min-h-screen bg-background">
      {/* Cinta DEMO */}
      <div className="fixed inset-x-0 top-0 z-[105] bg-warning px-4 py-1.5 text-center text-[11px] font-black uppercase tracking-[0.14em] text-white">
        Entorno de demostración · Los datos mostrados son ficticios y no representan información real
      </div>

      {/* Sidebar (desktop) */}
      <aside className="noise fixed inset-y-0 left-0 z-[95] hidden w-[248px] flex-col bg-ink pt-8 text-white lg:flex">
        <div className="border-b border-white/10 px-5 pb-5 pt-4">
          <Logo light compact />
          <p className="mt-3 rounded-md bg-white/6 px-3 py-2 text-[11px] font-black uppercase tracking-[0.16em] text-accent">
            Portal del Socio
          </p>
        </div>
        <nav aria-label="Navegación del portal" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
          {NAV.map((item) => (
            <NavItem key={item.to} {...item} dark />
          ))}
        </nav>
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-lg bg-white/5 p-3">
            <span className="flex h-9 w-9 flex-none items-center justify-center rounded-full bg-accent font-display text-sm font-black text-primary-deep">
              {member?.fullName.charAt(0)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[13px] font-extrabold">{member?.fullName.split(" ")[0]}</p>
              <p className="text-[11px] font-semibold text-white/50">Socio {member ? maskMemberNo(member.memberNo) : ""}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setConfirmLogout(true)}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-white/15 py-2.5 text-[13px] font-bold text-white/75 transition-colors hover:border-danger hover:text-white"
          >
            <Icon name="lock" className="h-4 w-4" strokeWidth={2} />
            Cerrar sesión
          </button>
        </div>
      </aside>

      {/* Columna principal */}
      <div className="flex min-w-0 flex-1 flex-col lg:pl-[248px]">
        {/* Topbar */}
        <header className="sticky top-[26px] z-[90] border-b border-line bg-surface/92 pt-0 backdrop-blur-md">
          <div className="flex items-center justify-between gap-4 px-4 py-3 md:px-8">
            <div className="flex items-center gap-3 lg:hidden">
              <Logo compact />
            </div>
            <p className="hidden text-[13px] font-bold text-muted lg:block">
              {greeting()} — <span className="text-inktext">{member?.fullName.split(" ")[0]}</span> · Socio {member ? maskMemberNo(member.memberNo) : ""}
            </p>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => navigate("/portal/notificaciones")}
                className="relative flex h-10 w-10 items-center justify-center rounded-lg border border-line text-inktext transition-colors hover:border-primary hover:text-primary"
                aria-label={`Notificaciones (${unread} sin leer)`}
              >
                <Icon name="mail" className="h-5 w-5" />
                {unread > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-danger text-[10px] font-black text-white">
                    {unread}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => doLogout()}
                className="hidden h-10 items-center gap-2 rounded-lg border border-line px-3.5 text-[13px] font-bold text-inktext transition-colors hover:border-danger hover:text-danger sm:flex lg:hidden"
              >
                <Icon name="lock" className="h-4 w-4" strokeWidth={2} />
                Salir
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 pb-28 md:px-8 md:py-8 lg:pb-10">
          <div className="mx-auto max-w-6xl">{children}</div>
        </main>
      </div>

      {/* Bottom nav (móvil) */}
      <nav
        aria-label="Navegación del portal"
        className="fixed inset-x-0 bottom-0 z-[95] border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
      >
        <div className="grid grid-cols-5">
          {MOBILE_NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cx(
                  "flex min-h-[58px] flex-col items-center justify-center gap-1 px-1 text-[10px] font-extrabold transition-colors",
                  isActive ? "text-primary" : "text-muted"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span className={cx("flex h-7 w-12 items-center justify-center rounded-full transition-colors", isActive && "bg-primary-soft")}>
                    <Icon name={item.icon} className="h-5 w-5" strokeWidth={2} />
                  </span>
                  {item.label.split(" ")[0] === "Mis" ? item.label.split(" ")[1] : item.label.split(" ")[0]}
                </>
              )}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="flex min-h-[58px] flex-col items-center justify-center gap-1 text-[10px] font-extrabold text-muted"
            aria-label="Más opciones"
          >
            <span className="flex h-7 w-12 items-center justify-center rounded-full">
              <Icon name="menu" className="h-5 w-5" strokeWidth={2} />
            </span>
            Más
          </button>
        </div>
      </nav>

      {/* Hoja "Más" (móvil) */}
      <Modal open={menuOpen} onClose={() => setMenuOpen(false)} title="Más opciones">
        <nav aria-label="Más opciones del portal" className="space-y-1">
          {NAV.slice(4).map((item) => (
            <NavItem key={item.to} {...item} onNavigate={() => setMenuOpen(false)} />
          ))}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setConfirmLogout(true);
            }}
            className="flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-bold text-danger transition-colors hover:bg-danger/8"
          >
            <Icon name="lock" className="h-5 w-5" strokeWidth={2} />
            Cerrar sesión
          </button>
        </nav>
      </Modal>

      {/* Confirmación de salida */}
      <Modal open={confirmLogout} onClose={() => setConfirmLogout(false)} title="¿Cerrar sesión?">
        <p className="text-sm leading-relaxed text-muted">
          Por tu seguridad, cerraremos tu sesión en este dispositivo. Podrás volver a entrar cuando lo necesites.
        </p>
        <div className="mt-6 flex gap-3">
          <button type="button" onClick={() => setConfirmLogout(false)} className="btn btn-outline flex-1">
            Cancelar
          </button>
          <button type="button" onClick={() => doLogout()} className="btn btn-primary flex-1 !bg-danger hover:!bg-[#9a2f27]">
            Cerrar sesión
          </button>
        </div>
      </Modal>

      {/* Aviso de inactividad: decisión explícita, sin cierres silenciosos */}
      <Modal open={idleSecondsLeft !== null} onClose={extendSession} title="¿Sigues ahí?" lockClose>
        <div className="text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-warning/12 text-warning">
            <Icon name="clock" className="h-7 w-7" />
          </span>
          <p
            className="mt-4 font-display text-5xl font-black tabular-nums tracking-tight text-inktext"
            aria-live="polite"
          >
            {idleSecondsLeft}
            <span className="ml-1 text-lg font-extrabold text-muted">s</span>
          </p>
          <p className="mx-auto mt-3 max-w-xs text-sm leading-relaxed text-muted">
            Por tu seguridad, tu sesión expira por inactividad. Si sigues aquí, mantén tu sesión activa.
          </p>
          {/* Barra que se agota con los segundos restantes */}
          <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-line/80" aria-hidden="true">
            <div
              className="h-full rounded-full bg-warning transition-[width] duration-1000 ease-linear"
              style={{ width: `${((idleSecondsLeft ?? 0) / 60) * 100}%` }}
            />
          </div>
          <div className="mt-6 flex gap-3">
            <button type="button" onClick={() => doLogout("Cierre por inactividad (elección del socio)")} className="btn btn-outline flex-1">
              Cerrar sesión
            </button>
            <button type="button" onClick={extendSession} className="btn btn-primary flex-1" autoFocus>
              <Icon name="check" className="h-4.5 w-4.5" strokeWidth={2.4} />
              Mantener sesión activa
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
