import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Reveal } from "../components/Reveal";
import { BtnLink, CTABand, IconTile, PageHero, PendingInfo, SectionHead } from "../components/shared";
import { Icon } from "../components/Icons";
import { LoanAccessCard } from "../components/cards";
import { images, loanProducts } from "../data/siteConfig";
import { cx, usePageMeta } from "../lib/utils";

export function Prestamos() {
  usePageMeta(
    "Préstamos | Cooperativa San Francisco Javier — Santiago, R.D.",
    "Líneas de financiamiento de la Cooperativa San Francisco Javier: personales, vehículos, vivienda, educación, negocios y emergencias."
  );
  const [searchParams] = useSearchParams();
  const [activeId, setActiveId] = useState(() => {
    const q = searchParams.get("cat");
    return loanProducts.some((p) => p.id === q) ? (q as string) : loanProducts[0].id;
  });
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = loanProducts.find((p) => p.id === activeId) ?? loanProducts[0];

  useEffect(() => {
    const q = searchParams.get("cat");
    if (q && loanProducts.some((p) => p.id === q)) setActiveId(q);
  }, [searchParams]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const idx = loanProducts.findIndex((p) => p.id === activeId);
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      const next = e.key === "ArrowRight" ? (idx + 1) % loanProducts.length : (idx - 1 + loanProducts.length) % loanProducts.length;
      setActiveId(loanProducts[next].id);
      tabRefs.current[next]?.focus();
    }
  };

  return (
    <>
      <PageHero
        kicker="Crédito"
        title={
          <>
            Financiamiento para <span className="italic text-accent">tus proyectos</span>
          </>
        }
        desc="Siete líneas de crédito pensadas para las metas de nuestras familias y emprendedores. Selecciona una categoría para conocer los detalles."
      />

      <section className="py-16 md:py-24" aria-label="Líneas de crédito">
        <div className="wrap">
          {/* Selector de categorías (pestañas accesibles) */}
          <div role="tablist" aria-label="Categorías de préstamos" onKeyDown={onKeyDown} className="flex gap-2.5 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {loanProducts.map((p, i) => (
              <button
                key={p.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`tab-${p.id}`}
                aria-selected={p.id === activeId}
                aria-controls={`panel-${p.id}`}
                tabIndex={p.id === activeId ? 0 : -1}
                onClick={() => setActiveId(p.id)}
                className={cx(
                  "flex flex-none items-center gap-2.5 rounded-lg border px-4 py-3 font-display text-sm font-extrabold transition-all duration-300",
                  p.id === activeId
                    ? "border-primary bg-primary text-white shadow-[0_10px_24px_-12px_rgb(15_93_72/0.6)]"
                    : "border-line bg-surface text-inktext/75 hover:border-primary/40 hover:text-primary"
                )}
              >
                <Icon name={p.icon} className="h-5 w-5" />
                {p.name}
              </button>
            ))}
          </div>

          {/* Panel de detalle */}
          <div
            key={active.id}
            role="tabpanel"
            id={`panel-${active.id}`}
            aria-labelledby={`tab-${active.id}`}
            className="anim-in mt-8"
            style={{ animationDuration: "0.5s" }}
          >
            <div className="card overflow-hidden rounded-xl">
              <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
                <div className="p-7 md:p-10">
                  <div className="flex items-center gap-4">
                    <IconTile name={active.icon} className="h-14 w-14" />
                    <div>
                      <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-primary">
                        Línea de crédito
                      </p>
                      <h2 className="font-display text-2xl font-extrabold tracking-tight text-inktext md:text-3xl">
                        {active.name}
                      </h2>
                    </div>
                  </div>
                  <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-muted">{active.description}</p>

                  <dl className="mt-8 grid gap-4 sm:grid-cols-3">
                    {[
                      { t: "Monto", v: active.amount ?? "Según evaluación" },
                      { t: "Plazo", v: active.term ?? "Según evaluación" },
                      { t: "Tasa", v: active.rate !== null ? `${active.rate}% anual` : "A consultar" },
                    ].map((item) => (
                      <div key={item.t} className="rounded-lg border border-line bg-background/70 p-4">
                        <dt className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-muted">{item.t}</dt>
                        <dd className="mt-1.5 font-display text-[15px] font-extrabold text-inktext">{item.v}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-8 flex flex-wrap gap-3.5">
                    <BtnLink to="/contacto" variant="primary" arrow>
                      Solicitar información
                    </BtnLink>
                    <BtnLink to={`/calculadoras?producto=${active.id}`} variant="outline">
                      <Icon name="calculator" className="h-4.5 w-4.5" />
                      Calcular cuota
                    </BtnLink>
                  </div>

                  <PendingInfo className="mt-8">
                    Los montos, plazos, tasas, requisitos y documentación de esta línea se
                    publicarán cuando sean aprobados por la cooperativa. Nuestro equipo puede
                    orientarte hoy mismo sobre el proceso de solicitud.
                  </PendingInfo>
                </div>

                <div className="relative hidden lg:block">
                  <img
                    src={images.hogarLlaves}
                    alt="Familia alcanzando una meta de financiamiento con la cooperativa"
                    className="absolute inset-0 h-full w-full object-cover"
                    width={1200}
                    height={800}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent" aria-hidden="true" />
                  <p className="absolute bottom-6 left-6 right-6 font-display text-xl font-extrabold leading-snug text-white">
                    “Cada crédito es una historia de progreso que acompañamos de cerca.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Todas las líneas */}
      <section className="border-t border-line bg-surface py-16 md:py-24" aria-label="Todas las líneas">
        <div className="wrap">
          <SectionHead
            kicker="Todas las líneas"
            title="Una opción para cada momento"
            desc="Del imprevisto de hoy al proyecto de mañana: revisa todas nuestras categorías de financiamiento."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {loanProducts.map((loan, i) => (
              <Reveal key={loan.id} delay={i * 60}>
                <LoanAccessCard loan={loan} />
              </Reveal>
            ))}
            <Reveal delay={420}>
              <div className="flex h-full flex-col justify-center rounded-xl border border-dashed border-line bg-background/60 p-6">
                <p className="font-display text-lg font-extrabold text-inktext">¿Necesitas algo distinto?</p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  Cuéntanos tu caso: en la cooperativa evaluamos cada solicitud de manera personal.
                </p>
                <BtnLink to="/contacto" variant="outline" size="sm" className="mt-4 w-fit" arrow>
                  Escríbenos
                </BtnLink>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand
        title="¿Listo para dar el siguiente paso?"
        text="Simula tu cuota con nuestra calculadora o conversa directamente con nuestro equipo."
      />
    </>
  );
}
