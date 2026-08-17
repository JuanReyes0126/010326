import { Reveal } from "../components/Reveal";
import { BtnLink, CTABand, PageHero, PendingInfo } from "../components/shared";
import { Icon } from "../components/Icons";
import { site } from "../data/siteConfig";
import { usePageMeta } from "../lib/utils";

type LegalKind = "privacidad" | "terminos" | "legal";

const content: Record<LegalKind, { kicker: string; title: string; intro: string; items: { t: string; d: string }[] }> = {
  privacidad: {
    kicker: "Legal",
    title: "Política de privacidad",
    intro:
      "En la Cooperativa San Francisco Javier cuidamos tus datos personales con el mismo rigor con el que cuidamos tus ahorros. Este documento se encuentra en preparación y revisión jurídica.",
    items: [
      { t: "Qué datos recopilamos", d: "Describiremos con precisión los datos que solicitamos y para qué." },
      { t: "Cómo los utilizamos", d: "Explicaremos las finalidades del tratamiento y sus límites." },
      { t: "Tus derechos", d: "Detallaremos cómo acceder, rectificar o solicitar la supresión de tus datos." },
      { t: "Medidas de seguridad", d: "Presentaremos las salvaguardas técnicas y organizativas que aplicamos." },
    ],
  },
  terminos: {
    kicker: "Legal",
    title: "Términos y condiciones",
    intro:
      "Los términos y condiciones que regirán el uso de este sitio web y de nuestros futuros canales digitales están siendo redactados junto a nuestros asesores legales.",
    items: [
      { t: "Uso del sitio web", d: "Condiciones de acceso y uso responsable de esta página." },
      { t: "Propiedad intelectual", d: "Uso de los contenidos, marca y materiales de la cooperativa." },
      { t: "Canales digitales", d: "Reglas de los servicios en línea cuando sean lanzados." },
      { t: "Actualizaciones", d: "Cómo comunicaremos los cambios relevantes de estos términos." },
    ],
  },
  legal: {
    kicker: "Legal",
    title: "Aviso legal",
    intro: `Este sitio web es el canal informativo oficial de ${site.name} La información publicada es de carácter orientativo y no sustituye la documentación contractual ni la atención personalizada en oficina.`,
    items: [
      { t: "Titular del sitio", d: "Datos identificativos de la cooperativa, publicados en cuanto estén completos." },
      { t: "Carácter informativo", d: "Las condiciones de productos y servicios se formalizan únicamente en oficina." },
      { t: "Responsabilidad", d: "Alcance y limitaciones del contenido publicado en este sitio." },
      { t: "Legislación aplicable", d: "Marco jurídico de la República Dominicana que rige este sitio." },
    ],
  },
};

export function Legal({ kind }: { kind: LegalKind }) {
  const c = content[kind];
  usePageMeta(
    `${c.title} | Cooperativa San Francisco Javier — Santiago, R.D.`,
    `${c.title} de la Cooperativa San Francisco Javier, INC. en Santiago de los Caballeros, República Dominicana.`
  );

  return (
    <>
      <PageHero kicker={c.kicker} title={<>{c.title}</>} desc={c.intro} />

      <section className="py-16 md:py-24" aria-label={c.title}>
        <div className="wrap max-w-3xl">
          <Reveal>
            <PendingInfo>
              Este documento se encuentra <strong className="font-extrabold">en preparación y revisión jurídica</strong>.
              Su versión definitiva será publicada aquí antes del lanzamiento público del sitio, con
              la fecha de entrada en vigencia correspondiente.
            </PendingInfo>
          </Reveal>

          <div className="mt-10 space-y-5">
            {c.items.map((item, i) => (
              <Reveal key={item.t} delay={i * 80}>
                <div className="card rounded-xl p-6">
                  <p className="flex items-center gap-3 font-display text-base font-extrabold text-inktext">
                    <span className="flex h-8 w-8 flex-none items-center justify-center rounded-lg bg-primary-soft/70 font-display text-sm font-black text-primary">
                      {i + 1}
                    </span>
                    {item.t}
                  </p>
                  <p className="mt-2.5 pl-11 text-sm leading-relaxed text-muted">{item.d}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-12">
            <div className="noise relative overflow-hidden rounded-xl bg-primary-deep p-8 md:p-10">
              <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
                <div>
                  <h2 className="font-display text-xl font-extrabold text-white md:text-2xl">
                    ¿Tienes una consulta sobre este documento?
                  </h2>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-white/65">
                    Escríbenos y con gusto te orientaremos. También puedes visitarnos en oficina:
                    estamos en Los Cerros de Gurabo, Santiago.
                  </p>
                </div>
                <div className="flex flex-none flex-wrap gap-3.5">
                  <BtnLink to="/contacto" variant="gold" arrow>
                    <Icon name="mail" className="h-4.5 w-4.5" strokeWidth={2} />
                    Contactar
                  </BtnLink>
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
