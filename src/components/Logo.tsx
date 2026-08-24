import { cx } from "../lib/utils";

/* ============================================================
   LOGOTIPO PROVISIONAL
   ------------------------------------------------------------
   Este identificador es una solución temporal de alta calidad.
   NO debe presentarse como el logotipo oficial de la cooperativa.

   Para sustituirlo por el logotipo oficial:
   1. Coloca el archivo oficial en /public (p. ej. /logo.svg o .png).
   2. Reemplaza el cuerpo de <Mark /> por una etiqueta <img /> que
      apunte a ese archivo, conservando las mismas clases de tamaño.
   3. El layout (header, footer) NO requiere cambios: el API pública
      (<Logo />, <Logo light />, <Logo compact />) se mantiene.
   ============================================================ */

function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="coop-mark-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--primary)" />
          <stop offset="100%" stopColor="var(--primary-dark)" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="15" fill="url(#coop-mark-bg)" />
      {/* Línea de crecimiento ascendente (progreso financiero) */}
      <path
        d="M14 41 L26 27 L34 34 L50 18"
        fill="none"
        className="stroke-accent"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M41 18 H50 V27"
        fill="none"
        className="stroke-accent"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Base comunitaria */}
      <path d="M15 50 H49" className="stroke-white/50" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Logo({
  light = false,
  compact = false,
  className,
}: {
  light?: boolean;
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={cx("inline-flex items-center gap-3", className)}>
      <Mark className={compact ? "h-9 w-9" : "h-10 w-10 md:h-11 md:w-11"} />
      <span className="flex flex-col leading-none">
        <span
          className={cx(
            "font-display text-[15px] font-extrabold tracking-tight md:text-base",
            light ? "text-white" : "text-inktext"
          )}
        >
          San Francisco Javier
        </span>
        {!compact && (
          <span
            className={cx(
              "mt-1 text-[9px] font-bold uppercase tracking-[0.18em]",
              light ? "text-white/60" : "text-muted"
            )}
          >
            Cooperativa · Santiago, R.D.
          </span>
        )}
      </span>
    </span>
  );
}
