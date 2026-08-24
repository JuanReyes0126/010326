import { Reveal } from "../components/Reveal";
import { BtnLink, CTABand, EmptyState, Guilloche, PageHero, SectionHead } from "../components/shared";
import { Icon } from "../components/Icons";
import { newsCategories, newsPosts } from "../data/siteConfig";
import { usePageMeta } from "../lib/utils";

const upcomingTypes: { icon: "users" | "calendar" | "book" | "chat"; title: string; text: string }[] = [
  {
    icon: "calendar",
    title: "Asambleas y convocatorias",
    text: "Anuncios oficiales de asambleas generales y reuniones de socios.",
  },
  {
    icon: "book",
    title: "Talleres y educación",
    text: "Jornadas de formación financiera para socios y comunidad.",
  },
  {
    icon: "users",
    title: "Actividades y comunidad",
    text: "La vida cooperativa: celebraciones, voluntariado y responsabilidad social.",
  },
  {
    icon: "chat",
    title: "Comunicados oficiales",
    text: "Información institucional, nuevos servicios y avisos importantes.",
  },
];

export function Noticias() {
  usePageMeta(
    "Noticias | Cooperativa San Francisco Javier — Santiago, R.D.",
    "Noticias y comunicados de la Cooperativa San Francisco Javier en Santiago de los Caballeros: actividades, asambleas, talleres y avisos oficiales."
  );

  return (
    <>
      <PageHero
        kicker="Noticias"
        title={
          <>
            La vida de tu cooperativa, <span className="italic text-accent">contada aquí</span>
          </>
        }
        desc="Este será el canal oficial de actividades, asambleas, talleres, comunicados y celebraciones de nuestra comunidad cooperativa."
      />

      <section className="py-16 md:py-24" aria-label="Centro de noticias">
        <div className="wrap max-w-4xl">
          <Reveal>
            <EmptyState
              icon="doc"
              title="Nuestro centro de noticias está en preparación"
              text="Estamos construyendo este espacio con el cuidado que mereces. Aquí publicaremos las noticias oficiales de la cooperativa, con fecha, categoría y contenido completo, en cuanto comience nuestra actividad comunicacional."
            >
              <div className="flex flex-wrap justify-center gap-3.5">
                <BtnLink to="/contacto" variant="primary" arrow>
                  Mantente en contacto
                </BtnLink>
                <BtnLink to="/educacion-financiera" variant="outline">
                  Lee nuestros artículos
                </BtnLink>
              </div>
            </EmptyState>
          </Reveal>

          {/* Categorías previstas */}
          <Reveal delay={140} className="mt-10">
            <p className="text-center text-[11px] font-extrabold uppercase tracking-[0.18em] text-muted">
              Categorías que encontrarás aquí
            </p>
            <ul className="mt-4 flex flex-wrap justify-center gap-2.5" aria-label="Categorías de noticias previstas">
              {newsCategories.map((c) => (
                <li key={c} className="chip !text-primary-dark">
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Qué se publicará */}
      <section className="border-y border-line bg-surface py-16 md:py-24" aria-label="Qué publicaremos">
        <div className="wrap">
          <SectionHead
            kicker="Próximamente"
            title="Lo que verás en esta sección"
            desc="Cuatro tipos de publicaciones mantendrán informada a nuestra comunidad."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {upcomingTypes.map((t, i) => (
              <Reveal key={t.title} delay={i * 90}>
                <div className="card card-hover relative h-full overflow-hidden rounded-xl p-6">
                  <Guilloche className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 text-primary/12" />
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-lg border border-line bg-primary-soft/70 text-primary">
                    <Icon name={t.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="relative mt-5 font-display text-base font-extrabold text-inktext">{t.title}</h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted">{t.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Espacio reservado para el CMS de noticias */}
      {newsPosts.length > 0 && (
        <section className="py-16" aria-label="Publicaciones">
          <div className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {newsPosts.map((n) => (
              <article key={n.id} className="card rounded-xl p-6">
                <p className="text-sm font-bold text-primary">{n.category}</p>
                <h3 className="mt-2 font-display text-lg font-extrabold text-inktext">{n.title}</h3>
              </article>
            ))}
          </div>
        </section>
      )}

      <CTABand
        title="Mientras tanto, hablemos directamente."
        text="La mejor noticia siempre será verte en cualquiera de nuestras sucursales: Gurabo, Pedro García o Maimón."
      />
    </>
  );
}
