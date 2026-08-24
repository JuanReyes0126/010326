import { useState } from "react";
import { Icon } from "../../components/Icons";
import { fmtDate, mockNotifications } from "../data/mock";
import { EmptyState, PageTitle } from "../components/ui";
import { cx, usePageMeta } from "../../lib/utils";
import type { NotificationCategory } from "../types";

/* ============================================================
   NOTIFICACIONES — DEMO
   ============================================================ */

const catMeta: Record<NotificationCategory, { label: string; icon: "doc" | "calendar" | "briefcase" | "users" | "shield" }> = {
  SOLICITUD: { label: "Solicitudes", icon: "doc" },
  PAGO: { label: "Pagos", icon: "calendar" },
  DOCUMENTO: { label: "Documentos", icon: "briefcase" },
  INSTITUCIONAL: { label: "Institucional", icon: "users" },
  SEGURIDAD: { label: "Seguridad", icon: "shield" },
};

export function PortalNotifications() {
  usePageMeta("Notificaciones | Portal del Socio — Cooperativa San Francisco Javier (DEMO)");
  const [items, setItems] = useState(mockNotifications);
  const unread = items.filter((n) => !n.read).length;

  const markRead = (id: string) => setItems((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  const markAll = () => setItems((prev) => prev.map((n) => ({ ...n, read: true })));

  return (
    <div className="space-y-7">
      <PageTitle
        kicker="Notificaciones"
        title="Centro de notificaciones"
        desc={`${unread} ${unread === 1 ? "notificación" : "notificaciones"} sin leer. Por privacidad, no mostramos información financiera sensible fuera del portal.`}
        actions={
          unread > 0 ? (
            <button type="button" onClick={markAll} className="btn btn-outline btn-sm">
              Marcar todas como leídas
            </button>
          ) : undefined
        }
      />

      {items.length === 0 ? (
        <EmptyState icon="chat" title="Sin notificaciones" text="Cuando la cooperativa tenga algo que comunicarte, aparecerá aquí." />
      ) : (
        <ul className="space-y-3.5">
          {items.map((n) => (
            <li
              key={n.id}
              className={cx(
                "flex items-start gap-4 rounded-xl border p-5 transition-all",
                n.read ? "border-line bg-surface" : "border-primary/30 bg-primary-soft/40 shadow-[var(--shadow-card)]"
              )}
            >
              <span className={cx("flex h-10 w-10 flex-none items-center justify-center rounded-lg", n.read ? "bg-background text-muted" : "bg-primary text-white")}>
                <Icon name={catMeta[n.category].icon} className="h-5 w-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <p className={cx("text-[14px] font-extrabold", n.read ? "text-inktext/80" : "text-inktext")}>{n.title}</p>
                  <span className="rounded-full bg-background px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wide text-muted">{catMeta[n.category].label}</span>
                  {!n.read && <span className="h-2 w-2 rounded-full bg-accent" aria-label="Sin leer" />}
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{n.body}</p>
                <div className="mt-2.5 flex items-center gap-4">
                  <span className="text-[11.5px] font-semibold text-muted">{fmtDate(n.createdAt)}</span>
                  {!n.read && (
                    <button type="button" onClick={() => markRead(n.id)} className="link-line text-[12px] font-extrabold text-primary">
                      Marcar como leída
                    </button>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
