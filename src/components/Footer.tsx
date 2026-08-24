import { Link } from "react-router-dom";
import { Logo } from "./Logo";
import { Icon } from "./Icons";
import { Guilloche, StatusPill } from "./shared";
import { contactInfo, site, socialLinks } from "../data/siteConfig";

const columns: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Cooperativa",
    links: [
      { label: "Nosotros", to: "/nosotros" },
      { label: "Hazte socio", to: "/hazte-socio" },
      { label: "Noticias", to: "/noticias" },
      { label: "Educación financiera", to: "/educacion-financiera" },
    ],
  },
  {
    title: "Productos",
    links: [
      { label: "Ahorros", to: "/ahorros" },
      { label: "Préstamos", to: "/prestamos" },
      { label: "Calculadoras", to: "/calculadoras" },
      { label: "Servicios", to: "/servicios" },
    ],
  },
  {
    title: "Ayuda",
    links: [
      { label: "Contacto", to: "/contacto" },
      { label: "Preguntas frecuentes", to: "/hazte-socio" },
      { label: "Sucursales", to: "/sucursales" },
      { label: "Horarios", to: "/contacto" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Política de privacidad", to: "/privacidad" },
      { label: "Términos y condiciones", to: "/terminos" },
      { label: "Aviso legal", to: "/legal" },
    ],
  },
];

const socialIcons: Record<string, string> = {
  Facebook: "M14 8.5V7a1.5 1.5 0 0 1 1.5-1.5H17V2.5h-2.7A4.3 4.3 0 0 0 10 6.8v1.7H7.5V12H10v9.5h4V12h2.8l.7-3.5H14Z",
  Instagram:
    "M12 2.5c3.1 0 3.5 0 4.7.1 1.2.1 2 .2 2.7.5.7.3 1.3.6 1.9 1.2.6.6 1 1.2 1.2 1.9.3.7.5 1.5.5 2.7.1 1.2.1 1.6.1 4.7s0 3.5-.1 4.7c-.1 1.2-.2 2-.5 2.7-.3.7-.6 1.3-1.2 1.9-.6.6-1.2 1-1.9 1.2-.7.3-1.5.5-2.7.5-1.2.1-1.6.1-4.7.1s-3.5 0-4.7-.1c-1.2-.1-2-.2-2.7-.5-.7-.3-1.3-.6-1.9-1.2-.6-.6-1-1.2-1.2-1.9-.3-.7-.5-1.5-.5-2.7C2.5 15.5 2.5 15.1 2.5 12s0-3.5.1-4.7c.1-1.2.2-2 .5-2.7.3-.7.6-1.3 1.2-1.9.6-.6 1.2-1 1.9-1.2.7-.3 1.5-.5 2.7-.5C8.5 2.5 8.9 2.5 12 2.5Zm0 4.6a4.9 4.9 0 1 0 0 9.8 4.9 4.9 0 0 0 0-9.8Zm0 8.1a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4Zm5.1-8.3a1.15 1.15 0 1 1-2.3 0 1.15 1.15 0 0 1 2.3 0Z",
  YouTube:
    "M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.5.4 7.8.4 7.8.4s6.3 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8ZM10 15.2V8.8l5.5 3.2-5.5 3.2Z",
};

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="noise relative overflow-hidden bg-ink text-white">
      <Guilloche className="pointer-events-none absolute -right-32 -top-40 h-[520px] w-[520px] text-white/8" />
      <div className="wrap relative py-14 md:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_2fr]">
          {/* Marca */}
          <div>
            <Link to="/" aria-label={`${site.name} — Inicio`} className="inline-block rounded-md">
              <Logo light />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/65">
              Cooperativa de ahorro y crédito al servicio de las familias, los emprendedores y la
              comunidad de Santiago de los Caballeros.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={contactInfo.phoneHref}
                className="flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-bold transition-colors hover:border-accent hover:text-accent"
              >
                <Icon name="phone" className="h-4.5 w-4.5" />
                {contactInfo.phoneDisplay}
              </a>
              <StatusPill light />
            </div>
            <address className="mt-6 text-sm not-italic leading-relaxed text-white/55">
              <span className="mb-1.5 block text-[11px] font-black uppercase tracking-[0.16em] text-accent">
                Sede Principal · Gurabo
              </span>
              {contactInfo.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
              <Link
                to="/sucursales"
                className="mt-3 inline-flex items-center gap-1.5 font-bold text-white/75 transition-colors hover:text-accent"
              >
                <Icon name="pin" className="h-4 w-4" />
                Sucursales: Pedro García · Maimón
                <Icon name="arrow" className="h-3.5 w-3.5" strokeWidth={2.4} />
              </Link>
            </address>
          </div>

          {/* Columnas */}
          <nav aria-label="Mapa del sitio" className="grid grid-cols-2 gap-9 sm:grid-cols-4">
            {columns.map((col) => (
              <div key={col.title}>
                <h2 className="font-display text-sm font-extrabold uppercase tracking-[0.14em] text-accent">
                  {col.title}
                </h2>
                <ul className="mt-5 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="text-sm font-semibold text-white/70 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        {/* Redes sociales (próximamente: sin enlaces inventados) */}
        <div className="mt-12 flex flex-col gap-5 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            {socialLinks.map((social) =>
              social.url ? (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 text-white/70 transition-all hover:border-accent hover:text-accent"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                    <path d={socialIcons[social.name]} />
                  </svg>
                </a>
              ) : (
                <span
                  key={social.name}
                  role="img"
                  aria-label={`${social.name} (próximamente)`}
                  title={`${social.name}: próximamente`}
                  className="flex h-10 w-10 cursor-default items-center justify-center rounded-lg border border-dashed border-white/20 text-white/35"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                    <path d={socialIcons[social.name]} />
                  </svg>
                </span>
              )
            )}
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/35">
              Redes próximamente
            </span>
          </div>
          <p className="text-xs text-white/45">
            Las condiciones de productos y servicios están sujetas a evaluación y aprobación de la cooperativa.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-[13px] text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.name} Todos los derechos reservados.
          </p>
          <p className="flex items-center gap-2">
            <Icon name="pin" className="h-4 w-4 text-accent" />
            Santiago de los Caballeros, República Dominicana
          </p>
        </div>
      </div>
    </footer>
  );
}
