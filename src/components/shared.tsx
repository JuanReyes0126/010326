import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { Icon } from "./Icons";
import { Reveal } from "./Reveal";
import { cx, getOpenStatus } from "../lib/utils";
import type { IconName } from "../data/siteConfig";

/* ---------- Encabezado de sección ---------- */
export function SectionHead({
  kicker,
  title,
  desc,
  light = false,
  center = false,
  className,
}: {
  kicker: string;
  title: ReactNode;
  desc?: ReactNode;
  light?: boolean;
  center?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={cx("max-w-2xl", center && "mx-auto text-center", className)}>
      <p className={cx("kicker", light && "kicker--light", center && "justify-center")}>{kicker}</p>
      <h2
        className={cx(
          "mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight md:text-4xl lg:text-[2.75rem]",
          light ? "text-white" : "text-inktext"
        )}
      >
        {title}
      </h2>
      {desc && <p className={cx("mt-5 text-base leading-relaxed md:text-lg", light ? "text-white/70" : "text-muted")}>{desc}</p>}
    </Reveal>
  );
}

/* ---------- Botón de navegación ---------- */
export function BtnLink({
  to,
  children,
  variant = "primary",
  size,
  className,
  arrow = false,
}: {
  to: string;
  children: ReactNode;
  variant?: "primary" | "gold" | "outline" | "lightOutline";
  size?: "sm";
  className?: string;
  arrow?: boolean;
}) {
  const variantClass = {
    primary: "btn-primary",
    gold: "btn-gold",
    outline: "btn-outline",
    lightOutline: "btn-light-outline",
  }[variant];
  return (
    <Link to={to} className={cx("btn", variantClass, size === "sm" && "btn-sm", className)}>
      {children}
      {arrow && <Icon name="arrow" className="btn-arrow h-4.5 w-4.5" strokeWidth={2.2} />}
    </Link>
  );
}

/* ---------- Pastilla de estado en vivo (abierto/cerrado) ---------- */
export function StatusPill({ light = false }: { light?: boolean }) {
  const status = getOpenStatus();
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold",
        light ? "border-white/20 bg-white/10 text-white" : "border-line bg-surface text-inktext"
      )}
    >
      <span
        className={cx("h-2 w-2 rounded-full", status.open ? "dot-live bg-success" : "bg-warning")}
        aria-hidden="true"
      />
      {status.label}
    </span>
  );
}

/* ---------- Hero de páginas interiores ---------- */
export function PageHero({
  kicker,
  title,
  desc,
  children,
}: {
  kicker: string;
  title: ReactNode;
  desc?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="noise relative overflow-hidden bg-ink pb-16 pt-20 md:pb-24 md:pt-28">
      <Guilloche className="pointer-events-none absolute -right-24 -top-24 h-[420px] w-[420px] text-accent/25" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(700px 340px at 12% 0%, rgb(15 93 72 / 0.5), transparent 65%)",
        }}
        aria-hidden="true"
      />
      <div className="wrap relative">
        <Reveal>
          <p className="kicker kicker--light">{kicker}</p>
          <h1 className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white md:text-5xl lg:text-[3.4rem]">
            {title}
          </h1>
          {desc && <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">{desc}</p>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Patrón guilloché (motivo de imprenta bancaria) ---------- */
export function Guilloche({ className }: { className?: string }) {
  const ellipses = Array.from({ length: 14 }, (_, i) => i * (180 / 14));
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true" focusable="false">
      {ellipses.map((deg) => (
        <ellipse
          key={deg}
          cx="100"
          cy="100"
          rx="92"
          ry="38"
          stroke="currentColor"
          strokeWidth="0.7"
          transform={`rotate(${deg} 100 100)`}
        />
      ))}
      <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="0.7" />
    </svg>
  );
}

/* ---------- Banda CTA institucional ---------- */
export function CTABand({
  title = "Tu futuro financiero comienza con una decisión.",
  text = "Acércate a cualquiera de nuestras sucursales —Gurabo, Pedro García o Maimón— o llámanos: estaremos encantados de orientarte.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section className="noise relative overflow-hidden bg-primary-deep">
      <Guilloche className="pointer-events-none absolute -left-28 -bottom-36 h-[480px] w-[480px] text-accent/20" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{ background: "radial-gradient(640px 320px at 85% 20%, rgb(217 165 46 / 0.14), transparent 60%)" }}
        aria-hidden="true"
      />
      <div className="wrap relative py-16 md:py-24">
        <div className="flex flex-col items-start gap-10 md:flex-row md:items-end md:justify-between">
          <Reveal className="max-w-2xl">
            <p className="kicker kicker--light">Da el primer paso</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.08] tracking-tight text-white md:text-4xl lg:text-[2.6rem]">
              {title}
            </h2>
            <p className="mt-5 text-white/70 md:text-lg">{text}</p>
          </Reveal>
          <Reveal delay={120} className="flex flex-wrap gap-3.5">
            <BtnLink to="/hazte-socio" variant="gold" arrow>
              Hazte socio
            </BtnLink>
            <BtnLink to="/contacto" variant="lightOutline">
              Contáctanos
            </BtnLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Nota de información pendiente (estilo institucional) ---------- */
export function PendingInfo({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cx(
        "flex items-start gap-3 rounded-lg border border-line bg-primary-soft/60 p-4 text-sm leading-relaxed text-primary-dark",
        className
      )}
      role="note"
    >
      <Icon name="doc" className="mt-0.5 h-5 w-5 flex-none text-primary" />
      <div>{children}</div>
    </div>
  );
}

/* ---------- Estado vacío elegante ---------- */
export function EmptyState({
  icon,
  title,
  text,
  children,
}: {
  icon: IconName;
  title: string;
  text: string;
  children?: ReactNode;
}) {
  return (
    <div className="card flex flex-col items-center rounded-xl px-8 py-14 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-xl border border-line bg-primary-soft/70 text-primary">
        <Icon name={icon} className="h-8 w-8" />
      </span>
      <h3 className="mt-6 font-display text-xl font-bold text-inktext md:text-2xl">{title}</h3>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-muted md:text-base">{text}</p>
      {children && <div className="mt-7">{children}</div>}
    </div>
  );
}

/* ---------- Icono en baldosa ---------- */
export function IconTile({ name, className }: { name: IconName; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex h-12 w-12 flex-none items-center justify-center rounded-lg border border-line bg-primary-soft/70 text-primary transition-colors duration-300",
        className
      )}
    >
      <Icon name={name} className="h-6 w-6" />
    </span>
  );
}
