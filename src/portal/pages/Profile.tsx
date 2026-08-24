import { useState, type FormEvent } from "react";
import { Icon } from "../../components/Icons";
import { usePortalAuth } from "../lib/auth";
import { fmtDate, maskMemberNo, mockSessions } from "../data/mock";
import { Modal, PageTitle, useToast } from "../components/ui";
import { cx, usePageMeta } from "../../lib/utils";
import type { SessionInfo } from "../types";

/* ============================================================
   MI PERFIL + SEGURIDAD — DEMO
   Las operaciones sensibles exigen verificación adicional
   (step-up). En producción todo se valida en el servidor.
   ============================================================ */

type Tab = "datos" | "seguridad";

export function PortalProfile() {
  usePageMeta("Mi perfil | Portal del Socio — Cooperativa San Francisco Javier (DEMO)");
  const { member, updateMember, stepUp, addAudit, audit, logout } = usePortalAuth();
  const toast = useToast();

  const [tab, setTab] = useState<Tab>("datos");
  const [stepUpOpen, setStepUpOpen] = useState<null | "datos" | "password" | "mfa">(null);
  const [stepUpPass, setStepUpPass] = useState("");
  const [stepUpError, setStepUpError] = useState<string | null>(null);

  // datos
  const [phone, setPhone] = useState(member?.phone ?? "");
  const [email, setEmail] = useState(member?.email ?? "");
  const [address, setAddress] = useState(member?.address ?? "");
  const [pendingData, setPendingData] = useState(false);

  // contraseña
  const [curPass, setCurPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  // sesiones
  const [sessions, setSessions] = useState<SessionInfo[]>(mockSessions);

  if (!member) return null;

  const requireStepUp = (action: "datos" | "password" | "mfa") => {
    setStepUpPass("");
    setStepUpError(null);
    setStepUpOpen(action);
  };

  const confirmStepUp = (e: FormEvent) => {
    e.preventDefault();
    if (!stepUp(stepUpPass)) {
      setStepUpError("Contraseña incorrecta. Verifica e intenta de nuevo.");
      return;
    }
    const action = stepUpOpen;
    setStepUpOpen(null);
    if (action === "datos") {
      updateMember({ phone, email, address });
      addAudit("Actualización de datos de contacto", "Teléfono/correo/dirección (con verificación adicional)");
      toast("Datos actualizados correctamente");
    } else if (action === "password") {
      addAudit("Cambio de contraseña", "Contraseña actualizada (con verificación adicional)");
      setCurPass(""); setNewPass(""); setConfirmPass("");
      toast("Contraseña actualizada correctamente");
    } else if (action === "mfa") {
      updateMember({ mfaEnabled: !member.mfaEnabled });
      addAudit(member.mfaEnabled ? "MFA desactivado" : "MFA activado", "Verificación en dos pasos (con verificación adicional)");
      toast(member.mfaEnabled ? "Verificación en dos pasos desactivada" : "Verificación en dos pasos activada");
    }
  };

  const onChangePassword = (e: FormEvent) => {
    e.preventDefault();
    if (newPass.length < 10) { toast("La nueva contraseña debe tener al menos 10 caracteres.", "error"); return; }
    if (newPass !== confirmPass) { toast("Las contraseñas no coinciden.", "error"); return; }
    requireStepUp("password");
  };

  const closeSession = (id: string) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    addAudit("Cierre de sesión remota", "Sesión revocada desde Mi perfil");
    toast("Sesión cerrada correctamente");
  };

  return (
    <div className="space-y-7">
      <PageTitle
        kicker="Mi perfil"
        title="Tu información y seguridad"
        desc="Consulta tus datos y administra la seguridad de tu cuenta."
      />

      {/* Encabezado del socio */}
      <div className="noise relative flex flex-wrap items-center gap-5 overflow-hidden rounded-xl bg-ink p-6 text-white">
        <span className="flex h-16 w-16 flex-none items-center justify-center rounded-full bg-accent font-display text-2xl font-black text-primary-deep">
          {member.fullName.charAt(0)}
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="truncate font-display text-xl font-extrabold">{member.fullName}</h2>
          <p className="mt-0.5 text-[13px] font-semibold text-white/60">Socio {maskMemberNo(member.memberNo)} · Miembro desde {fmtDate(member.memberSince)}</p>
        </div>
        <span className={cx("inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-[11.5px] font-extrabold", member.mfaEnabled ? "border-success/50 bg-success/15 text-[#7fd6a0]" : "border-warning/50 bg-warning/15 text-[#e8c07a]")}>
          <Icon name="shield" className="h-4 w-4" strokeWidth={2} />
          {member.mfaEnabled ? "Verificación en 2 pasos activada" : "Activa la verificación en 2 pasos"}
        </span>
      </div>

      {/* Pestañas */}
      <div role="tablist" aria-label="Secciones del perfil" className="flex gap-2">
        {([["datos", "Mis datos"], ["seguridad", "Seguridad"]] as [Tab, string][]).map(([id, label]) => (
          <button key={id} role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={cx("rounded-lg border px-4 py-2.5 font-display text-sm font-extrabold transition-all", tab === id ? "border-primary bg-primary text-white" : "border-line bg-surface text-inktext/70 hover:border-primary/40 hover:text-primary")}>
            {label}
          </button>
        ))}
      </div>

      {tab === "datos" ? (
        <form onSubmit={(e) => { e.preventDefault(); setPendingData(true); requireStepUp("datos"); }} className="card max-w-xl space-y-5 rounded-xl p-6 md:p-8">
          <div>
            <label htmlFor="pf-phone" className="field-label">Teléfono</label>
            <input id="pf-phone" type="tel" className="field-input" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>
          <div>
            <label htmlFor="pf-email" className="field-label">Correo electrónico</label>
            <input id="pf-email" type="email" className="field-input" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label htmlFor="pf-address" className="field-label">Dirección</label>
            <textarea id="pf-address" rows={2} className="field-input resize-y" value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
          <p className="flex items-start gap-2.5 rounded-lg border border-line bg-background/60 px-4 py-3 text-[12px] leading-relaxed text-muted">
            <Icon name="shield" className="mt-0.5 h-4 w-4 flex-none text-primary" strokeWidth={2} />
            Por seguridad, guardar estos cambios requiere verificar tu contraseña nuevamente.
          </p>
          <button type="submit" className="btn btn-primary">Guardar cambios</button>
        </form>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Cambiar contraseña */}
          <form onSubmit={onChangePassword} className="card space-y-4 rounded-xl p-6">
            <h3 className="flex items-center gap-2.5 font-display text-base font-extrabold text-inktext">
              <Icon name="lock" className="h-5 w-5 text-primary" strokeWidth={2} />
              Cambiar contraseña
            </h3>
            <div>
              <label htmlFor="sec-cur" className="field-label">Contraseña actual</label>
              <input id="sec-cur" type="password" autoComplete="current-password" className="field-input" value={curPass} onChange={(e) => setCurPass(e.target.value)} required />
            </div>
            <div>
              <label htmlFor="sec-new" className="field-label">Nueva contraseña</label>
              <input id="sec-new" type="password" autoComplete="new-password" className="field-input" value={newPass} onChange={(e) => setNewPass(e.target.value)} required />
              <p className="mt-1.5 text-[11.5px] font-semibold text-muted">Mínimo 10 caracteres, combinando letras, números y símbolos.</p>
            </div>
            <div>
              <label htmlFor="sec-confirm" className="field-label">Confirmar nueva contraseña</label>
              <input id="sec-confirm" type="password" autoComplete="new-password" className="field-input" value={confirmPass} onChange={(e) => setConfirmPass(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-outline">Actualizar contraseña</button>
          </form>

          <div className="space-y-6">
            {/* MFA */}
            <div className="card rounded-xl p-6">
              <h3 className="flex items-center gap-2.5 font-display text-base font-extrabold text-inktext">
                <Icon name="shield" className="h-5 w-5 text-primary" strokeWidth={2} />
                Verificación en dos pasos (MFA)
              </h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                Añade una capa extra de seguridad con una aplicación autenticadora (TOTP) o una llave de seguridad (passkey).
              </p>
              <div className="mt-4 flex items-center justify-between gap-4">
                <span className={cx("text-[13px] font-extrabold", member.mfaEnabled ? "text-success" : "text-warning")}>
                  {member.mfaEnabled ? "Activada" : "Desactivada"}
                </span>
                <button type="button" onClick={() => requireStepUp("mfa")} className="btn btn-outline btn-sm">
                  {member.mfaEnabled ? "Desactivar" : "Activar"}
                </button>
              </div>
            </div>

            {/* Sesiones */}
            <div className="card rounded-xl p-6">
              <h3 className="flex items-center gap-2.5 font-display text-base font-extrabold text-inktext">
                <Icon name="card" className="h-5 w-5 text-primary" strokeWidth={2} />
                Sesiones activas
              </h3>
              <ul className="mt-4 space-y-3">
                {sessions.map((s) => (
                  <li key={s.id} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-background/60 px-4 py-3">
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 text-[13px] font-extrabold text-inktext">
                        {s.device}
                        {s.current && <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-black uppercase text-primary-dark">Actual</span>}
                      </p>
                      <p className="text-[11.5px] font-semibold text-muted">{s.browser} · {s.location} · {fmtDate(s.lastSeenAt)}</p>
                    </div>
                    {!s.current && (
                      <button type="button" onClick={() => closeSession(s.id)} className="btn btn-outline btn-sm !border-danger/40 !text-danger hover:!bg-danger/8">
                        Cerrar
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Actividad reciente */}
          <div className="card rounded-xl p-6 lg:col-span-2">
            <h3 className="flex items-center gap-2.5 font-display text-base font-extrabold text-inktext">
              <Icon name="pulse" className="h-5 w-5 text-primary" strokeWidth={2} />
              Actividad reciente
            </h3>
            <ul className="mt-4 divide-y divide-line/70">
              {audit.slice(0, 7).map((a) => (
                <li key={a.id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2.5">
                  <div className="min-w-0">
                    <p className="text-[13px] font-extrabold text-inktext">{a.event}</p>
                    <p className="text-[11.5px] font-semibold text-muted">{a.detail}</p>
                  </div>
                  <span className="text-[11.5px] font-semibold tabular-nums text-muted">{fmtDate(a.at)}</span>
                </li>
              ))}
            </ul>
            <button type="button" onClick={() => { addAudit("Cierre de sesión manual", "Desde Mi perfil"); logout("Cierre manual desde perfil"); }} className="btn btn-outline btn-sm mt-5 !border-danger/40 !text-danger hover:!bg-danger/8">
              Cerrar sesión en todos los dispositivos
            </button>
          </div>
        </div>
      )}

      {/* Step-up modal */}
      <Modal open={stepUpOpen !== null} onClose={() => setStepUpOpen(null)} title="Verificación adicional">
        <form onSubmit={confirmStepUp} className="space-y-4">
          <p className="flex items-start gap-2.5 text-[13px] leading-relaxed text-muted">
            <Icon name="shield" className="mt-0.5 h-4.5 w-4.5 flex-none text-primary" strokeWidth={2} />
            Esta operación es sensible. Para continuar, confirma tu contraseña.
          </p>
          <div>
            <label htmlFor="stepup-pass" className="field-label">Contraseña</label>
            <input id="stepup-pass" type="password" autoComplete="current-password" className="field-input" value={stepUpPass} onChange={(e) => setStepUpPass(e.target.value)} required />
          </div>
          {stepUpError && <p role="alert" className="rounded-lg border border-danger/30 bg-danger/8 px-3.5 py-2.5 text-[12.5px] font-bold text-danger">{stepUpError}</p>}
          <div className="flex gap-3">
            <button type="button" onClick={() => setStepUpOpen(null)} className="btn btn-outline flex-1">Cancelar</button>
            <button type="submit" className="btn btn-primary flex-1">Confirmar</button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
