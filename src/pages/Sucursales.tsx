import { Link } from "react-router-dom";
import { Reveal } from "../components/Reveal";
import { CTABand, PageHero, PendingInfo, SectionHead, StatusPill } from "../components/shared";
import { Icon } from "../components/Icons";
import { LocationCard } from "../components/cards";
import { MapEmbed } from "../components/MapEmbed";
import { contactInfo, locations, site } from "../data/siteConfig";
import { usePageMeta } from "../lib/utils";

const sede = locations.find((l) => l.id === "gurabo") ?? locations[0];
const sucursales = locations.filter((l) => l.id !== "gurabo");

export function Sucursales() {
  usePageMeta(
    "Sucursales | Cooperativa San Francisco Javier — Santiago, R.D.",
    "Encuéntranos: Sede Principal en Los Cerros de Gurabo y sucursales en Pedro García y Maimón. Cooperativa San Francisco Javier, INC., Santiago de los Caballeros."
  );

  return (
    <>
      <PageHero
        kicker="Encuéntranos"
        title={
          <>
            Nuestras <span className="italic text-accent">sucursales</span>
          </>
        }
        desc="Estamos cada vez más cerca de ti. Visítanos en nuestra Sede Principal en Gurabo o en nuestras sucursales de Pedro García y Maimón."
      >
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <StatusPill light />
          <a
            href={contactInfo.phoneHref}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-bold text-white transition-colors hover:border-accent hover:text-accent"
          >
            <Icon name="phone" className="h-4 w-4" strokeWidth={2} />
            {contactInfo.phoneDisplay}
          </a>
        </div>
      </PageHero>

      {/* Tarjetas de ubicación */}
      <section className="py-16 md:py-24" aria-label="Nuestras ubicaciones">
        <div className="wrap">
          <SectionHead
            kicker="Tres puntos de atención"
            title="Una misma cooperativa, más cerca de ti"
            desc="Cada ubicación cuenta con el mismo compromiso de servicio y cercanía que nos caracteriza."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {/* Sede Principal (destacada) */}
            <Reveal>
              <LocationCard location={sede} />
            </Reveal>
            {/* Sucursales */}
            {sucursales.map((loc, i) => (
              <Reveal key={loc.id} delay={120 + i * 120}>
                <LocationCard location={loc} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={200} className="mt-8">
            <PendingInfo>
              Los teléfonos y las direcciones exactas de las sucursales de{" "}
              <strong className="font-bold">Pedro García</strong> y <strong className="font-bold">Maimón</strong>{" "}
              se publicarán en cuanto sean confirmados oficialmente. Mientras tanto, puedes comunicarte
              con nuestra Sede Principal al {contactInfo.phoneDisplay}.
            </PendingInfo>
          </Reveal>
        </div>
      </section>

      {/* Mapa de la Sede Principal (coordenadas verificadas) */}
      <section className="border-y border-line bg-surface py-16 md:py-24" aria-label="Mapa de la Sede Principal">
        <div className="wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <SectionHead
              kicker="Sede Principal · Gurabo"
              title="¿Cómo llegar a nuestra sede?"
              desc="Estamos en la Carretera Luperón esquina Calle Olivo, frente a Trébol II, en Los Cerros de Gurabo, Santiago de los Caballeros."
            />
            <Reveal delay={140} className="mt-7 space-y-4">
              <p className="flex items-center gap-3 text-sm font-semibold text-inktext">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-primary-soft/70 text-primary">
                  <Icon name="clock" className="h-5 w-5" />
                </span>
                Lunes a viernes · 8:00 AM – 5:00 PM
              </p>
              <p className="flex items-center gap-3 text-sm font-semibold text-inktext">
                <span className="flex h-9 w-9 flex-none items-center justify-center rounded-lg bg-primary-soft/70 text-primary">
                  <Icon name="clock" className="h-5 w-5" />
                </span>
                Sábado · 8:00 AM – 12:00 PM
              </p>
            </Reveal>
            <Reveal delay={200} className="mt-7 flex flex-wrap gap-3.5">
              <a href={sede.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <Icon name="directions" className="h-4.5 w-4.5" strokeWidth={2} />
                Obtener direcciones
              </a>
              <Link to="/contacto" className="btn btn-outline">
                Contáctanos
              </Link>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <MapEmbed className="h-[340px] md:h-[440px]" />
          </Reveal>
        </div>
      </section>

      <CTABand
        title="Te esperamos en cualquiera de nuestras tres ubicaciones."
        text={`${site.name}: una cooperativa cercana, donde quiera que estés.`}
      />
    </>
  );
}
