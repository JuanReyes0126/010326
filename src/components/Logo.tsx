import { cx } from "../lib/utils";

/* Logotipo provisional en SVG.
   PENDING: sustituir por el logotipo oficial cuando sea entregado
   (conservar el mismo API: <Logo /> y <Logo light />). */

function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false">
      <rect width="64" height="64" rx="14" className="fill-primary" />
      <path
        d="M14 40 L26 26 L34 33 L50 17"
        fill="none"
        className="stroke-accent"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M40 17 H50 V27"
        fill="none"
        className="stroke-accent"
        strokeWidth="5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M14 50 H50" className="stroke-white/55" strokeWidth="4" strokeLinecap="round" fill="none" />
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
              "mt-1 text-[9.5px] font-bold uppercase tracking-[0.18em]",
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
