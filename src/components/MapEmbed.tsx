import { Icon } from "./Icons";
import { contactInfo } from "../data/siteConfig";

/** Mapa integrado (OpenStreetMap, sin API key) — 100% responsive. */
export function MapEmbed({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-xl border border-line bg-primary-soft/40 ${className}`}>
      <iframe
        title="Mapa: ubicación de la Cooperativa San Francisco Javier en Santiago de los Caballeros"
        src={contactInfo.mapEmbedUrl}
        className="h-full w-full border-0"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
      <a
        href={contactInfo.directionsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-lg bg-ink px-4 py-2.5 text-[13px] font-bold text-white shadow-lg transition-transform hover:-translate-y-0.5"
      >
        <Icon name="directions" className="h-4 w-4 text-accent" />
        Cómo llegar
      </a>
    </div>
  );
}
