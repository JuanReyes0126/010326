import { Icon } from "../../components/Icons";
import { fmtDate, mockDocuments } from "../data/mock";
import { PageTitle, useToast } from "../components/ui";
import { usePageMeta } from "../../lib/utils";

/* ============================================================
   DOCUMENTOS — DEMO
   En producción: almacenamiento privado + URLs firmadas, con
   verificación de propiedad en el servidor antes de entregar.
   ============================================================ */

const docIcons = { CONTRATO: "doc", ESTADO_CUENTA: "calculator", CERTIFICACION: "shield", OTRO: "doc" } as const;
const docLabels = { CONTRATO: "Contrato", ESTADO_CUENTA: "Estado de cuenta", CERTIFICACION: "Certificación", OTRO: "Documento" } as const;

export function PortalDocuments() {
  usePageMeta("Documentos | Portal del Socio — Cooperativa San Francisco Javier (DEMO)");
  const toast = useToast();

  return (
    <div className="space-y-7">
      <PageTitle
        kicker="Documentos"
        title="Tus documentos"
        desc="Contratos, estados de cuenta y certificaciones relacionados con tus productos. Documentos privados, solo para ti."
      />

      <ul className="divide-y divide-line/70 overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--shadow-card)]">
        {mockDocuments.map((doc) => (
          <li key={doc.id} className="flex flex-wrap items-center gap-4 px-5 py-4">
            <span className="flex h-11 w-11 flex-none items-center justify-center rounded-lg bg-primary-soft text-primary">
              <Icon name={docIcons[doc.docType]} className="h-5.5 w-5.5" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[14px] font-bold text-inktext">{doc.title}</p>
              <p className="mt-0.5 text-[12px] font-semibold text-muted">
                {docLabels[doc.docType]} · Emitido {fmtDate(doc.issuedAt)} · {doc.sizeKb} KB
              </p>
            </div>
            <button
              type="button"
              onClick={() => toast("Descarga simulada (demo). En producción se entregaría un PDF firmado.", "info")}
              className="btn btn-outline btn-sm"
            >
              <Icon name="arrowUpRight" className="h-4 w-4" strokeWidth={2.2} />
              Descargar
            </button>
          </li>
        ))}
      </ul>

      <p className="flex items-start gap-2.5 rounded-lg border border-line bg-surface px-4 py-3.5 text-[12.5px] leading-relaxed text-muted">
        <Icon name="lock" className="mt-0.5 h-4 w-4 flex-none text-primary" strokeWidth={2} />
        Por seguridad, los documentos nunca se exponen con enlaces públicos permanentes. Cada descarga se
        autoriza contra tu sesión y queda registrada.
      </p>
    </div>
  );
}
