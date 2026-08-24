import { Reveal } from "../components/Reveal";
import { BtnLink, CTABand, PageHero, PendingInfo, SectionHead } from "../components/shared";
import { Icon } from "../components/Icons";
import { Calculator } from "../components/Calculator";
import { calculatorConfig } from "../data/siteConfig";
import { usePageMeta } from "../lib/utils";

export function Calculadoras() {
  usePageMeta(
    "Calculadora de préstamos | Cooperativa San Francisco Javier — Santiago, R.D.",
    "Simula la cuota mensual de tu préstamo con la calculadora de la Cooperativa San Francisco Javier en Santiago de los Caballeros."
  );

  const explanations = [
    {
      icon: "calculator" as const,
      title: "Cuota mensual estimada",
      text: "El pago fijo que realizarías cada mes durante todo el plazo del préstamo, calculado con el método de amortización francesa.",
    },
    {
      icon: "coin" as const,
      title: "Total pagado",
      text: "La suma de todas las cuotas al finalizar el plazo: el capital solicitado más los intereses generados.",
    },
    {
      icon: "scale" as const,
      title: "Intereses estimados",
      text: "El costo del financiamiento: la diferencia entre el total pagado y el monto que solicitaste.",
    },
  ];

  return (
    <>
      <PageHero
        kicker="Herramientas"
        title={
          <>
            Calculadoras <span className="italic text-accent">financieras</span>
          </>
        }
        desc="Antes de solicitar un financiamiento, simula tu cuota y conoce el costo total estimado. Decidir con información siempre es mejor."
      />

      <section className="py-16 md:py-24" aria-label="Calculadora de préstamos">
        <div className="wrap max-w-5xl">
          <Reveal>
            <Calculator />
          </Reveal>
          <Reveal delay={140} className="mt-6">
            <PendingInfo>
              {calculatorConfig.disclaimer} La tasa mostrada es un valor de ejemplo que puedes
              ajustar según la indicada por la cooperativa.
            </PendingInfo>
          </Reveal>
        </div>
      </section>

      <section className="border-t border-line bg-surface py-16 md:py-24" aria-label="Cómo leer los resultados">
        <div className="wrap">
          <SectionHead
            kicker="Guía rápida"
            title="Cómo leer tu simulación"
            desc="Tres cifras clave para entender cualquier préstamo antes de firmarlo."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {explanations.map((e, i) => (
              <Reveal key={e.title} delay={i * 100}>
                <div className="card card-hover h-full rounded-xl p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-line bg-primary-soft/70 text-primary">
                    <Icon name={e.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-extrabold text-inktext">{e.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{e.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-14">
            <div className="noise relative overflow-hidden rounded-xl bg-primary-deep p-8 md:p-12">
              <div className="relative grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
                <div>
                  <h3 className="font-display text-2xl font-extrabold tracking-tight text-white md:text-3xl">
                    Antes de decidir, tres preguntas clave
                  </h3>
                  <ul className="mt-6 space-y-3.5 text-sm leading-relaxed text-white/75 md:text-base">
                    {[
                      "¿La cuota cabe con holgura en mi presupuesto mensual?",
                      "¿Entiendo la tasa, el plazo y los cargos asociados?",
                      "¿El préstamo financia una meta clara y definida?",
                    ].map((q, i) => (
                      <li key={q} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 flex-none items-center justify-center rounded-full bg-accent font-display text-xs font-black text-primary-deep">
                          {i + 1}
                        </span>
                        {q}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-3.5">
                  <BtnLink to="/prestamos" variant="gold" arrow>
                    Ver líneas de crédito
                  </BtnLink>
                  <BtnLink to="/contacto" variant="lightOutline">
                    Hablar con un asesor
                  </BtnLink>
                  <BtnLink to="/educacion-financiera/antes-de-solicitar-un-prestamo" variant="lightOutline">
                    <Icon name="book" className="h-4.5 w-4.5" />
                    Guía: antes de solicitar un préstamo
                  </BtnLink>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="¿La simulación te convenció? Hablemos."
        text="Nuestro equipo revisará tu caso contigo, con números claros y sin apuros."
      />
    </>
  );
}
