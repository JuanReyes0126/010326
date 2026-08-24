import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Reveal } from "../components/Reveal";
import { BtnLink, CTABand, PageHero, PendingInfo, SectionHead } from "../components/shared";
import { Icon } from "../components/Icons";
import { SavingsCard } from "../components/cards";
import { images, savingsProducts } from "../data/siteConfig";
import { usePageMeta } from "../lib/utils";

export function Ahorros() {
  usePageMeta(
    "Ahorros | Cooperativa San Francisco Javier — Santiago, R.D.",
    "Opciones de ahorro de la Cooperativa San Francisco Javier en Santiago de los Caballeros: ahorro, ahorro programado, ahorro infantil y certificados."
  );
  const [searchParams] = useSearchParams();

  // Desplazar hasta el producto indicado desde otras páginas (?producto=id)
  useEffect(() => {
    const id = searchParams.get("producto");
    if (!id) return;
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 120);
    return () => clearTimeout(t);
  }, [searchParams]);

  return (
    <>
      <PageHero
        kicker="Ahorro"
        title={
          <>
            Ahorra hoy. <span className="italic text-accent">Construye tu mañana.</span>
          </>
        }
        desc="Conoce las categorías de ahorro de la cooperativa. Las condiciones vigentes de cada producto (tasa, monto mínimo y requisitos) se publicarán aquí en cuanto sean aprobadas."
      />

      <section className="py-16 md:py-24" aria-label="Productos de ahorro">
        <div className="wrap grid gap-14 lg:grid-cols-[0.85fr_1.15fr]">
          {/* Columna introductoria pegajosa */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHead
              kicker="Tu dinero, con propósito"
              title="El ahorro que crece contigo"
              desc="Cada categoría está pensada para una etapa y una meta distinta. Nuestro equipo te ayudará a elegir la opción que mejor se adapta a tu plan de vida."
            />
            <Reveal delay={140} className="relative mt-10 max-w-md">
              <span className="pointer-events-none absolute -inset-2 -translate-x-3 translate-y-3 rounded-xl border-2 border-accent/50" aria-hidden="true" />
              <div className="overflow-hidden rounded-xl shadow-[var(--shadow-card)]">
                <img
                  src={images.ahorroFamilia}
                  alt="Familia dominicana construyendo el hábito del ahorro en casa"
                  className="img-breathe aspect-[4/3] w-full object-cover"
                  width={1200}
                  height={900}
                  loading="lazy"
                />
              </div>
            </Reveal>
            <Reveal delay={220} className="mt-10">
              <PendingInfo>
                Esta página se actualizará con las condiciones oficiales de cada producto de ahorro.
                Para información inmediata, visítanos o llama al equipo de atención.
              </PendingInfo>
            </Reveal>
            <Reveal delay={280} className="mt-8 flex flex-wrap gap-3.5">
              <BtnLink to="/contacto" variant="primary" arrow>
                Solicitar información
              </BtnLink>
              <BtnLink to="/hazte-socio" variant="outline">
                Hazte socio primero
              </BtnLink>
            </Reveal>
          </div>

          {/* Lista de productos */}
          <div className="space-y-7">
            {savingsProducts.map((p, i) => (
              <Reveal key={p.id} delay={Math.min(i * 80, 240)}>
                <SavingsCard product={p} detailed />
              </Reveal>
            ))}

            <Reveal delay={200}>
              <div className="card rounded-xl p-7 md:p-8">
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 flex-none items-center justify-center rounded-lg bg-accent-soft text-accent-dark">
                    <Icon name="chat" className="h-6 w-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-inktext">¿No sabes por dónde empezar?</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      Conversa con nosotros: te escuchamos, entendemos tu meta y te sugerimos la
                      alternativa de ahorro que mejor se ajuste. Sin apuros y sin letras pequeñas.
                    </p>
                    <BtnLink to="/contacto" variant="outline" size="sm" className="mt-4" arrow>
                      Conversar con un asesor
                    </BtnLink>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <CTABand
        title="Tu primera meta de ahorro empieza con una visita."
        text="Abre tu cuenta, define tu meta y deja que la constancia haga el resto."
      />
    </>
  );
}
