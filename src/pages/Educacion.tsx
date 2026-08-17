import { useMemo, useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { Reveal } from "../components/Reveal";
import { BtnLink, CTABand, PageHero, PendingInfo, SectionHead } from "../components/shared";
import { Icon } from "../components/Icons";
import { ArticleCard } from "../components/cards";
import { articleCategories, articles } from "../data/articles";
import { cx, usePageMeta } from "../lib/utils";

/* ---------- Listado con filtros por categoría ---------- */
export function Educacion() {
  usePageMeta(
    "Educación Financiera | Cooperativa San Francisco Javier — Santiago, R.D.",
    "Artículos de educación financiera de la Cooperativa San Francisco Javier: ahorro, crédito, presupuesto, seguridad financiera y emprendimiento."
  );
  const [category, setCategory] = useState<string>("Todos");

  const filtered = useMemo(
    () => (category === "Todos" ? articles : articles.filter((a) => a.category === category)),
    [category]
  );

  return (
    <>
      <PageHero
        kicker="Educación financiera"
        title={
          <>
            Conocimiento que <span className="italic text-accent">hace crecer tu dinero</span>
          </>
        }
        desc="Artículos claros y prácticos sobre ahorro, crédito, presupuesto y seguridad financiera. Contenido educativo general: no constituye asesoría financiera personalizada."
      />

      <section className="py-16 md:py-24" aria-label="Artículos de educación financiera">
        <div className="wrap">
          {/* Filtros */}
          <div className="flex flex-wrap items-center gap-2.5" role="group" aria-label="Filtrar artículos por categoría">
            {["Todos", ...articleCategories].map((c) => (
              <button
                key={c}
                type="button"
                className={cx("chip cursor-pointer !py-2 !px-4 !text-[13px]", category === c && "chip--active")}
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
              >
                {c}
              </button>
            ))}
          </div>

          <p className="mt-5 text-sm font-bold text-muted" role="status">
            {filtered.length} {filtered.length === 1 ? "artículo" : "artículos"}
            {category !== "Todos" && ` en “${category}”`}
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filtered.map((a, i) => (
              <Reveal key={a.slug} delay={Math.min(i * 80, 240)}>
                <ArticleCard article={a} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={160} className="mt-12">
            <PendingInfo>
              Estos artículos son material educativo de carácter general y no representan asesoría
              financiera personalizada. Para decisiones sobre productos y servicios, conversa con
              nuestro equipo.
            </PendingInfo>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="¿Listo para poner en práctica lo aprendido?"
        text="Abre tu cuenta de ahorro o simula tu próximo financiamiento con nuestras herramientas."
      />
    </>
  );
}

/* ---------- Detalle de artículo ---------- */
export function Articulo() {
  const { slug } = useParams();
  const article = articles.find((a) => a.slug === slug);

  usePageMeta(
    article
      ? `${article.title} | Educación Financiera — Cooperativa San Francisco Javier`
      : "Educación Financiera | Cooperativa San Francisco Javier",
    article?.excerpt
  );

  if (!article) return <Navigate to="/educacion-financiera" replace />;

  const related = articles.filter((a) => a.slug !== article.slug && a.category === article.category);
  const others = related.length > 0 ? related : articles.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <section className="noise relative overflow-hidden bg-ink pb-14 pt-20 md:pb-20 md:pt-28">
        <div
          className="pointer-events-none absolute inset-0"
          style={{ background: "radial-gradient(700px 340px at 15% 0%, rgb(15 93 72 / 0.5), transparent 65%)" }}
          aria-hidden="true"
        />
        <div className="wrap relative">
          <Reveal>
            <Link
              to="/educacion-financiera"
              className="inline-flex items-center gap-2 text-sm font-bold text-white/60 transition-colors hover:text-accent"
            >
              <Icon name="chevron" className="h-4 w-4 rotate-180" strokeWidth={2.4} />
              Todos los artículos
            </Link>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-accent px-3.5 py-1.5 text-xs font-black uppercase tracking-[0.12em] text-primary-deep">
                {article.category}
              </span>
              <span className="flex items-center gap-1.5 text-sm font-bold text-white/60">
                <Icon name="clock" className="h-4 w-4" />
                {article.readMinutes} min de lectura
              </span>
            </div>
            <h1 className="mt-6 max-w-3xl font-display text-3xl font-extrabold leading-[1.1] tracking-tight text-white md:text-5xl">
              {article.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 md:text-lg">{article.excerpt}</p>
          </Reveal>
        </div>
      </section>

      <article className="py-14 md:py-20" aria-label={article.title}>
        <div className="wrap grid gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-2xl">
            {article.body.map((p, i) => (
              <Reveal key={i} delay={Math.min(i * 60, 180)}>
                <p
                  className={cx(
                    "leading-[1.85] text-inktext/85",
                    i === 0
                      ? "font-display text-lg font-semibold text-inktext md:text-xl"
                      : "mt-6 text-[15.5px] md:text-base"
                  )}
                >
                  {p}
                </p>
              </Reveal>
            ))}

            <Reveal delay={140} className="mt-10">
              <PendingInfo>
                Contenido educativo de carácter general. No constituye asesoría financiera
                personalizada ni una oferta de productos o servicios.
              </PendingInfo>
            </Reveal>
          </div>

          {/* Puntos clave */}
          <aside className="lg:sticky lg:top-32 lg:self-start" aria-label="Puntos clave del artículo">
            <Reveal delay={120}>
              <div className="noise relative overflow-hidden rounded-xl bg-primary-deep p-7 text-white md:p-8">
                <p className="kicker kicker--light">Puntos clave</p>
                <ul className="mt-6 space-y-4">
                  {article.keyPoints.map((k, i) => (
                    <li key={k} className="flex items-start gap-3.5">
                      <span className="mt-0.5 flex h-7 w-7 flex-none items-center justify-center rounded-full bg-accent font-display text-xs font-black text-primary-deep">
                        {i + 1}
                      </span>
                      <span className="text-sm leading-relaxed text-white/85">{k}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-8 border-t border-white/12 pt-6">
                  <BtnLink to="/hazte-socio" variant="gold" size="sm" arrow>
                    Quiero ser socio
                  </BtnLink>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </article>

      <section className="border-t border-line bg-surface py-16 md:py-20" aria-label="Artículos relacionados">
        <div className="wrap">
          <SectionHead kicker="Sigue aprendiendo" title="Más lecturas para tus finanzas" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {others.slice(0, 3).map((a, i) => (
              <Reveal key={a.slug} delay={i * 90}>
                <ArticleCard article={a} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
