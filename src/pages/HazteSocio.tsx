import { useState } from "react";
import { Reveal } from "../components/Reveal";
import { BtnLink, CTABand, IconTile, PageHero, PendingInfo, SectionHead } from "../components/shared";
import { Icon } from "../components/Icons";
import { StepCard } from "../components/cards";
import { contactInfo, images, memberBenefits, membershipSteps } from "../data/siteConfig";
import { cx, usePageMeta } from "../lib/utils";

const faqs = [
  {
    q: "¿Quiénes pueden ser socios?",
    a: "La afiliación está abierta a las personas de nuestra comunidad que cumplan las condiciones establecidas por la cooperativa. Para conocer el perfil de socio vigente, contáctanos o visítanos en oficina: te explicaremos cada punto con claridad.",
  },
  {
    q: "¿Qué documentos necesito para ingresar?",
    a: "La documentación exacta se publica en cuanto es actualizada por la cooperativa. Como referencia general, los procesos de afiliación suelen requerir un documento de identidad vigente y datos de contacto. Llámanos y te daremos la lista precisa de hoy.",
  },
  {
    q: "¿Cuánto tiempo toma el proceso?",
    a: "El tiempo depende de la entrega de tu documentación y de la evaluación de tu solicitud. Nuestro equipo te mantendrá informado en cada etapa del proceso.",
  },
  {
    q: "¿Qué recibo al hacerme socio?",
    a: "Al incorporarte, pasas a formar parte de una comunidad: acceso a los servicios de la cooperativa, participación en la vida cooperativa y acompañamiento para tus metas financieras.",
  },
];

export function HazteSocio() {
  usePageMeta(
    "Hazte socio | Cooperativa San Francisco Javier — Santiago, R.D.",
    "Únete a la Cooperativa San Francisco Javier en Santiago de los Caballeros: conoce los beneficios del modelo cooperativo y el proceso de afiliación."
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      <PageHero
        kicker="Afiliación"
        title={
          <>
            Hazte socio: <span className="italic text-accent">tu lugar está aquí</span>
          </>
        }
        desc="Ser socio de una cooperativa no es abrir una cuenta: es formar parte de una institución que también es tuya. Conoce los beneficios y el camino para unirte."
      />

      {/* Beneficios */}
      <section className="py-16 md:py-24" aria-label="Beneficios de ser socio">
        <div className="wrap grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div>
            <SectionHead
              kicker="Beneficios"
              title="Lo que significa ser parte"
              desc="El modelo cooperativo ofrece ventajas que van más allá de lo financiero: pertenencia, participación y un equipo que te acompaña."
            />
            <Reveal delay={150} className="relative mt-10 max-w-md">
              <span className="pointer-events-none absolute -inset-2 translate-x-4 translate-y-4 rounded-xl border-2 border-accent/50" aria-hidden="true" />
              <div className="overflow-hidden rounded-xl shadow-[var(--shadow-card)]">
                <img
                  src={images.comunidad}
                  alt="Socios dominicanos participando en una asamblea comunitaria"
                  className="img-breathe aspect-[4/3] w-full object-cover"
                  width={1200}
                  height={900}
                  loading="lazy"
                />
              </div>
            </Reveal>
          </div>
          <div className="grid gap-x-10 sm:grid-cols-2">
            {memberBenefits.map((b, i) => (
              <Reveal key={b.title} delay={(i % 2) * 100}>
                <div className="group border-b border-line py-5">
                  <IconTile name={b.icon} className="h-11 w-11 transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white" />
                  <h3 className="mt-4 font-display text-base font-extrabold text-inktext">{b.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{b.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Proceso */}
      <section className="border-y border-line bg-surface py-16 md:py-24" aria-labelledby="proceso-socio">
        <div className="wrap">
          <SectionHead
            kicker="El proceso"
            title={<span id="proceso-socio">Cuatro pasos para unirte</span>}
            desc="Te acompañamos en cada etapa, desde la primera consulta hasta tu bienvenida como socio."
          />
          <div className="mt-14 grid gap-6 pt-4 md:grid-cols-2 xl:grid-cols-4">
            {membershipSteps.map((s, i) => (
              <Reveal key={s.title} delay={i * 100}>
                <StepCard step={i + 1} index={i} title={s.title} text={s.text} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Requisitos */}
      <section id="requisitos" className="scroll-mt-28 py-16 md:py-24" aria-label="Requisitos de afiliación">
        <div className="wrap max-w-4xl">
          <SectionHead
            kicker="Requisitos"
            title="Antes de comenzar"
            desc="Queremos que llegues con toda la información en mano. Los requisitos vigentes de afiliación se publicarán oficialmente en esta página."
          />
          <Reveal delay={140} className="mt-8">
            <PendingInfo>
              Los requisitos, la documentación y las condiciones de ingreso se encuentran en
              actualización institucional. Para obtener la información vigente hoy, llámanos al{" "}
              <a href={contactInfo.phoneHref} className="font-extrabold text-primary-dark underline underline-offset-2">
                {contactInfo.phoneDisplay}
              </a>{" "}
              o visítanos en Los Cerros de Gurabo: te entregaremos la lista completa y resolveremos
              todas tus dudas.
            </PendingInfo>
          </Reveal>
          <Reveal delay={200} className="mt-8 flex flex-wrap gap-3.5">
            <BtnLink to="/contacto" variant="primary" arrow>
              Solicitar requisitos actuales
            </BtnLink>
            <a href={contactInfo.phoneHref} className="btn btn-outline">
              <Icon name="phone" className="h-4.5 w-4.5" strokeWidth={2} />
              {contactInfo.phoneDisplay}
            </a>
          </Reveal>
        </div>
      </section>

      {/* Preguntas frecuentes */}
      <section className="border-t border-line bg-surface py-16 md:py-24" aria-label="Preguntas frecuentes">
        <div className="wrap max-w-3xl">
          <SectionHead kicker="Preguntas frecuentes" title="Resolvamos tus dudas" />
          <div className="mt-10 divide-y divide-line rounded-xl border border-line bg-background/60">
            {faqs.map((f, i) => {
              const open = openFaq === i;
              return (
                <Reveal key={f.q} delay={i * 60}>
                  <h3>
                    <button
                      type="button"
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                      aria-expanded={open}
                      aria-controls={`faq-panel-${i}`}
                      onClick={() => setOpenFaq(open ? null : i)}
                    >
                      <span className="font-display text-[15px] font-extrabold text-inktext md:text-base">{f.q}</span>
                      <span
                        className={cx(
                          "flex h-8 w-8 flex-none items-center justify-center rounded-full border border-line text-primary transition-transform duration-300",
                          open && "rotate-90 border-primary bg-primary text-white"
                        )}
                      >
                        <Icon name="chevron" className="h-4 w-4" strokeWidth={2.4} />
                      </span>
                    </button>
                  </h3>
                  <div
                    id={`faq-panel-${i}`}
                    className={cx(
                      "grid transition-all duration-300 ease-out",
                      open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <p className="px-6 pb-6 text-sm leading-relaxed text-muted">{f.a}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <CTABand
        title="Tu comunidad financiera te está esperando."
        text="Da el primer paso hoy: una visita, una llamada, una conversación."
      />
    </>
  );
}
