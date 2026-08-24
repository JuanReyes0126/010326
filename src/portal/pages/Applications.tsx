import { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../../components/Icons";
import { loanProducts } from "../../data/siteConfig";
import { applicationConfig, fmtDate, mockApplications } from "../data/mock";
import { usePortalAuth } from "../lib/auth";
import { PageTitle, StatusChip, useToast } from "../components/ui";
import { amortize, cx, formatDOP, usePageMeta } from "../../lib/utils";
import type { LoanApplication } from "../types";

/* ============================================================
   SOLICITUDES DE PRÉSTAMO — DEMO
   El portal solo PRESENTA la solicitud; la decisión crediticia
   la toma el sistema/backend autorizado. No hay aprobaciones
   automáticas ni ficticias.
   ============================================================ */

const STATUS_FLOW: LoanApplication["status"][] = ["RECIBIDA", "EN_REVISION", "DOCS_REQUERIDOS", "APROBADA", "RECHAZADA"];

export function PortalApplications() {
  usePageMeta("Solicitudes | Portal del Socio — Cooperativa San Francisco Javier (DEMO)");
  const [extra, setExtra] = useState<LoanApplication[]>([]);
  const all = [...extra, ...mockApplications];

  return (
    <div className="space-y-7">
      <PageTitle
        kicker="Solicitudes"
        title="Tus solicitudes de préstamo"
        desc="Da seguimiento al estado de cada solicitud. La cooperativa te notificará cada avance."
        actions={
          <Link to="/portal/solicitudes/nueva" className="btn btn-primary btn-sm">
            <Icon name="arrowUpRight" className="h-4 w-4" strokeWidth={2.2} />
            Nueva solicitud
          </Link>
        }
      />

      {all.length === 0 ? (
        <p className="text-sm text-muted">No tienes solicitudes.</p>
      ) : (
        <ul className="space-y-4">
          {all.map((app) => (
            <li key={app.id} className="card rounded-xl p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="font-mono text-[11.5px] font-bold text-muted">{app.id}</p>
                  <h3 className="mt-0.5 font-display text-lg font-extrabold text-inktext">{app.productType}</h3>
                </div>
                <StatusChip status={app.status} />
              </div>
              <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
                <div><p className="text-[10.5px] font-extrabold uppercase text-muted">Monto</p><p className="mt-0.5 text-[13.5px] font-extrabold tabular-nums text-inktext">{formatDOP(app.amount)}</p></div>
                <div><p className="text-[10.5px] font-extrabold uppercase text-muted">Plazo</p><p className="mt-0.5 text-[13.5px] font-extrabold text-inktext">{app.termMonths} meses</p></div>
                <div><p className="text-[10.5px] font-extrabold uppercase text-muted">Solicitado</p><p className="mt-0.5 text-[13.5px] font-extrabold text-inktext">{fmtDate(app.requestedAt)}</p></div>
                <div><p className="text-[10.5px] font-extrabold uppercase text-muted">Propósito</p><p className="mt-0.5 truncate text-[13.5px] font-extrabold text-inktext">{app.purpose}</p></div>
              </div>
              {/* Línea de tiempo */}
              <div className="mt-5 border-t border-line pt-4">
                <ol className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {app.history.map((h, i) => (
                    <li key={h.status} className="flex items-center gap-2 text-[12px] font-bold">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary text-white">
                        <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span className="text-inktext">{STATUS_FLOW.indexOf(h.status) >= 0 ? labelOf(h.status) : h.status}</span>
                      <span className="font-semibold text-muted">{fmtDate(h.at)}</span>
                      {i < app.history.length - 1 && <Icon name="arrow" className="h-3.5 w-3.5 text-muted" strokeWidth={2.4} />}
                    </li>
                  ))}
                </ol>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function labelOf(s: LoanApplication["status"]): string {
  const map: Record<LoanApplication["status"], string> = {
    RECIBIDA: "Recibida",
    EN_REVISION: "En revisión",
    DOCS_REQUERIDOS: "Docs. requeridos",
    APROBADA: "Aprobada",
    RECHAZADA: "Rechazada",
  };
  return map[s];
}

/* ================= ASISTENTE DE NUEVA SOLICITUD ================= */

export function NewApplication() {
  usePageMeta("Solicitar préstamo | Portal del Socio — Cooperativa San Francisco Javier (DEMO)");
  const { addAudit } = usePortalAuth();
  const toast = useToast();
  const fileRef = useRef<HTMLInputElement>(null);

  const [step, setStep] = useState(1);
  const [product, setProduct] = useState("");
  const [amount, setAmount] = useState(100000);
  const [term, setTerm] = useState(36);
  const [income, setIncome] = useState("");
  const [expenses, setExpenses] = useState("");
  const [purpose, setPurpose] = useState("");
  const [files, setFiles] = useState<{ name: string; sizeKb: number }[]>([]);
  const [fileError, setFileError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const products = useMemo(() => loanProducts, []);
  const selectedProduct = products.find((p) => p.name === product);
  const simulation = useMemo(() => amortize(amount, applicationConfig.referenceRatePct, term), [amount, term]);

  const next = () => setStep((s) => Math.min(7, s + 1));
  const back = () => setStep((s) => Math.max(1, s - 1));

  const canContinue = () => {
    if (step === 1) return product !== "";
    if (step === 2) return amount >= applicationConfig.minAmount && amount <= applicationConfig.maxAmount;
    if (step === 4) return income !== "" && expenses !== "" && purpose.trim().length >= 10;
    return true;
  };

  const onFiles = (list: FileList | null) => {
    setFileError(null);
    if (!list) return;
    const ok: { name: string; sizeKb: number }[] = [];
    for (const f of Array.from(list)) {
      const ext = "." + (f.name.split(".").pop() ?? "").toLowerCase();
      if (!applicationConfig.allowedFileTypes.includes(ext)) {
        setFileError(`"${f.name}" no es un formato permitido (${applicationConfig.allowedFileTypes.join(", ")}).`);
        continue;
      }
      if (f.size > applicationConfig.maxFileSizeMb * 1024 * 1024) {
        setFileError(`"${f.name}" supera el límite de ${applicationConfig.maxFileSizeMb} MB.`);
        continue;
      }
      ok.push({ name: f.name, sizeKb: Math.max(1, Math.round(f.size / 1024)) });
    }
    setFiles((prev) => [...prev, ...ok]);
  };

  const submit = () => {
    if (submitting) return;
    setSubmitting(true);
    // Simula el procesamiento del backend (validación, adjuntos, registro)
    window.setTimeout(() => {
      const id = `SOL-${new Date().getFullYear()}-${String(Math.floor(10000 + Math.random() * 89999))}`;
      addAudit("Creación de solicitud", `${id} — ${product}`);
      setSubmitting(false);
      setSubmitted(id);
      toast("Solicitud enviada correctamente (demo)");
    }, 1700);
  };

  const steps = ["Tipo", "Monto", "Plazo", "Información", "Documentos", "Revisión", "Confirmación"];

  if (submitting) {
    return (
      <div className="anim-in mx-auto max-w-xl space-y-6 text-center" style={{ animationDuration: "0.4s" }}>
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-soft text-primary">
          <span className="h-8 w-8 animate-spin rounded-full border-[3px] border-primary/25 border-t-primary" aria-hidden="true" />
        </span>
        <div>
          <h1 className="font-display text-2xl font-extrabold text-inktext">Enviando tu solicitud</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Estamos registrando tu solicitud y generando tu número de seguimiento. Toma solo un momento.
          </p>
        </div>
        <div className="space-y-3 rounded-xl border border-line bg-surface p-5 text-left shadow-[var(--shadow-card)]">
          {["Validando los datos de la solicitud", "Adjuntando tu documentación", "Registrando la solicitud en el sistema"].map((t, i) => (
            <p key={t} className="flex items-center gap-3 text-[13px] font-semibold text-muted" style={{ animation: `fade-in-up 0.5s ${0.25 + i * 0.45}s both` }}>
              <span className="flex h-5 w-5 flex-none items-center justify-center rounded-full bg-primary-soft text-primary">
                <Icon name="check" className="h-3 w-3" strokeWidth={3} />
              </span>
              {t}
            </p>
          ))}
        </div>
        <p className="text-[12px] font-semibold text-muted" role="status">
          No cierres esta ventana…
        </p>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl space-y-6 text-center">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/12 text-success">
          <Icon name="check" className="h-8 w-8" strokeWidth={2.4} />
        </span>
        <div>
          <h1 className="font-display text-2xl font-extrabold text-inktext">¡Solicitud recibida!</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Tu número de solicitud es <strong className="font-mono font-extrabold text-primary-dark">{submitted}</strong>.
            Puedes consultar su estado cuando quieras en la sección Solicitudes.
          </p>
        </div>
        <div className="rounded-xl border border-warning/40 bg-warning/8 p-4 text-left">
          <p className="text-[12.5px] leading-relaxed text-inktext/80">
            <strong className="font-extrabold">Importante:</strong> esta confirmación es solo de recepción. La evaluación
            y decisión corresponde exclusivamente a la cooperativa; no representa una aprobación de crédito.
          </p>
        </div>
        <div className="flex justify-center gap-3">
          <Link to="/portal/solicitudes" className="btn btn-primary">Ver mis solicitudes</Link>
          <Link to="/portal/inicio" className="btn btn-outline">Volver al inicio</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-7">
      <PageTitle kicker="Solicitar préstamo" title="Nueva solicitud de préstamo" desc="Completa los pasos. Puedes volver atrás en cualquier momento." />

      {/* Indicador de pasos */}
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-2" aria-label="Progreso de la solicitud">
        {steps.map((s, i) => {
          const n = i + 1;
          const done = step > n;
          const active = step === n;
          return (
            <li key={s} className="flex items-center gap-2">
              <span
                className={cx(
                  "flex h-7 w-7 items-center justify-center rounded-full font-display text-[12px] font-black transition-colors",
                  done ? "bg-primary text-white" : active ? "bg-accent text-primary-deep" : "bg-line/70 text-muted"
                )}
                aria-current={active ? "step" : undefined}
              >
                {done ? <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} /> : n}
              </span>
              <span className={cx("hidden text-[12px] font-extrabold sm:block", active ? "text-inktext" : "text-muted")}>{s}</span>
              {n < steps.length && <span className="h-px w-4 bg-line" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>

      <div className="card rounded-xl p-6 md:p-8">
        {/* Paso 1: tipo */}
        {step === 1 && (
          <fieldset>
            <legend className="font-display text-lg font-extrabold text-inktext">¿Qué tipo de préstamo necesitas?</legend>
            <p className="mt-1 text-[13px] text-muted">Solo mostramos los productos configurados oficialmente por la cooperativa.</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {products.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setProduct(p.name)}
                  aria-pressed={product === p.name}
                  className={cx(
                    "flex items-center gap-3 rounded-xl border p-4 text-left transition-all",
                    product === p.name ? "border-primary bg-primary-soft/70 shadow-[var(--shadow-card)]" : "border-line bg-surface hover:border-primary/40"
                  )}
                >
                  <span className={cx("flex h-10 w-10 flex-none items-center justify-center rounded-lg", product === p.name ? "bg-primary text-white" : "bg-primary-soft text-primary")}>
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13.5px] font-extrabold text-inktext">{p.name}</span>
                    <span className="block truncate text-[11.5px] font-semibold text-muted">{p.summary}</span>
                  </span>
                </button>
              ))}
            </div>
          </fieldset>
        )}

        {/* Paso 2: monto */}
        {step === 2 && (
          <div>
            <h2 className="font-display text-lg font-extrabold text-inktext">Monto solicitado</h2>
            <p className="mt-1 text-[13px] text-muted">Entre {formatDOP(applicationConfig.minAmount)} y {formatDOP(applicationConfig.maxAmount)}.</p>
            <p className="mt-6 font-display text-4xl font-black tabular-nums text-primary-dark">{formatDOP(amount)}</p>
            <input
              type="range"
              min={applicationConfig.minAmount}
              max={applicationConfig.maxAmount}
              step={5000}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="mt-5"
              style={{ ["--fill" as string]: `${((amount - applicationConfig.minAmount) / (applicationConfig.maxAmount - applicationConfig.minAmount)) * 100}%` }}
              aria-label="Monto solicitado"
            />
            <div className="mt-5">
              <label htmlFor="app-amount" className="field-label">O escribe el monto</label>
              <input id="app-amount" type="number" className="field-input" value={amount} min={applicationConfig.minAmount} max={applicationConfig.maxAmount} onChange={(e) => setAmount(Number(e.target.value))} />
            </div>
            <div className="mt-5 rounded-lg border border-line bg-background/60 p-4">
              <p className="text-[11px] font-black uppercase tracking-wide text-muted">Simulación informativa (tasa demo {applicationConfig.referenceRatePct}%)</p>
              <p className="mt-1.5 text-[14px] font-extrabold text-inktext">Cuota estimada: <span className="text-primary-dark tabular-nums">{formatDOP(simulation.monthly)}</span> / mes</p>
              <p className="mt-1 text-[11.5px] font-semibold text-muted">Esta simulación es únicamente informativa y no constituye una aprobación de crédito.</p>
            </div>
          </div>
        )}

        {/* Paso 3: plazo */}
        {step === 3 && (
          <div>
            <h2 className="font-display text-lg font-extrabold text-inktext">Plazo</h2>
            <p className="mt-1 text-[13px] text-muted">Elige en cuántos meses deseas pagar. Solo se muestran plazos disponibles.</p>
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
              {applicationConfig.termOptions.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTerm(t)}
                  aria-pressed={term === t}
                  className={cx(
                    "rounded-xl border py-4 text-center transition-all",
                    term === t ? "border-primary bg-primary text-white shadow-[var(--shadow-card)]" : "border-line bg-surface hover:border-primary/40"
                  )}
                >
                  <span className="block font-display text-xl font-black">{t}</span>
                  <span className={cx("block text-[11px] font-bold", term === t ? "text-white/70" : "text-muted")}>meses</span>
                </button>
              ))}
            </div>
            <p className="mt-5 text-[13px] font-semibold text-muted">
              Cuota estimada a {term} meses: <strong className="text-primary-dark tabular-nums">{formatDOP(simulation.monthly)}</strong> (demo)
            </p>
          </div>
        )}

        {/* Paso 4: información económica */}
        {step === 4 && (
          <div className="space-y-5">
            <div>
              <h2 className="font-display text-lg font-extrabold text-inktext">Información económica</h2>
              <p className="mt-1 text-[13px] text-muted">Solo pedimos lo necesario para evaluar tu solicitud.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="app-income" className="field-label">Ingreso mensual (RD$)</label>
                <input id="app-income" type="number" className="field-input" value={income} onChange={(e) => setIncome(e.target.value)} placeholder="Ej.: 45000" />
              </div>
              <div>
                <label htmlFor="app-expenses" className="field-label">Gastos mensuales (RD$)</label>
                <input id="app-expenses" type="number" className="field-input" value={expenses} onChange={(e) => setExpenses(e.target.value)} placeholder="Ej.: 25000" />
              </div>
            </div>
            <div>
              <label htmlFor="app-purpose" className="field-label">¿Para qué usarás el préstamo?</label>
              <textarea id="app-purpose" rows={3} className="field-input resize-y" value={purpose} onChange={(e) => setPurpose(e.target.value)} placeholder="Describe brevemente el propósito…" />
            </div>
          </div>
        )}

        {/* Paso 5: documentos */}
        {step === 5 && (
          <div>
            <h2 className="font-display text-lg font-extrabold text-inktext">Documentación</h2>
            <p className="mt-1 text-[13px] text-muted">Adjunta los documentos que respalden tu solicitud. Formatos: {applicationConfig.allowedFileTypes.join(", ")} · máx. {applicationConfig.maxFileSizeMb} MB.</p>
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              className="mt-5 flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed border-line bg-background/50 px-4 py-9 transition-colors hover:border-primary/50 hover:bg-primary-soft/30"
            >
              <Icon name="arrowUpRight" className="h-7 w-7 -rotate-45 text-primary" strokeWidth={2} />
              <span className="text-[13.5px] font-extrabold text-inktext">Seleccionar archivos</span>
              <span className="text-[11.5px] font-semibold text-muted">o haz clic para explorar</span>
            </button>
            <input ref={fileRef} type="file" multiple accept={applicationConfig.allowedFileTypes.join(",")} className="sr-only" onChange={(e) => onFiles(e.target.files)} aria-label="Adjuntar documentos" />
            {fileError && <p role="alert" className="mt-3 rounded-lg border border-danger/30 bg-danger/8 px-3.5 py-2.5 text-[12.5px] font-bold text-danger">{fileError}</p>}
            {files.length > 0 && (
              <ul className="mt-4 space-y-2">
                {files.map((f, i) => (
                  <li key={`${f.name}-${i}`} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-surface px-3.5 py-2.5">
                    <span className="flex min-w-0 items-center gap-2.5">
                      <Icon name="doc" className="h-4.5 w-4.5 flex-none text-primary" />
                      <span className="truncate text-[13px] font-bold text-inktext">{f.name}</span>
                    </span>
                    <span className="flex flex-none items-center gap-2.5">
                      <span className="text-[11.5px] font-semibold text-muted">{f.sizeKb} KB</span>
                      <button type="button" onClick={() => setFiles((prev) => prev.filter((_, j) => j !== i))} className="text-danger transition-colors hover:text-[#9a2f27]" aria-label={`Quitar ${f.name}`}>
                        <Icon name="close" className="h-4 w-4" strokeWidth={2.4} />
                      </button>
                    </span>
                  </li>
                ))}
              </ul>
            )}
            <p className="mt-4 text-[11.5px] leading-relaxed text-muted">
              Los archivos se validan también en el servidor y se almacenan de forma privada (demo: solo se registra el nombre).
            </p>
          </div>
        )}

        {/* Paso 6: revisión */}
        {step === 6 && (
          <div>
            <h2 className="font-display text-lg font-extrabold text-inktext">Revisa tu solicitud</h2>
            <p className="mt-1 text-[13px] text-muted">Verifica que todo esté correcto antes de enviar.</p>
            <dl className="mt-5 divide-y divide-line/70 rounded-xl border border-line">
              {[
                ["Producto", product],
                ["Monto solicitado", formatDOP(amount)],
                ["Plazo", `${term} meses`],
                ["Cuota estimada (demo)", `${formatDOP(simulation.monthly)} / mes`],
                ["Ingreso mensual", income ? formatDOP(Number(income)) : "—"],
                ["Gastos mensuales", expenses ? formatDOP(Number(expenses)) : "—"],
                ["Documentos adjuntos", `${files.length} archivo(s)`],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 px-4 py-3">
                  <dt className="text-[12.5px] font-extrabold text-muted">{k}</dt>
                  <dd className="text-right text-[13.5px] font-extrabold text-inktext">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 rounded-lg border border-warning/40 bg-warning/8 px-4 py-3 text-[12px] leading-relaxed text-inktext/80">
              Al enviar, tu solicitud pasa a la cooperativa para su evaluación. No hay aprobaciones automáticas.
            </p>
          </div>
        )}

        {/* Navegación */}
        <div className="mt-7 flex items-center justify-between gap-3 border-t border-line pt-5">
          <button type="button" onClick={back} disabled={step === 1} className="btn btn-outline disabled:pointer-events-none disabled:opacity-40">
            Atrás
          </button>
          {step < 6 ? (
            <button type="button" onClick={next} disabled={!canContinue()} className="btn btn-primary disabled:pointer-events-none disabled:opacity-40">
              Continuar
              <Icon name="arrow" className="h-4 w-4" strokeWidth={2.2} />
            </button>
          ) : (
            <button type="button" onClick={submit} disabled={submitting} className={cx("btn btn-gold", submitting && "pointer-events-none opacity-70")}>
              {submitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-primary-deep/30 border-t-primary-deep" aria-hidden="true" />
                  Enviando…
                </>
              ) : (
                <>
                  <Icon name="check" className="h-4.5 w-4.5" strokeWidth={2.4} />
                  Enviar solicitud
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
