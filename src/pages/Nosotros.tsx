import { Reveal } from "../components/Reveal";
import { BtnLink, CTABand, IconTile, PageHero, PendingInfo, SectionHead } from "../components/shared";
import { Icon } from "../components/Icons";
import { ValueCard, BoardSlot } from "../components/cards";
import { boardMembers, images, values } from "../data/siteConfig";
import { usePageMeta } from "../lib/utils";

/** Tarjeta institucional "en preparación" (sin texto placeholder visible).
    Diseñada para que la ausencia temporal de contenido oficial se perciba
    como una decisión editorial, no como una página incompleta. */
function PendingCard({ icon, title, text }: { icon: "book" | "eye"; title: string; text: string }) {
  return (
    <div className="card relative flex h-full flex-col overflow-hidden rounded-xl p-7 md:p-8">
      <span className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-primary-soft/70" aria-hidden="true" />
      <div className="relative flex items-center justify-between gap-3">
        <IconTile name={icon} />
        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent-soft/70 px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-accent-dark">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent-dark" aria-hidden="true" />
          En preparación
        </span>
      </div>
      <h3 className="relative mt-5 font-display text-xl font-extrabold tracking-tight text-inktext">{title}</h3>
      <p className="relative mt-2.5 flex-1 text-sm leading-relaxed text-muted">{text}</p>
    </div>
  );
}

export function Nosotros() {
  usePageMeta(
    "Nosotros | Cooperativa San Francisco Javier — Santiago, R.D.",
    "Conoce a la Cooperativa San Francisco Javier, INC.: nuestra historia, misión, visión, valores y compromiso con Santiago de los Caballeros."
  );

  return (
    <>
      <PageHero
        kicker="Nosotros"
        title={
          <>
            Una cooperativa hecha <span className="italic text-accent">de personas, para personas</span>
          </>
        }
        desc="Somos una cooperativa de ahorro y crédito de Santiago de los Caballeros, comprometida con el progreso financiero de nuestras familias y emprendedores."
      />

      {/* Historia */}
      <section className="py-16 md:py-24" aria-labelledby="historia-titulo">
        <div className="wrap grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <Reveal className="relative">
            <span className="pointer-events-none absolute -inset-2 -translate-x-3 translate-y-3 rounded-xl border-2 border-accent/50" aria-hidden="true" />
            <div className="overflow-hidden rounded-xl shadow-[var(--shadow-lift)]">
              <img
                src={images.santiago}
                alt="Monumento a los Héroes de la Restauración, símbolo de Santiago de los Caballeros"
                className="img-breathe aspect-[16/10] w-full object-cover"
                width={1408}
                height={896}
                loading="lazy"
              />
            </div>
            <p className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-ink/85 px-4 py-2.5 text-[13px] font-bold text-white backdrop-blur">
              <Icon name="pin" className="h-4 w-4 text-accent" />
              Santiago de los Caballeros, Ciudad Corazón
            </p>
          </Reveal>
          <div>
            <SectionHead
              kicker="Nuestra historia"
              title={<span id="historia-titulo">Raíces en la Ciudad Corazón</span>}
              desc={
                <>
                  Nacimos en Santiago de los Caballeros con una convicción sencilla: cuando una
                  comunidad ahorra y se organiza junta, todos crecen.{" "}
                  <strong className="font-bold text-inktext">
                    Muy pronto compartiremos aquí nuestra historia institucional completa
                  </strong>
                  , contada por quienes la han vivido.
                </>
              }
            />
            <Reveal delay={160} className="mt-8">
              <PendingInfo>
                Estamos documentando nuestra trayectoria con el rigor que merece. Mientras tanto,
                te invitamos a visitarnos: no hay mejor forma de conocer una cooperativa que
                conversando con su gente.
              </PendingInfo>
            </Reveal>
            <Reveal delay={220} className="mt-8 flex flex-wrap gap-3.5">
              <BtnLink to="/contacto" variant="primary" arrow>
                Visítanos
              </BtnLink>
              <BtnLink to="/hazte-socio" variant="outline">
                Hazte socio
              </BtnLink>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Misión y visión */}
      <section className="border-y border-line bg-surface py-16 md:py-24" aria-label="Misión y visión">
        <div className="wrap">
          <SectionHead
            kicker="Propósito"
            title="Misión y visión"
            desc="Nuestros textos institucionales de misión y visión se publicarán en cuanto sean aprobados oficialmente."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Reveal>
              <PendingCard
                icon="book"
                title="Nuestra misión"
                text="Aquí presentaremos la razón de ser de la cooperativa: a quiénes servimos, cómo lo hacemos y qué nos impulsa cada día."
              />
            </Reveal>
            <Reveal delay={120}>
              <PendingCard
                icon="eye"
                title="Nuestra visión"
                text="Aquí compartiremos hacia dónde vamos: la cooperativa que queremos ser para Santiago y para cada uno de nuestros socios."
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Valores */}
      <section className="py-16 md:py-24" aria-label="Nuestros valores">
        <div className="wrap">
          <SectionHead
            kicker="Valores"
            title="Lo que nos guía"
            desc="Los valores que orientan cada decisión, cada servicio y cada conversación con nuestros socios."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 70}>
                <ValueCard {...v} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Consejo / Directivos */}
      <section className="border-t border-line bg-surface py-16 md:py-24" aria-label="Consejo directivo">
        <div className="wrap">
          <SectionHead
            kicker="Gobierno cooperativo"
            title="Consejo y directivos"
            desc="Los órganos de gobierno son el corazón del modelo cooperativo. Presentaremos aquí a sus integrantes oficiales."
          />
          <div className="mt-12">
            {boardMembers.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                {boardMembers.map((m) => (
                  <div key={m.name} className="card rounded-xl p-6 text-center">
                    {m.photo && (
                      <img src={m.photo} alt={`Fotografía de ${m.name}`} className="mx-auto h-24 w-24 rounded-full object-cover" loading="lazy" />
                    )}
                    <p className="mt-4 font-display font-extrabold text-inktext">{m.name}</p>
                    <p className="mt-1 text-sm font-semibold text-muted">{m.role}</p>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {Array.from({ length: 4 }, (_, i) => (
                    <Reveal key={i} delay={i * 80}>
                      <BoardSlot />
                    </Reveal>
                  ))}
                </div>
                <Reveal delay={200} className="mt-8">
                  <PendingInfo>
                    La composición oficial del consejo y los órganos directivos de la cooperativa
                    será publicada en este espacio, con sus fotografías y cargos.
                  </PendingInfo>
                </Reveal>
              </>
            )}
          </div>
        </div>
      </section>

      <CTABand
        title="La mejor forma de conocernos es conversando."
        text="Ven a nuestra oficina en Los Cerros de Gurabo o llámanos: te recibiremos como lo que serás, parte de la familia cooperativa."
      />
    </>
  );
}
