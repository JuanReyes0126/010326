import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { Icon } from "../../components/Icons";
import { cx, formatDOP } from "../../lib/utils";

/* ============================================================
   PORTAL DEL SOCIO — UI compartida (DEMO)
   ============================================================ */

/* ---------- Chips de estado (no dependen solo del color) ---------- */
const statusStyles: Record<string, { cls: string; label: string }> = {
  VIGENTE: { cls: "bg-success/10 text-success border-success/30", label: "Vigente" },
  PAGADO: { cls: "bg-primary-soft text-primary-dark border-primary/30", label: "Pagado" },
  EN_MORA: { cls: "bg-danger/10 text-danger border-danger/30", label: "En mora" },
  RECIBIDA: { cls: "bg-primary-soft text-primary-dark border-primary/30", label: "Recibida" },
  EN_REVISION: { cls: "bg-warning/10 text-warning border-warning/35", label: "En revisión" },
  DOCS_REQUERIDOS: { cls: "bg-warning/10 text-warning border-warning/35", label: "Documentación requerida" },
  APROBADA: { cls: "bg-success/10 text-success border-success/30", label: "Aprobada" },
  RECHAZADA: { cls: "bg-danger/10 text-danger border-danger/30", label: "Rechazada" },
  ENTRADA: { cls: "bg-success/10 text-success border-success/30", label: "Entrada" },
  SALIDA: { cls: "bg-danger/8 text-danger border-danger/25", label: "Salida" },
};

export function StatusChip({ status }: { status: string }) {
  const s = statusStyles[status] ?? { cls: "bg-background text-muted border-line", label: status };
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wide", s.cls)}>
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {s.label}
    </span>
  );
}

export function DemoBadge({ className }: { className?: string }) {
  return (
    <span className={cx("inline-flex items-center gap-1.5 rounded-md border border-warning/40 bg-warning/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-warning", className)}>
      <span className="h-1.5 w-1.5 rounded-full bg-warning" aria-hidden="true" />
      Demo · Datos de prueba
    </span>
  );
}

/* ---------- Skeletons ---------- */
export function Skeleton({ className }: { className?: string }) {
  return <div className={cx("animate-pulse rounded-md bg-line/70", className)} aria-hidden="true" />;
}

export function DashboardSkeleton() {
  return (
    <div className="space-y-6" role="status" aria-label="Cargando tu resumen">
      <Skeleton className="h-8 w-64" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <Skeleton key={i} className="h-36 rounded-xl" />
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Skeleton className="h-72 rounded-xl" />
        <Skeleton className="h-72 rounded-xl" />
      </div>
      <span className="sr-only">Cargando…</span>
    </div>
  );
}

/* ---------- Empty state ---------- */
export function EmptyState({ icon, title, text, action }: { icon: "doc" | "pulse" | "coin" | "bell" | "chat"; title: string; text: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-line bg-surface/60 px-6 py-14 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft/70 text-primary">
        <Icon name={icon} className="h-7 w-7" />
      </span>
      <h3 className="mt-4 font-display text-lg font-extrabold text-inktext">{title}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">{text}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

/* ---------- Tarjeta de balance ---------- */
export function StatCard({
  label,
  value,
  hint,
  tone = "light",
  icon,
}: {
  label: string;
  value: string;
  hint?: ReactNode;
  tone?: "light" | "dark" | "gold";
  icon?: ReactNode;
}) {
  return (
    <div
      className={cx(
        "relative overflow-hidden rounded-xl border p-5 transition-all duration-300 hover:-translate-y-0.5",
        tone === "dark" && "border-white/10 bg-ink text-white shadow-[var(--shadow-card)]",
        tone === "gold" && "border-accent/40 bg-accent-soft/50",
        tone === "light" && "border-line bg-surface shadow-[var(--shadow-card)]"
      )}
    >
      <div className="flex items-center justify-between gap-3">
        <p className={cx("text-[11px] font-extrabold uppercase tracking-[0.14em]", tone === "dark" ? "text-white/55" : "text-muted")}>{label}</p>
        {icon}
      </div>
      <p className={cx("mt-3 font-display text-2xl font-extrabold tracking-tight tabular-nums", tone === "dark" ? "text-white" : "text-inktext")}>{value}</p>
      {hint && <div className={cx("mt-2 text-[12.5px] font-semibold", tone === "dark" ? "text-white/60" : "text-muted")}>{hint}</div>}
    </div>
  );
}

export function Amount({ value, sign }: { value: number; sign?: "+" | "-" }) {
  return (
    <span className={cx("tabular-nums font-bold", sign === "+" ? "text-success" : sign === "-" ? "text-danger" : "text-inktext")}>
      {sign}
      {formatDOP(value)}
    </span>
  );
}

/* ---------- Barra de progreso (préstamo) ---------- */
export function ProgressBar({ paid, total, label }: { paid: number; total: number; label: string }) {
  const pct = Math.min(100, Math.round((paid / total) * 100));
  return (
    <div>
      <div className="flex items-center justify-between text-[12px] font-bold">
        <span className="text-muted">{label}</span>
        <span className="text-primary-dark tabular-nums">{pct}%</span>
      </div>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-line/80" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <div className="h-full rounded-full bg-gradient-to-r from-primary to-primary-dark transition-[width] duration-700" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

/* ---------- Modal accesible (focus trap + Escape + retorno de foco) ---------- */
const FOCUSABLE = 'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function Modal({
  open,
  onClose,
  title,
  children,
  wide = false,
  /** Si es true, no se cierra con Escape ni clic en el fondo (decisiones obligatorias) */
  lockClose = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
  lockClose?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const dialog = ref.current;
    const previouslyFocused = document.activeElement as HTMLElement | null;

    const focusables = () => (dialog ? Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)) : []);
    // Enfoca el control marcado con autoFocus si existe; si no, el primer control
    // (o el propio diálogo si no hay controles)
    const preferred = dialog?.querySelector<HTMLElement>("[autofocus]");
    (preferred ?? focusables()[0] ?? dialog)?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (!lockClose) {
          e.preventDefault();
          onClose();
        }
        return;
      }
      if (e.key !== "Tab") return;
      const nodes = focusables();
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      const active = document.activeElement;
      // Atrapa el foco dentro del diálogo (WCAG 2.4.3 / 2.1.2)
      if (e.shiftKey && (active === first || active === dialog)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey, true);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = "";
      previouslyFocused?.focus(); // devuelve el foco al elemento que abrió el modal
    };
  }, [open, onClose, lockClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[110] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Cerrar ventana"
        className="absolute inset-0 cursor-default bg-ink/60 backdrop-blur-sm"
        onClick={lockClose ? undefined : onClose}
        tabIndex={-1}
      />
      <div
        ref={ref}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-label={title}
        className={cx(
          "anim-in relative max-h-[92vh] w-full overflow-y-auto rounded-t-xl bg-surface shadow-2xl sm:rounded-xl",
          wide ? "sm:max-w-2xl" : "sm:max-w-md"
        )}
        style={{ animationDuration: "0.35s" }}
      >
        <div className="sticky top-0 flex items-center justify-between gap-4 border-b border-line bg-surface px-6 py-4">
          <h2 className="font-display text-lg font-extrabold text-inktext">{title}</h2>
          {!lockClose && (
            <button type="button" onClick={onClose} className="flex h-9 w-9 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-danger hover:text-danger" aria-label="Cerrar">
              <Icon name="close" className="h-4.5 w-4.5" strokeWidth={2.2} />
            </button>
          )}
        </div>
        <div className="px-6 py-5">{children}</div>
      </div>
    </div>
  );
}

/* ---------- Toasts ---------- */
interface ToastItem {
  id: number;
  message: string;
  tone: "success" | "error" | "info";
}
const ToastContext = createContext<{ toast: (message: string, tone?: ToastItem["tone"]) => void } | null>(null);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const toast = useCallback((message: string, tone: ToastItem["tone"] = "success") => {
    const id = Date.now();
    setItems((prev) => [...prev, { id, message, tone }]);
    window.setTimeout(() => setItems((prev) => prev.filter((t) => t.id !== id)), 4200);
  }, []);
  return (
    <ToastContext.Provider value={{ toast }}>
      {children}
      <div className="pointer-events-none fixed bottom-24 left-1/2 z-[120] flex w-[92%] max-w-sm -translate-x-1/2 flex-col gap-2 lg:bottom-6 lg:left-auto lg:right-6 lg:translate-x-0" role="status" aria-live="polite">
        {items.map((t) => (
          <div
            key={t.id}
            className={cx(
              "anim-in pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3.5 shadow-[var(--shadow-lift)]",
              t.tone === "success" && "border-success/30 bg-surface",
              t.tone === "error" && "border-danger/40 bg-surface",
              t.tone === "info" && "border-line bg-surface"
            )}
            style={{ animationDuration: "0.3s" }}
          >
            <span className={cx("mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full", t.tone === "success" ? "bg-success/12 text-success" : t.tone === "error" ? "bg-danger/12 text-danger" : "bg-primary-soft text-primary")}>
              <Icon name={t.tone === "error" ? "close" : "check"} className="h-3.5 w-3.5" strokeWidth={2.6} />
            </span>
            <p className="text-sm font-bold text-inktext">{t.message}</p>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast debe usarse dentro de ToastProvider");
  return ctx.toast;
}

/* ---------- Sección con título ---------- */
export function PageTitle({ kicker, title, desc, actions }: { kicker: string; title: string; desc?: string; actions?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="kicker !text-[11px]">{kicker}</p>
        <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-inktext md:text-3xl">{title}</h1>
        {desc && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">{desc}</p>}
      </div>
      {actions}
    </div>
  );
}
