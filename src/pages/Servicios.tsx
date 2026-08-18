import { Reveal } from "../components/Reveal";
import { BtnLink, CTABand, IconTile, PageHero, PendingInfo, SectionHead, StatusPill } from "../components/shared";
import { Icon } from "../components/Icons";
import { ServiceCard } from "../components/cards";
import { contactInfo, services, site } from "../data/siteConfig";
import { usePageMeta } from "../lib/utils";

export function Servicios() {
  usePageMeta(
    "Servicios | Cooperativa San Francisco Javier — Santiago, R.D.",
    "Servicios de la Cooperativa San Francisco Javier: ahorro, financiamiento, educación financiera y atención cercana al socio en Santiago de los Caballeros."
  );

  const upcoming = [
    { icon: "card" as const, title: "Pagos y transferencias", text: "Servicios transaccionales para el día a día de nuestros socios." },
    { icon: "lock" as const, title: "Portal de socios en línea", text: "Consulta de balances, movimientos y estados de cuenta desde cualquier lugar." },
    { icon: "chat" as const, title: "Canales digitales de atención", text: "Nuevos canales oficiales para comunicarte con nosotros." },
  ];

  return (
    <>
      <PageHero
        kicker="Servicios"
        title={
          <>
            Todo lo que necesitas, <span className="italic text-accent">en un solo lugar</span>
          </>
        }
        desc={`${site.name} pone a tu disposición servicios financieros y de acompañamiento, siempre con la cercanía de una cooperativa de comunidad.`}
      />

      <section className="py-16 md:py-24" aria-label="Servicios principales">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <ServiceCard {...s} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-surface py-16 md:py-24" aria-label="Servicios en expansión">
        <div className="wrap grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <SectionHead
              kicker="En expansión"
              title="Servicios que vienen en camino"
              desc="La cooperativa crece junto a sus socios. Estas son las áreas que estamos preparando para ampliar nuestra oferta."
            />
            <Reveal delay={160} className="mt-8">
              <PendingInfo>
                La disponibilidad y condiciones de cada nuevo servicio se anunciarán oficialmente en
                nuestra sección de noticias y en oficina.
              </PendingInfo>
            </Reveal>
            <Reveal delay={220} className="mt-8 flex flex-wrap gap-3.5">
              <BtnLink to="/noticias" variant="primary" arrow>
                Ver noticias
              </BtnLink>
              <BtnLink to="/contacto" variant="outline">
                Consultar disponibilidad
              </BtnLink>
            </Reveal>
          </div>
          <div className="space-y-5">
            {upcoming.map((u, i) => (
              <Reveal key={u.title} delay={i * 100}>
                <div className="card card-hover flex items-start gap-5 rounded-xl p-6">
                  <IconTile name={u.icon} className="!bg-accent-soft/70 !text-accent-dark !border-accent/30" />
                  <div>
                    <p className="flex items-center gap-2.5 font-display text-lg font-extrabold text-inktext">
                      {u.title}
                      <span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-[10px] font-black uppercase tracking-[0.14em] text-primary-dark">
                        Próximamente
                      </span>
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">{u.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Atención y horarios */}
      <section className="py-16 md:py-24" aria-label="Atención">
        <div className="wrap">
          <Reveal>
            <div className="noise relative overflow-hidden rounded-xl bg-ink p-8 md:p-12">
              <div className="relative grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
                <div>
                  <p className="kicker kicker--light">Atención directa</p>
                  <h2 className="mt-4 font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                    Nuestro mejor servicio es atenderte bien
                  </h2>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/65 md:text-base">
                    Llámanos, escríbenos o visítanos en cualquiera de nuestras tres sucursales.
                    Cada consulta es atendida por personas reales que conocen tu nombre.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3.5">
                    <a href={contactInfo.phoneHref} className="btn btn-gold">
                      <Icon name="phone" className="h-4.5 w-4.5" strokeWidth={2} />
                      {contactInfo.phoneDisplay}
                    </a>
                    <BtnLink to="/contacto" variant="lightOutline" arrow>
                      Ir a contacto
                    </BtnLink>
                  </div>
                </div>
                <div className="rounded-xl border border-white/12 bg-white/5 p-6">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-white/50">Horario de atención</p>
                  <ul className="mt-4 space-y-2 text-sm font-semibold text-white/80">
                    <li className="flex justify-between"><span>Lunes a viernes</span><span>8:00 AM – 5:00 PM</span></li>
                    <li className="flex justify-between"><span>Sábado</span><span>8:00 AM – 12:00 PM</span></li>
                    <li className="flex justify-between text-white/50"><span>Domingo</span><span>Cerrado</span></li>
                  </ul>
                  <div className="mt-5">
                    <StatusPill light />
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  );
}
