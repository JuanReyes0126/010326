import { Link } from "react-router-dom";
import { Reveal, WordReveal } from "../components/Reveal";
import { BtnLink, CTABand, Guilloche, PendingInfo, SectionHead, StatusPill } from "../components/shared";
import { Icon } from "../components/Icons";
import { SavingsCard, LoanAccessCard, ArticleCard, StepCard, LocationCard } from "../components/cards";
import { Calculator } from "../components/Calculator";
import { MapEmbed } from "../components/MapEmbed";
import {
  cooWords,
  contactInfo,
  hours,
  images,
  loanProducts,
  locations,
  memberBenefits,
  membershipSteps,
  quickAccess,
  savingsProducts,
  site,
} from "../data/siteConfig";
import { articles } from "../data/articles";
import { cx, todayHours, usePageMeta } from "../lib/utils";

/* ---------- Franja de palabras cooperativistas ---------- */
function Marquee() {
  const items = [...cooWords, ...cooWords];
  return (
    <div className="marquee overflow-hidden border-y border-primary-dark/40 bg-primary-deep py-3.5" aria-label="Valores cooperativistas">
      <div className="marquee-track items-center gap-8">
        {items.map((word, i) => (
          <span key={`${word}-${i}`} className="flex items-center gap-8" aria-hidden={i >= cooWords.length || undefined}>
            <span className="whitespace-nowrap font-display text-sm font-bold uppercase tracking-[0.28em] text-white/75">
              {word}
            </span>
            <span className="h-1.5 w-1.5 rotate-45 bg-accent" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  const today = todayHours();
  return (
    <section className="relative overflow-hidden">
      {/* Fondo por capas */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(820px 420px at 8% -6%, rgb(15 93 72 / 0.13), transparent 62%), radial-gradient(700px 380px at 96% 18%, rgb(217 165 46 / 0.12), transparent 58%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage: "radial-gradient(760px 520px at 70% 20%, black, transparent 78%)",
          WebkitMaskImage: "radial-gradient(760px 520px at 70% 20%, black, transparent 78%)",
        }}
      />

      <div className="wrap relative grid items-center gap-14 py-14 md:py-20 lg:grid-cols-12 lg:gap-10">
        {/* Columna de contenido */}
        <div className="lg:col-span-6">
          <Reveal>
            <p className="kicker">
              {site.legalType} · Santiago, R.D.
            </p>
          </Reveal>
          <h1 className="mt-6 font-display text-[2.55rem] font-black leading-[1.02] tracking-tight text-inktext sm:text-5xl lg:text-[3.6rem] xl:text-[4rem]">
            <WordReveal text="Construimos juntos" startDelay={80} />
            <br />
            <span className="italic text-primary">
              <WordReveal text="tu futuro financiero." startDelay={420} />
            </span>
          </h1>
          <Reveal delay={250}>
            <p className="mt-7 max-w-xl text-base leading-relaxed text-muted md:text-lg">
              En Cooperativa San Francisco Javier trabajamos para ayudarte a ahorrar, alcanzar tus
              metas y construir un futuro financiero más sólido.
            </p>
          </Reveal>
          <Reveal delay={380} className="mt-9 flex flex-wrap items-center gap-3.5">
            <BtnLink to="/servicios" variant="primary" arrow>
              Conoce nuestros servicios
            </BtnLink>
            <BtnLink to="/hazte-socio" variant="outline">
              Hazte socio
            </BtnLink>
            <Link
              to="/sucursales"
              className="group inline-flex items-center gap-2 text-sm font-extrabold text-primary transition-colors hover:text-primary-dark"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-primary/30 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                <Icon name="pin" className="h-4 w-4" strokeWidth={2.2} />
              </span>
              Encuentra tu sucursal
            </Link>
          </Reveal>
          <Reveal delay={500} className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3">
            {["Atención personalizada", "Espíritu cooperativista", "Comunidad de Santiago"].map((t) => (
              <span key={t} className="flex items-center gap-2 text-[13px] font-bold text-primary-dark">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary/12 text-primary">
                  <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                </span>
                {t}
              </span>
            ))}
          </Reveal>
        </div>

        {/* Collage fotográfico */}
        <div className="relative lg:col-span-6">
          <div className="relative mx-auto h-[400px] max-w-[540px] sm:h-[460px] md:h-[520px]">
            <Reveal delay={200} className="absolute right-0 top-0 w-[74%] md:w-[72%]">
              <span
                className="pointer-events-none absolute -inset-2 translate-x-4 translate-y-4 rounded-xl border-2 border-accent/60"
                aria-hidden="true"
              />
              <div className="overflow-hidden rounded-xl shadow-[var(--shadow-lift)]">
                <img
                  src={images.heroPrincipal}
                  alt="Asesora de la cooperativa atendiendo con cercanía a una socia en Santiago"
                  className="img-breathe aspect-[5/4] w-full object-cover"
                  width={1248}
                  height={1024}
                  fetchPriority="high"
                />
              </div>
            </Reveal>

            <Reveal delay={380} className="absolute bottom-4 left-0 w-[44%] md:w-[42%] md:bottom-8">
              <div className="-rotate-3 overflow-hidden rounded-xl border-[5px] border-surface shadow-[var(--shadow-lift)] transition-transform duration-500 hover:rotate-0">
                <img
                  src={images.heroEmprendedor}
                  alt="Emprendedor dominicano frente a su negocio en Santiago de los Caballeros"
                  className="aspect-[4/5] w-full object-cover"
                  width={896}
                  height={1120}
                  loading="lazy"
                />
              </div>
            </Reveal>

            {/* Estado en vivo */}
            <Reveal delay={560} className="absolute -left-2 top-6 md:left-4 md:top-14">
              <div className="anim-float w-56 rounded-xl border border-line bg-surface/95 p-4 shadow-[var(--shadow-lift)] backdrop-blur">
                <StatusPill />
                <p className="mt-3 text-[13px] font-bold text-inktext">
                  Hoy · {today.name}
                  <span className="mt-0.5 block font-semibold text-muted">{today.text}</span>
                </p>
              </div>
            </Reveal>

            {/* Chip de identidad */}
            <Reveal delay={680} className="absolute bottom-0 right-4 md:bottom-2 md:right-10">
              <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 font-display text-[12px] font-black uppercase tracking-[0.16em] text-primary-deep shadow-lg">
                <span className="h-1.5 w-1.5 rounded-full bg-primary-deep" aria-hidden="true" />
                Ahorro · Crédito · Comunidad
              </span>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Franja de información institucional ---------- */
function InfoStrip() {
  const today = todayHours();
  const items: { icon: "pin" | "phone" | "clock" | "users"; label: string; value: string; href: string; cta: string }[] = [
    {
      icon: "pin",
      label: "Nuestras sucursales",
      value: "Gurabo (Sede Principal), Pedro García y Maimón",
      href: "/sucursales",
      cta: "Ver ubicaciones",
    },
    {
      icon: "phone",
      label: "Llámanos",
      value: contactInfo.phoneDisplay,
      href: contactInfo.phoneHref,
      cta: "Llamar ahora",
    },
    {
      icon: "clock",
      label: `Horario de hoy · ${today.name}`,
      value: today.text,
      href: "/contacto",
      cta: "Horario completo",
    },
    {
      icon: "users",
      label: "Atención",
      value: "Presencial y telefónica, con la cercanía de siempre",
      href: "/contacto",
      cta: "Escríbenos",
    },
  ];
  const isInternal = (href: string) => href.startsWith("/");
  return (
    <section aria-label="Información de contacto y horarios" className="border-y border-line bg-surface">
      <div className="wrap grid divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {items.map((item, i) => (
          <Reveal key={item.label} delay={i * 90} className="px-1 py-6 sm:px-6 sm:first:pl-1">
            <div className="flex items-start gap-3.5">
              <span className="mt-0.5 text-primary">
                <Icon name={item.icon} className="h-6 w-6" />
              </span>
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-muted">{item.label}</p>
                <p className="mt-1 text-sm font-bold leading-snug text-inktext">{item.value}</p>
                {isInternal(item.href) ? (
                  <Link to={item.href} className="link-line mt-1.5 inline-block text-[13px] font-extrabold text-primary">
                    {item.cta}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-line mt-1.5 inline-block text-[13px] font-extrabold text-primary"
                  >
                    {item.cta}
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------- Accesos rápidos (rejilla asimétrica) ---------- */
function QuickAccess() {
  return (
    <section className="py-20 md:py-24" aria-labelledby="accesos-titulo">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            kicker="Accesos rápidos"
            title={<span id="accesos-titulo">¿Qué necesitas hoy?</span>}
            desc="Ve directo a lo que buscas: financiamiento, ahorro, afiliación o una conversación con nuestro equipo."
          />
          <Reveal delay={150}>
            <Link to="/servicios" className="link-line inline-flex items-center gap-2 font-display text-sm font-extrabold text-primary">
              Ver todos los servicios
              <Icon name="arrow" className="h-4 w-4" strokeWidth={2.2} />
            </Link>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {quickAccess.map((item, i) =>
            item.featured ? (
              <Reveal key={item.title} delay={i * 70} className="sm:col-span-2">
                <Link
                  to={item.to}
                  className="noise group relative flex h-full flex-col justify-between overflow-hidden rounded-xl bg-ink p-7 text-white transition-transform duration-300 hover:-translate-y-1.5 md:p-8"
                >
                  <Guilloche className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 text-accent/30" />
                  <div className="relative flex items-start justify-between gap-4">
                    <span className="flex h-13 w-13 items-center justify-center rounded-lg bg-white/10 p-3 text-accent">
                      <Icon name={item.icon} className="h-7 w-7" />
                    </span>
                    <Icon name="arrowUpRight" className="h-6 w-6 text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={2} />
                  </div>
                  <div className="relative mt-14 md:mt-20">
                    <h3 className="font-display text-2xl font-extrabold tracking-tight md:text-[1.7rem]">{item.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-white/65">{item.text}</p>
                  </div>
                </Link>
              </Reveal>
            ) : (
              <Reveal key={item.title} delay={i * 70}>
                <Link
                  to={item.to}
                  className="card card-hover group flex h-full flex-col rounded-xl p-7"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-lg border border-line bg-primary-soft/70 text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                    <Icon name={item.icon} className="h-6 w-6" />
                  </span>
                  <h3 className="mt-5 font-display text-lg font-extrabold tracking-tight text-inktext">{item.title}</h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">{item.text}</p>
                  <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-primary">
                    Ir
                    <Icon name="arrow" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" strokeWidth={2.2} />
                  </span>
                </Link>
              </Reveal>
            )
          )}
        </div>
      </div>
    </section>
  );
}

/* ---------- Sucursales (banda destacada) ---------- */
function SucursalesPreview() {
  return (
    <section className="border-y border-line bg-surface py-20 md:py-24" aria-labelledby="sucursales-titulo">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            kicker="Nuestras sucursales"
            title={
              <span id="sucursales-titulo">
                Cada vez <span className="italic text-primary">más cerca de ti</span>
              </span>
            }
            desc="Estamos en tres puntos de la región: nuestra Sede Principal en Gurabo y las sucursales de Pedro García y Maimón."
          />
          <Reveal delay={150}>
            <BtnLink to="/sucursales" variant="primary" arrow>
              Encuentra tu sucursal
            </BtnLink>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {locations.map((loc, i) => (
            <Reveal key={loc.id} delay={i * 110}>
              <LocationCard location={loc} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Ahorros (columna pegajosa) ---------- */
function SavingsPreview() {
  return (
    <section className="border-y border-line bg-surface py-20 md:py-28" aria-labelledby="ahorros-titulo">
      <div className="wrap grid gap-14 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHead
            kicker="Ahorro"
            title={
              <span id="ahorros-titulo">
                Ahorra hoy. <span className="italic text-primary">Construye tu mañana.</span>
              </span>
            }
            desc="El ahorro es la semilla de toda meta. Conoce las categorías que estamos preparando para ti y consulta en oficina las condiciones vigentes de cada una."
          />
          <Reveal delay={150} className="relative mt-10 max-w-md">
            <span className="pointer-events-none absolute -inset-2 -translate-x-3 translate-y-3 rounded-xl border-2 border-accent/50" aria-hidden="true" />
            <div className="overflow-hidden rounded-xl shadow-[var(--shadow-card)]">
              <img
                src={images.ahorroFamilia}
                alt="Familia dominicana ahorrando monedas juntos en su hogar"
                className="img-breathe aspect-[4/3] w-full object-cover"
                width={1200}
                height={900}
                loading="lazy"
              />
            </div>
            <p className="mt-4 flex items-center gap-2 text-[13px] font-bold text-muted">
              <Icon name="sprout" className="h-4 w-4 text-primary" />
              Cada meta comienza con el primer aporte.
            </p>
          </Reveal>
        </div>

        <div className="space-y-6">
          {savingsProducts.slice(0, 4).map((p, i) => (
            <Reveal key={p.id} delay={i * 90}>
              <SavingsCard product={p} />
            </Reveal>
          ))}
          <Reveal delay={120}>
            <div className="flex flex-wrap items-center justify-between gap-5 rounded-xl border border-dashed border-line bg-background/70 px-6 py-5">
              <p className="text-sm font-bold text-inktext">
                ¿Buscas otra alternativa de ahorro?
                <span className="block text-[13px] font-semibold text-muted">
                  Estamos ampliando nuestra oferta: pregúntanos en oficina.
                </span>
              </p>
              <BtnLink to="/ahorros" variant="outline" size="sm" arrow>
                Ver todas las opciones
              </BtnLink>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ---------- Préstamos (banda oscura) ---------- */
function LoansBand() {
  return (
    <section className="noise relative overflow-hidden bg-ink py-20 md:py-28" aria-labelledby="prestamos-titulo">
      <Guilloche className="pointer-events-none absolute -left-28 top-10 h-[440px] w-[440px] text-accent/15" />
      <div className="wrap relative grid gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
        <div>
          <SectionHead
            light
            kicker="Crédito"
            title={<span id="prestamos-titulo">Financiamiento para tus proyectos</span>}
            desc="Explora nuestras líneas de crédito. Los montos, plazos y tasas se definen según evaluación y se publicarán en cuanto sean aprobados por la cooperativa."
          />
          <div className="mt-10 grid gap-3 sm:grid-cols-2">
            {loanProducts.map((loan, i) => (
              <Reveal key={loan.id} delay={i * 60}>
                <LoanAccessCard loan={loan} dark />
              </Reveal>
            ))}
            <Reveal delay={420}>
              <div className="flex flex-col justify-center gap-2 rounded-xl border border-dashed border-white/15 p-5 text-sm text-white/60">
                <span className="font-display font-extrabold text-white">¿Otro destino?</span>
                Cuéntanos tu proyecto: evaluamos cada caso con la atención que merece.
              </div>
            </Reveal>
          </div>
          <Reveal delay={200} className="mt-9 flex flex-wrap gap-3.5">
            <BtnLink to="/prestamos" variant="gold" arrow>
              Explorar préstamos
            </BtnLink>
            <BtnLink to="/calculadoras" variant="lightOutline">
              Calcular cuota
            </BtnLink>
          </Reveal>
        </div>

        <Reveal delay={180} className="relative">
          <span className="pointer-events-none absolute -inset-2 translate-x-4 translate-y-4 rounded-xl border-2 border-accent/40" aria-hidden="true" />
          <div className="overflow-hidden rounded-xl shadow-2xl">
            <img
              src={images.hogarLlaves}
              alt="Pareja dominicana recibiendo las llaves de su nuevo hogar"
              className="img-breathe aspect-[4/3] w-full object-cover"
              width={1200}
              height={800}
              loading="lazy"
            />
          </div>
          <p className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-ink/85 px-4 py-2.5 text-[13px] font-bold text-white backdrop-blur">
            <Icon name="pin" className="h-4 w-4 text-accent" />
            Las metas se logran paso a paso
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Calculadora ---------- */
function CalculatorSection() {
  const steps = [
    { n: "01", t: "Indica el monto", d: "Usa el deslizador o escribe la cantidad que necesitas." },
    { n: "02", t: "Ajusta tasa y plazo", d: "Ingresa la tasa indicada por la cooperativa y el plazo en meses o años." },
    { n: "03", t: "Revisa tu cuota", d: "Obtén al instante la cuota mensual, el total y los intereses estimados." },
  ];
  return (
    <section className="py-20 md:py-28" aria-labelledby="calculadora-titulo">
      <div className="wrap grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <div className="lg:sticky lg:top-32">
          <SectionHead
            kicker="Herramientas"
            title={
              <span id="calculadora-titulo">
                Calculadora de <span className="italic text-primary">préstamos</span>
              </span>
            }
            desc="Simula tu cuota mensual antes de solicitar tu financiamiento. Una herramienta clara, para decidir con información."
          />
          <ol className="mt-9 space-y-5">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 100} as="li" className="flex gap-4">
                <span className="font-display text-lg font-black text-accent-dark">{s.n}</span>
                <div>
                  <p className="font-display text-[15px] font-extrabold text-inktext">{s.t}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{s.d}</p>
                </div>
              </Reveal>
            ))}
          </ol>
          <Reveal delay={220} className="mt-9">
            <PendingInfo>
              La tasa que aparece es un valor de ejemplo editable. La tasa oficial de cada producto
              será publicada cuando la cooperativa la defina.
            </PendingInfo>
          </Reveal>
        </div>
        <Reveal delay={120}>
          <Calculator compact />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Beneficios de ser socio ---------- */
function BenefitsSection() {
  return (
    <section className="border-y border-line bg-surface py-20 md:py-28" aria-labelledby="beneficios-titulo">
      <div className="wrap">
        <SectionHead
          center
          kicker="¿Por qué ser socio?"
          title={<span id="beneficios-titulo">Ser socio es ser parte de algo más grande</span>}
          desc="El modelo cooperativo pone a las personas primero: cada socio construye, participa y crece junto a su comunidad."
        />
        <div className="mx-auto mt-14 grid max-w-5xl gap-x-14 md:grid-cols-2">
          {memberBenefits.map((b, i) => (
            <Reveal key={b.title} delay={(i % 2) * 90}>
              <div className="group flex items-start gap-5 border-b border-line py-6 transition-transform duration-300 hover:translate-x-1.5">
                <span className="font-display text-sm font-black text-accent-dark">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-lg border border-line bg-primary-soft/70 text-primary transition-colors duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
                  <Icon name={b.icon} className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-extrabold text-inktext">{b.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{b.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={150} className="mt-12 text-center">
          <BtnLink to="/hazte-socio" variant="primary" arrow className="!px-8">
            Quiero ser socio
          </BtnLink>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Proceso de afiliación ---------- */
function ProcessSection() {
  return (
    <section className="py-20 md:py-28" aria-labelledby="proceso-titulo">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            kicker="Afiliación"
            title={<span id="proceso-titulo">Hacerte socio toma cuatro pasos</span>}
            desc="Un proceso claro y acompañado, de principio a fin."
          />
          <Reveal delay={150}>
            <BtnLink to="/hazte-socio" variant="outline" arrow>
              Ver requisitos
            </BtnLink>
          </Reveal>
        </div>
        <div className="relative mt-14">
          <span className="absolute left-0 right-0 top-4 hidden h-px bg-line xl:block" aria-hidden="true" />
          <div className="grid gap-6 pt-4 md:grid-cols-2 xl:grid-cols-4">
            {membershipSteps.map((s, i) => (
              <Reveal key={s.title} delay={i * 110}>
                <StepCard step={i + 1} index={i} title={s.title} text={s.text} />
              </Reveal>
            ))}
          </div>
        </div>
        <Reveal delay={200} className="mt-10">
          <PendingInfo>
            Los requisitos específicos de afiliación y la documentación solicitada se publicarán en
            este sitio. Mientras tanto, llámanos al{" "}
            <a href={contactInfo.phoneHref} className="font-extrabold text-primary-dark underline underline-offset-2">
              {contactInfo.phoneDisplay}
            </a>{" "}
            o visítanos en oficina y te orientaremos con gusto.
          </PendingInfo>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Educación financiera (avance) ---------- */
function EducationPreview() {
  return (
    <section className="border-t border-line bg-surface py-20 md:py-28" aria-labelledby="educacion-titulo">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHead
            kicker="Educación financiera"
            title={<span id="educacion-titulo">Aprende a cuidar tu dinero</span>}
            desc="Contenido educativo general, escrito con lenguaje claro, para que tomes mejores decisiones financieras."
          />
          <Reveal delay={150}>
            <Link to="/educacion-financiera" className="link-line inline-flex items-center gap-2 font-display text-sm font-extrabold text-primary">
              Ver todos los artículos
              <Icon name="arrow" className="h-4 w-4" strokeWidth={2.2} />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {articles.slice(0, 3).map((a, i) => (
            <Reveal key={a.slug} delay={i * 100}>
              <ArticleCard article={a} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Ubicación ---------- */
function LocationSection() {
  const today = todayHours();
  return (
    <section className="py-20 md:py-28" aria-labelledby="ubicacion-titulo">
      <div className="wrap grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
        <div className="flex flex-col">
          <SectionHead
            kicker="Encuéntranos"
            title={<span id="ubicacion-titulo">Tres ubicaciones, una misma cercanía</span>}
            desc="Visítanos en nuestra Sede Principal en Gurabo o en nuestras sucursales de Pedro García y Maimón."
          />
          <Reveal delay={150} className="mt-9 flex-1">
            <div className="card h-full rounded-xl p-7">
              <p className="mb-4 inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-[10px] font-black uppercase tracking-[0.14em] text-primary-deep">
                <Icon name="pin" className="h-3 w-3" strokeWidth={2.4} />
                Sede Principal · Gurabo
              </p>
              <address className="not-italic">
                <p className="flex items-start gap-3 text-sm font-semibold leading-relaxed text-inktext">
                  <Icon name="pin" className="mt-0.5 h-5 w-5 flex-none text-primary" />
                  <span>
                    {contactInfo.addressLines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </span>
                </p>
              </address>
              <div className="mt-6 border-t border-line pt-6">
                <p className="flex items-center gap-3 text-sm font-semibold text-inktext">
                  <Icon name="phone" className="h-5 w-5 flex-none text-primary" />
                  {contactInfo.phoneDisplay}
                </p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <a href={contactInfo.phoneHref} className="btn btn-primary btn-sm">
                    <Icon name="phone" className="h-4 w-4" strokeWidth={2} />
                    Llamar
                  </a>
                  <a
                    href={contactInfo.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                  >
                    <Icon name="directions" className="h-4 w-4" strokeWidth={2} />
                    Obtener direcciones
                  </a>
                </div>
                <Link
                  to="/sucursales"
                  className="link-line mt-5 inline-flex items-center gap-1.5 text-sm font-extrabold text-primary"
                >
                  Conoce nuestras 3 sucursales
                  <Icon name="arrow" className="h-4 w-4" strokeWidth={2.2} />
                </Link>
              </div>
              <div className="mt-6 border-t border-line pt-6">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.16em] text-muted">Horarios de atención</p>
                <ul className="mt-3 space-y-1.5">
                  {[...hours].sort((a, b) => ((a.day + 6) % 7) - ((b.day + 6) % 7)).map((h) => (
                    <li
                      key={h.day}
                      className={cx(
                        "flex justify-between gap-4 text-sm",
                        h.name === today.name ? "rounded-md bg-primary-soft/70 px-2 py-1 font-extrabold text-primary-dark" : "px-2 py-1 font-semibold text-muted"
                      )}
                    >
                      <span>{h.name}</span>
                      <span>{h.startMin === null ? "Cerrado" : `${h.open} – ${h.close}`}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal delay={200} className="min-h-[420px]">
          <MapEmbed className="h-full min-h-[420px]" />
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Página ---------- */
export function Home() {
  usePageMeta(
    "Cooperativa San Francisco Javier | Santiago, República Dominicana",
    "Cooperativa San Francisco Javier, INC. en Santiago de los Caballeros. Conoce nuestros servicios, opciones de ahorro, financiamiento y atención a socios."
  );
  return (
    <>
      <Hero />
      <InfoStrip />
      <Marquee />
      <QuickAccess />
      <SucursalesPreview />
      <SavingsPreview />
      <LoansBand />
      <CalculatorSection />
      <BenefitsSection />
      <ProcessSection />
      <EducationPreview />
      <LocationSection />
      <CTABand />
    </>
  );
}
