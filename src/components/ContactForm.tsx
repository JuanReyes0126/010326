import { useRef, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { cx } from "../lib/utils";
import { Icon } from "./Icons";

interface FormState {
  nombre: string;
  telefono: string;
  correo: string;
  asunto: string;
  mensaje: string;
  privacidad: boolean;
  /** Honeypot anti-spam: debe permanecer vacío */
  empresa: string;
}

const initial: FormState = {
  nombre: "",
  telefono: "",
  correo: "",
  asunto: "",
  mensaje: "",
  privacidad: false,
  empresa: "",
};

const subjects = [
  "Información general",
  "Ahorros",
  "Préstamos",
  "Hazte socio",
  "Educación financiera",
  "Otro tema",
];

/**
 * Formulario de contacto con validación del lado del cliente.
 * SEGURIDAD: el envío definitivo debe hacerse a un endpoint propio
 * (VITE_CONTACT_ENDPOINT) con validación del lado del servidor,
 * rate limiting y sanitización. El honeypot `empresa` filtra bots.
 */
export function ContactForm() {
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [cooldownNote, setCooldownNote] = useState(false);
  const lastSubmit = useRef(0);

  const set = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((f) => ({ ...f, [key]: value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (): boolean => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (form.nombre.trim().length < 3) e.nombre = "Escribe tu nombre completo.";
    if (form.telefono.replace(/\D/g, "").length < 10) e.telefono = "Ingresa un teléfono válido de al menos 10 dígitos.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo)) e.correo = "Ingresa un correo electrónico válido.";
    if (!form.asunto) e.asunto = "Selecciona un asunto.";
    if (form.mensaje.trim().length < 10) e.mensaje = "Cuéntanos brevemente tu consulta (mínimo 10 caracteres).";
    if (!form.privacidad) e.privacidad = "Debes aceptar la política de privacidad para continuar.";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: FormEvent) => {
    ev.preventDefault();
    if (form.empresa) return; // honeypot: bots quedan descartados en silencio
    if (!validate()) return;

    // Rate limiting básico del lado del cliente
    const now = Date.now();
    if (now - lastSubmit.current < 30_000) {
      setCooldownNote(true);
      return;
    }
    lastSubmit.current = now;
    setCooldownNote(false);
    setStatus("sending");

    try {
      const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;
      if (endpoint) {
        await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nombre: form.nombre,
            telefono: form.telefono,
            correo: form.correo,
            asunto: form.asunto,
            mensaje: form.mensaje,
          }),
        });
      } else {
        // Sin backend configurado: simulamos el envío.
        await new Promise((r) => setTimeout(r, 900));
      }
      setStatus("success");
      setForm(initial);
    } catch {
      setStatus("idle");
      setErrors({ mensaje: "No pudimos enviar tu mensaje. Inténtalo nuevamente o llámanos." });
    }
  };

  if (status === "success") {
    return (
      <div className="card flex flex-col items-center rounded-xl px-8 py-14 text-center" role="status">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10 text-success">
          <Icon name="check" className="h-8 w-8" strokeWidth={2.2} />
        </span>
        <h3 className="mt-6 font-display text-2xl font-extrabold text-inktext">Mensaje recibido</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
          Gracias por escribirnos. Nuestro equipo te responderá dentro de nuestro horario de
          atención: lunes a viernes de 8:00 AM a 5:00 PM y sábados de 8:00 AM a 12:00 PM.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="btn btn-outline mt-7">
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="card rounded-xl p-6 md:p-8" aria-label="Formulario de contacto">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="cf-nombre" className="field-label">
            Nombre completo <span className="text-danger">*</span>
          </label>
          <input
            id="cf-nombre"
            type="text"
            autoComplete="name"
            className="field-input"
            value={form.nombre}
            onChange={(e) => set("nombre", e.target.value)}
            aria-invalid={Boolean(errors.nombre)}
            aria-describedby={errors.nombre ? "cf-nombre-err" : undefined}
            placeholder="Ej.: María Altagracia Rodríguez"
          />
          {errors.nombre && (
            <p id="cf-nombre-err" className="field-error" role="alert">
              {errors.nombre}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="cf-telefono" className="field-label">
            Teléfono <span className="text-danger">*</span>
          </label>
          <input
            id="cf-telefono"
            type="tel"
            autoComplete="tel"
            className="field-input"
            value={form.telefono}
            onChange={(e) => set("telefono", e.target.value)}
            aria-invalid={Boolean(errors.telefono)}
            aria-describedby={errors.telefono ? "cf-telefono-err" : undefined}
            placeholder="Ej.: (809) 000-0000"
          />
          {errors.telefono && (
            <p id="cf-telefono-err" className="field-error" role="alert">
              {errors.telefono}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="cf-correo" className="field-label">
            Correo electrónico <span className="text-danger">*</span>
          </label>
          <input
            id="cf-correo"
            type="email"
            autoComplete="email"
            className="field-input"
            value={form.correo}
            onChange={(e) => set("correo", e.target.value)}
            aria-invalid={Boolean(errors.correo)}
            aria-describedby={errors.correo ? "cf-correo-err" : undefined}
            placeholder="tucorreo@ejemplo.com"
          />
          {errors.correo && (
            <p id="cf-correo-err" className="field-error" role="alert">
              {errors.correo}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="cf-asunto" className="field-label">
            Asunto <span className="text-danger">*</span>
          </label>
          <select
            id="cf-asunto"
            className="field-input"
            value={form.asunto}
            onChange={(e) => set("asunto", e.target.value)}
            aria-invalid={Boolean(errors.asunto)}
            aria-describedby={errors.asunto ? "cf-asunto-err" : undefined}
          >
            <option value="">Selecciona una opción</option>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.asunto && (
            <p id="cf-asunto-err" className="field-error" role="alert">
              {errors.asunto}
            </p>
          )}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="cf-mensaje" className="field-label">
            Mensaje <span className="text-danger">*</span>
          </label>
          <textarea
            id="cf-mensaje"
            rows={5}
            className="field-input resize-y"
            value={form.mensaje}
            onChange={(e) => set("mensaje", e.target.value)}
            aria-invalid={Boolean(errors.mensaje)}
            aria-describedby={errors.mensaje ? "cf-mensaje-err" : undefined}
            placeholder="Cuéntanos cómo podemos ayudarte…"
          />
          {errors.mensaje && (
            <p id="cf-mensaje-err" className="field-error" role="alert">
              {errors.mensaje}
            </p>
          )}
        </div>

        {/* Honeypot: oculto para personas, visible para bots */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="cf-empresa">Empresa</label>
          <input
            id="cf-empresa"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.empresa}
            onChange={(e) => set("empresa", e.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted">
            <input
              type="checkbox"
              checked={form.privacidad}
              onChange={(e) => set("privacidad", e.target.checked)}
              className="mt-0.5 h-5 w-5 flex-none accent-[var(--primary)]"
              aria-invalid={Boolean(errors.privacidad)}
              aria-describedby={errors.privacidad ? "cf-priv-err" : undefined}
            />
            <span>
              He leído y acepto la{" "}
              <Link to="/privacidad" className="link-line font-bold text-primary-dark">
                política de privacidad
              </Link>{" "}
              y autorizo el tratamiento de mis datos para responder esta consulta.{" "}
              <span className="text-danger">*</span>
            </span>
          </label>
          {errors.privacidad && (
            <p id="cf-priv-err" className="field-error" role="alert">
              {errors.privacidad}
            </p>
          )}
        </div>
      </div>

      {cooldownNote && (
        <p className="field-error mt-4" role="alert">
          Ya recibimos un mensaje reciente. Espera un momento antes de enviar otro.
        </p>
      )}

      <button
        type="submit"
        className={cx("btn btn-primary mt-7 w-full sm:w-auto", status === "sending" && "pointer-events-none opacity-70")}
        disabled={status === "sending"}
      >
        {status === "sending" ? (
          <>
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
            Enviando…
          </>
        ) : (
          <>
            Enviar mensaje
            <Icon name="arrow" className="btn-arrow h-4.5 w-4.5" strokeWidth={2.2} />
          </>
        )}
      </button>
    </form>
  );
}
