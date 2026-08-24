import { Link } from "react-router-dom";
import { Icon } from "./Icons";
import { IconTile, PendingInfo } from "./shared";
import type { Article } from "../data/articles";
import type { IconName, LoanProduct, Location, SavingsProduct } from "../data/siteConfig";
import { cx } from "../lib/utils";

/* ---------- Tarjeta de producto de ahorro ---------- */
export function SavingsCard({
  product,
  detailed = false,
  className,
}: {
  product: SavingsProduct;
  detailed?: boolean;
  className?: string;
}) {
  return (
    <article
      id={product.id}
      className={cx("card card-hover flex scroll-mt-32 flex-col rounded-xl p-6 md:p-7", className)}
    >
      <div className="flex items-start justify-between gap-4">
        <IconTile name={product.icon} />
        <span className="chip !border-accent/40 !bg-accent-soft/60 !text-accent-dark">
          Tasa: a consultar
        </span>
      </div>
      <h3 className="mt-5 font-display text-xl font-extrabold tracking-tight text-inktext">{product.name}</h3>
      <p className="mt-0.5 text-[13px] font-bold uppercase tracking-[0.12em] text-primary">{product.tagline}</p>
      <p className="mt-3 text-sm leading-relaxed text-muted">{product.description}</p>

      <ul className="mt-4 flex flex-wrap gap-2" aria-label={`Beneficios de ${product.name}`}>
        {product.benefits.map((b) => (
          <li key={b} className="chip !text-primary-dark">
            <Icon name="check" className="h-3.5 w-3.5 text-primary" strokeWidth={2.4} />
            {b}
          </li>
        ))}
      </ul>

      <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-5">
        <div className="text-[13px] font-semibold text-muted">
          Monto mínimo:{" "}
          <span className="font-extrabold text-inktext">a consultar</span>
        </div>
        {detailed ? (
          <Link to="/contacto" className="btn btn-primary btn-sm">
            Solicitar información
          </Link>
        ) : (
          <Link
            to={`/ahorros?producto=${product.id}`}
            className="link-line inline-flex items-center gap-1.5 text-sm font-extrabold text-primary"
          >
            Conocer más
            <Icon name="arrow" className="h-4 w-4" strokeWidth={2.2} />
          </Link>
        )}
      </div>

      {detailed && (
        <PendingInfo className="mt-5">
          Las condiciones vigentes (tasa, monto mínimo de apertura y requisitos) se publicarán en
          esta página. Mientras tanto, nuestro equipo en oficina te ofrecerá toda la información.
        </PendingInfo>
      )}
    </article>
  );
}

/* ---------- Tarjeta de línea de crédito (acceso) ---------- */
export function LoanAccessCard({ loan, dark = false }: { loan: LoanProduct; dark?: boolean }) {
  return (
    <Link
      to={`/prestamos?cat=${loan.id}`}
      className={cx(
        "group flex items-center gap-4 rounded-xl border p-5 transition-all duration-300",
        dark
          ? "border-white/12 bg-white/4 hover:border-accent/60 hover:bg-white/8"
          : "border-line bg-surface hover:-translate-y-1 hover:border-primary/30 hover:shadow-[var(--shadow-lift)]"
      )}
    >
      <span
        className={cx(
          "flex h-12 w-12 flex-none items-center justify-center rounded-lg transition-colors",
          dark ? "bg-white/8 text-accent" : "bg-primary-soft/70 text-primary"
        )}
      >
        <Icon name={loan.icon} className="h-6 w-6" />
      </span>
      <span className="min-w-0 flex-1">
        <span className={cx("block font-display text-[15px] font-extrabold", dark ? "text-white" : "text-inktext")}>
          {loan.name}
        </span>
        <span className={cx("mt-0.5 block truncate text-[13px] font-semibold", dark ? "text-white/55" : "text-muted")}>
          {loan.summary}
        </span>
      </span>
      <Icon
        name="arrowUpRight"
        className={cx(
          "h-5 w-5 flex-none transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5",
          dark ? "text-accent" : "text-primary"
        )}
        strokeWidth={2}
      />
    </Link>
  );
}

/* ---------- Tarjeta de servicio ---------- */
export function ServiceCard({
  icon,
  title,
  text,
  to,
  cta,
}: {
  icon: IconName;
  title: string;
  text: string;
  to: string;
  cta: string;
}) {
  return (
    <article className="card card-hover flex h-full flex-col rounded-xl p-7">
      <IconTile name={icon} className="h-14 w-14" />
      <h3 className="mt-6 font-display text-xl font-extrabold tracking-tight text-inktext">{title}</h3>
      <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">{text}</p>
      <Link to={to} className="link-line mt-6 inline-flex items-center gap-1.5 text-sm font-extrabold text-primary">
        {cta}
        <Icon name="arrow" className="h-4 w-4" strokeWidth={2.2} />
      </Link>
    </article>
  );
}

/* ---------- Tarjeta de artículo educativo ---------- */
export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link
      to={`/educacion-financiera/${article.slug}`}
      className="card card-hover group flex h-full flex-col rounded-xl overflow-hidden"
    >
      <div className="relative h-2 bg-primary">
        <span className="absolute inset-y-0 left-0 w-1/3 bg-accent transition-all duration-500 group-hover:w-full" aria-hidden="true" />
      </div>
      <div className="flex flex-1 flex-col p-6 md:p-7">
        <div className="flex items-center gap-2.5">
          <span className="chip !border-primary/25 !bg-primary-soft/70 !text-primary-dark">{article.category}</span>
          <span className="flex items-center gap-1.5 text-xs font-bold text-muted">
            <Icon name="clock" className="h-3.5 w-3.5" />
            {article.readMinutes} min de lectura
          </span>
        </div>
        <h3 className="mt-4 font-display text-lg font-extrabold leading-snug tracking-tight text-inktext md:text-xl">
          {article.title}
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">{article.excerpt}</p>
        <span className="link-line mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-extrabold text-primary">
          Leer artículo
          <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.2} />
        </span>
      </div>
    </Link>
  );
}

/* ---------- Tarjeta de valor ---------- */
export function ValueCard({ icon, title, text }: { icon: IconName; title: string; text: string }) {
  return (
    <div className="group rounded-xl border border-line bg-surface/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:bg-surface hover:shadow-[var(--shadow-card)]">
      <IconTile name={icon} className="transition-colors duration-300 group-hover:bg-primary group-hover:text-white group-hover:border-primary" />
      <h3 className="mt-5 font-display text-lg font-extrabold text-inktext">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
    </div>
  );
}

/* ---------- Paso del proceso de afiliación ---------- */
export function StepCard({ step, title, text, index }: { step: number; title: string; text: string; index: number }) {
  return (
    <div className="relative rounded-xl border border-line bg-surface p-6 md:p-7">
      <span className="absolute -top-4 left-6 flex h-8 items-center rounded-md bg-accent px-2.5 font-display text-sm font-black text-primary-deep">
        {step}
      </span>
      <span className="pointer-events-none absolute right-4 top-3 select-none font-display text-6xl font-black text-primary-soft/80" aria-hidden="true">
        {String(index + 1).padStart(2, "0")}
      </span>
      <h3 className="mt-4 font-display text-lg font-extrabold tracking-tight text-inktext">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{text}</p>
    </div>
  );
}

/* ---------- Ranura de miembro del consejo (sin personas ficticias) ---------- */
export function BoardSlot() {
  return (
    <div className="flex flex-col items-center rounded-xl border border-dashed border-line bg-surface/60 px-6 py-10 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft/70 text-primary">
        <Icon name="user" className="h-8 w-8" />
      </span>
      <p className="mt-4 font-display text-base font-extrabold text-inktext">Miembro del Consejo</p>
      <p className="mt-1.5 max-w-[220px] text-[13px] leading-relaxed text-muted">
        La composición oficial de nuestros órganos directivos será publicada en este espacio.
      </p>
    </div>
  );
}

/* ---------- Tarjeta de ubicación / sucursal ---------- */
export function LocationCard({ location, className }: { location: Location; className?: string }) {
  const isSede = location.id === "gurabo";

  return (
    <article
      className={cx(
        "relative flex flex-col overflow-hidden rounded-xl p-6 transition-all duration-300 md:p-7",
        isSede
          ? "noise bg-ink text-white shadow-[var(--shadow-lift)] hover:-translate-y-1.5"
          : "card card-hover",
        className
      )}
    >
      {/* Encabezado: badge de tipo + etiqueta "Nueva" */}
      <div className="flex items-start justify-between gap-3">
        <span
          className={cx(
            "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-black uppercase tracking-[0.12em]",
            isSede && "bg-accent text-primary-deep",
            !isSede && location.isNew && "border border-accent/50 bg-accent-soft/70 text-accent-dark",
            !isSede && !location.isNew && "border border-line bg-primary-soft/60 text-primary-dark"
          )}
        >
          <Icon name="pin" className="h-3.5 w-3.5" strokeWidth={2.2} />
          {location.badge}
        </span>

        {location.isNew && (
          <span className="relative flex items-center rounded-full border border-primary/30 bg-primary px-3 py-1 text-[11px] font-black uppercase tracking-[0.12em] text-white">
            <span className="absolute -left-1 -top-1 flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
            </span>
            Nueva
          </span>
        )}
      </div>

      {/* Nombre */}
      <h3
        className={cx(
          "mt-5 font-display text-xl font-extrabold tracking-tight",
          isSede ? "text-white" : "text-inktext"
        )}
      >
        {location.fullName}
      </h3>

      {/* Dirección */}
      <address
        className={cx(
          "mt-3 flex-1 text-sm leading-relaxed not-italic",
          isSede ? "text-white/65" : "text-muted"
        )}
      >
        {location.addressLines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </address>

      {/* Extra (p. ej. inauguración) */}
      {location.extra && (
        <p
          className={cx(
            "mt-3 inline-flex items-center gap-2 text-[13px] font-bold",
            isSede ? "text-accent" : "text-primary"
          )}
        >
          <Icon name="calendar" className="h-4 w-4" strokeWidth={2} />
          {location.extra}
        </p>
      )}

      {/* Teléfono (solo cuando está confirmado) */}
      {location.phoneDisplay && location.phoneHref && (
        <a
          href={location.phoneHref}
          className={cx(
            "mt-3 inline-flex items-center gap-2 text-sm font-bold transition-colors",
            isSede ? "text-white hover:text-accent" : "text-inktext hover:text-primary"
          )}
        >
          <Icon name="phone" className="h-4 w-4" strokeWidth={2} />
          {location.phoneDisplay}
        </a>
      )}

      {/* Cómo llegar */}
      <a
        href={location.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Cómo llegar a ${location.fullName} (abre Google Maps)`}
        className={cx(
          "btn mt-6 w-full",
          isSede ? "btn-gold" : "btn-outline"
        )}
      >
        <Icon name="directions" className="h-4.5 w-4.5" strokeWidth={2} />
        Cómo llegar
        <Icon name="arrowUpRight" className="h-3.5 w-3.5" strokeWidth={2.4} />
      </a>
    </article>
  );
}
