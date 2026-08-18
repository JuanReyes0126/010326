import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal";
import { PageHero, SectionHead, StatusPill } from "../components/shared";
import { Icon } from "../components/Icons";
import { ContactForm } from "../components/ContactForm";
import { MapEmbed } from "../components/MapEmbed";
import { contactInfo, hours, site } from "../data/siteConfig";
import { cx, todayHours, usePageMeta } from "../lib/utils";

export function Contacto() {
  usePageMeta(
    "Contacto | Cooperativa San Francisco Javier — Santiago, R.D.",
    "Comunícate con la Cooperativa San Francisco Javier en Santiago de los Caballeros: teléfono (829) 864-8524, ubicación en Los Cerros de Gurabo y horarios."
  );
  const today = todayHours();

  return (
    <>
      <PageHero
        kicker="Contacto"
        title={
          <>
            Hablemos: <span className="italic text-accent">estamos para servirte</span>
          </>
        }
        desc="Escríbenos, llámanos o visítanos en cualquiera de nuestras tres ubicaciones: Sede Principal en Gurabo, Pedro García y Maimón. Respondemos con la rapidez y la cercanía que nos caracterizan."
      />

      <section className="py-16 md:py-24" aria-label="Formulario y datos de contacto">
        <div className="wrap grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal>
            <ContactForm />
          </Reveal>

          <div className="space-y-6">
            {/* Datos institucionales */}
            <Reveal delay={100}>
              <div className="card rounded-xl p-7">
                <h2 className="font-display text-lg font-extrabold text-inktext">{site.name}</h2>
                <p className="mt-1.5 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-primary-deep">
                  <Icon name="pin" className="h-3 w-3" strokeWidth={2.4} />
                  Sede Principal · Gurabo
                </p>
                <address className="mt-4 space-y-4 not-italic">
                  <p className="flex items-start gap-3 text-sm font-semibold leading-relaxed text-inktext">
                    <span className="mt-0.5 flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-primary-soft/70 text-primary">
                      <Icon name="pin" className="h-5 w-5" />
                    </span>
                    <span>
                      {contactInfo.addressLines.map((l) => (
                        <span key={l} className="block">
                          {l}
                        </span>
                      ))}
                    </span>
                  </p>
                  <p className="flex items-center gap-3 text-sm font-semibold text-inktext">
                    <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-primary-soft/70 text-primary">
                      <Icon name="phone" className="h-5 w-5" />
                    </span>
                    {contactInfo.phoneDisplay}
                  </p>
                </address>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={contactInfo.phoneHref} className="btn btn-primary btn-sm">
                    <Icon name="phone" className="h-4 w-4" strokeWidth={2} />
                    Llamar ahora
                  </a>
                  <a
                    href={contactInfo.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <Icon name="directions" className="h-4 w-4" strokeWidth={2} />
                    Obtener direcciones
                  </a>
                </div>
                <Link
                  to="/sucursales"
                  className="link-line mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-primary"
                >
                  Ver nuestras 3 sucursales
                  <Icon name="arrow" className="h-4 w-4" strokeWidth={2.2} />
                </Link>
                {/* WhatsApp: se habilitará con el número oficial */}
                <div className="mt-6 flex items-center justify-between gap-4 rounded-lg border border-dashed border-line bg-background/70 px-4 py-3.5">
                  <p className="flex items-center gap-2.5 text-[13px] font-bold text-muted">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-success/10 text-success">
                      <Icon name="chat" className="h-4.5 w-4.5" />
                    </span>
                    Atención por WhatsApp
                  </p>
                  <span className="rounded-full bg-primary-soft px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-primary-dark">
                    Próximamente
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Horarios */}
            <Reveal delay={180}>
              <div className="card rounded-xl p-7">
                <div className="flex items-center justify-between gap-4">
                  <h2 className="font-display text-lg font-extrabold text-inktext">Horario de atención</h2>
                  <StatusPill />
                </div>
                <ul className="mt-5 space-y-1.5">
                  {[...hours].sort((a, b) => ((a.day + 6) % 7) - ((b.day + 6) % 7)).map((h) => (
                    <li
                      key={h.day}
                      className={cx(
                        "flex justify-between gap-4 rounded-md px-3 py-2 text-sm",
                        h.name === today.name
                          ? "bg-primary-soft/80 font-extrabold text-primary-dark"
                          : "font-semibold text-muted"
                      )}
                    >
                      <span>{h.name}</span>
                      <span>{h.startMin === null ? "Cerrado" : `${h.open} – ${h.close}`}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 border-t border-line pt-4 text-[13px] leading-relaxed text-muted">
                  Te recomendamos llamar antes de visitarnos para coordinar tu atención sin espera.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="border-t border-line bg-surface py-16 md:py-24" aria-label="Ubicación en el mapa">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead
              kicker="Ubicación · Sede Principal"
              title="Encuéntranos en Gurabo"
              desc="Carretera Luperón esquina Calle Olivo, frente a Trébol II, Los Cerros de Gurabo. También estamos en Pedro García y Maimón."
            />
            <Reveal delay={120}>
              <a
                href={contactInfo.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <Icon name="directions" className="h-4.5 w-4.5" strokeWidth={2} />
                Abrir en Google Maps
              </a>
            </Reveal>
          </div>
          <Reveal delay={160} className="mt-10">
            <MapEmbed className="h-[380px] md:h-[460px]" />
          </Reveal>
        </div>
      </section>
    </>
  );
}
