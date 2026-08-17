import { Reveal } from "../components/Reveal";
import { BtnLink, CTABand, Guilloche, PageHero, PendingInfo } from "../components/shared";
import { Icon } from "../components/Icons";
import { site } from "../data/siteConfig";
import { usePageMeta } from "../lib/utils";
import type { IconName } from "../data/siteConfig";

const modules: { icon: IconName; title: string; text: string }[] = [
  { icon: "user", title: "Perfil del socio", text: "Tus datos y tu información de afiliación en un solo lugar." },
  { icon: "piggy", title: "Ahorros y aportes", text: "Consulta el estado de tus cuentas de ahorro." },
  { icon: "briefcase", title: "Préstamos y cuotas", text: "Revisa tus financiamientos activos y su calendario de pagos." },
  { icon: "doc", title: "Estados de cuenta", text: "Descarga tus estados de cuenta cuando los necesites." },
  { icon: "pulse", title: "Movimientos", text: "Historial claro y ordenado de tus operaciones." },
  { icon: "lock", title: "Documentos", text: "Certificaciones y documentos disponibles en línea." },
];

export function Acceso() {
  usePageMeta(
    "Acceso a socios | Cooperativa San Francisco Javier — Santiago, R.D.",
    "Portal de socios de la Cooperativa San Francisco Javier: próximamente podrás consultar tus ahorros, préstamos y estados de cuenta en línea."
  );

  return (
    <>
      <PageHero
        kicker="Portal de socios"
        title={
          <>
            Tu cooperativa, <span className="italic text-accent">pronto en línea</span>
          </>
        }
        desc="Estamos desarrollando un portal seguro para que consultes tu información financiera desde cualquier lugar. Por ahora, toda la atención es personalizada en oficina y por teléfono."
      >
        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-display text-xs font-black uppercase tracking-[0.16em] text-primary-deep">
            <Icon name="lock" className="h-4 w-4" strokeWidth={2.2} />
            En desarrollo
          </span>
          <p className="text-sm font-semibold text-white/60">
            La seguridad de tu información es prioridad: lanzaremos el portal con todos los controles necesarios.
          </p>
        </div>
      </PageHero>

      <section className="py-16 md:py-24" aria-label="Funciones del futuro portal">
        <div className="wrap">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((m, i) => (
              <Reveal key={m.title} delay={i * 70}>
                <div className="card card-hover relative h-full overflow-hidden rounded-xl p-6">
                  <Guilloche className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 text-primary/10" />
                  <span className="relative flex h-12 w-12 items-center justify-center rounded-lg border border-line bg-primary-soft/70 text-primary">
                    <Icon name={m.icon} className="h-6 w-6" />
                  </span>
                  <h2 className="relative mt-5 font-display text-base font-extrabold text-inktext">{m.title}</h2>
                  <p className="relative mt-2 text-sm leading-relaxed text-muted">{m.text}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={180} className="mx-auto mt-12 max-w-3xl">
            <PendingInfo>
              El portal de socios no está operativo todavía. Mientras tanto, puedes consultar toda tu
              información directamente en nuestra oficina o llamando a nuestro equipo de atención.
              Nunca compartas claves o datos sensibles por teléfono o mensajes: la cooperativa jamás
              los solicitará por esas vías.
            </PendingInfo>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="¿Aún no eres socio? Este también es tu futuro."
        text={`Únete a ${site.shortName} y prepárate para disfrutar de todos nuestros canales.`}
      />
    </>
  );
}
