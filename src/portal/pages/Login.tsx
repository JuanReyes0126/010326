import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import { Logo } from "../../components/Logo";
import { Icon } from "../../components/Icons";
import { usePortalAuth, MAX_FAILED_ATTEMPTS, LOCK_SECONDS } from "../lib/auth";
import { DEMO_CREDENTIALS } from "../data/demoCredentials";
import { DemoBadge } from "../components/ui";
import { cx, usePageMeta } from "../../lib/utils";

/* ============================================================
   ACCESO AL PORTAL — DEMO
   En producción: backend real, cookies seguras, MFA TOTP/WebAuthn,
   rate limiting del lado del servidor. Nada de esto es seguridad real.
   ============================================================ */

type Step = "credentials" | "mfa";

export function PortalLogin() {
  usePageMeta("Acceso al Portal del Socio | Cooperativa San Francisco Javier — DEMO");
  const { login, verifyMfa, cancelMfa, member, lockUntil, failedAttempts } = usePortalAuth();
  const navigate = useNavigate();

  const [step, setStep] = useState<Step>("credentials");
  const [memberNo, setMemberNo] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [mfa, setMfa] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [lockLeft, setLockLeft] = useState(0);
  const [showCreds, setShowCreds] = useState(false);

  useEffect(() => {
    if (member) navigate("/portal/inicio", { replace: true });
  }, [member, navigate]);

  useEffect(() => {
    if (!lockUntil) return;
    const t = window.setInterval(() => {
      const left = Math.max(0, Math.ceil((lockUntil - Date.now()) / 1000));
      setLockLeft(left);
    }, 250);
    return () => window.clearInterval(t);
  }, [lockUntil]);

  const onCredentials = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    window.setTimeout(() => {
      const res = login(memberNo, password);
      setLoading(false);
      if (!res.ok) {
        setError(res.error);
        return;
      }
      if (res.needsMfa) setStep("mfa");
      else navigate("/portal/inicio", { replace: true });
    }, 650);
  };

  const onMfa = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    window.setTimeout(() => {
      const ok = verifyMfa(mfa);
      setLoading(false);
      if (!ok) {
        setError("Código incorrecto. Verifica tu aplicación autenticadora.");
        return;
      }
      navigate("/portal/inicio", { replace: true });
    }, 500);
  };

  const locked = lockUntil !== null && lockLeft > 0;

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-4 py-16">
      {/* Fondo institucional */}
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(760px 420px at 12% -8%, rgb(15 93 72 / 0.55), transparent 62%), radial-gradient(620px 380px at 98% 108%, rgb(217 165 46 / 0.16), transparent 58%)",
        }}
      />
      <div className="wrap relative grid w-full max-w-5xl items-center gap-12 lg:grid-cols-2">
        {/* Columna institucional */}
        <div className="hidden text-white lg:block">
          <Logo light />
          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-4 py-1.5 text-[11px] font-black uppercase tracking-[0.16em] text-accent">
            <Icon name="lock" className="h-4 w-4" strokeWidth={2} />
            Portal del Socio
          </p>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.08] tracking-tight">
            Tu cooperativa, <span className="italic text-accent">en tus manos</span>
          </h1>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/65">
            Consulta tus ahorros, aportaciones y préstamos, descarga estados de cuenta y da
            seguimiento a tus solicitudes. Seguro, sencillo y siempre disponible.
          </p>
          <ul className="mt-8 space-y-3.5">
            {["Información de tus productos al instante", "Solicitudes de préstamo con seguimiento", "Estados de cuenta y documentos en un solo lugar"].map((t) => (
              <li key={t} className="flex items-start gap-3 text-sm font-semibold text-white/80">
                <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-accent text-primary-deep">
                  <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                </span>
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Tarjeta de acceso */}
        <div className="anim-in mx-auto w-full max-w-md rounded-xl border border-line bg-surface p-7 shadow-[var(--shadow-lift)] md:p-9" style={{ animationDuration: "0.6s" }}>
          <div className="mb-6 flex items-center justify-between gap-3">
            <div className="lg:hidden">
              <Logo compact />
            </div>
            <DemoBadge />
          </div>

          {step === "credentials" ? (
            <>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-inktext">Inicia sesión</h2>
              <p className="mt-1.5 text-sm text-muted">Ingresa con tu número de socio y contraseña.</p>

              <form onSubmit={onCredentials} noValidate className="mt-6 space-y-5">
                <div>
                  <label htmlFor="portal-member" className="field-label">Número de socio</label>
                  <input
                    id="portal-member"
                    type="text"
                    inputMode="numeric"
                    autoComplete="username"
                    className="field-input"
                    value={memberNo}
                    onChange={(e) => setMemberNo(e.target.value)}
                    placeholder="Ej.: 0001234"
                    required
                  />
                </div>
                <div>
                  <label htmlFor="portal-pass" className="field-label">Contraseña</label>
                  <div className="relative">
                    <input
                      id="portal-pass"
                      type={showPass ? "text" : "password"}
                      autoComplete="current-password"
                      className="field-input pr-12"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Tu contraseña"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPass((v) => !v)}
                      aria-label={showPass ? "Ocultar contraseña" : "Mostrar contraseña"}
                      className="absolute right-2 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-md text-muted transition-colors hover:text-primary"
                    >
                      <Icon name="eye" className="h-5 w-5" />
                    </button>
                  </div>
                </div>

                {error && (
                  <p role="alert" className="flex items-start gap-2 rounded-lg border border-danger/30 bg-danger/8 px-3.5 py-3 text-[13px] font-bold text-danger">
                    <Icon name="close" className="mt-0.5 h-4 w-4 flex-none" strokeWidth={2.4} />
                    {locked ? `Demasiados intentos. Intenta de nuevo en ${lockLeft}s.` : error}
                  </p>
                )}

                <button type="submit" disabled={loading || locked} className={cx("btn btn-primary w-full", (loading || locked) && "pointer-events-none opacity-60")}>
                  {loading ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />
                      Verificando…
                    </>
                  ) : (
                    <>
                      Entrar al portal
                      <Icon name="arrow" className="h-4.5 w-4.5" strokeWidth={2.2} />
                    </>
                  )}
                </button>
              </form>

              <p className="mt-4 text-center text-[13px] font-semibold text-muted">
                ¿Olvidaste tu contraseña?{" "}
                <a href="tel:+18298648524" className="link-line font-extrabold text-primary-dark">Llámanos al (829) 864-8524</a>
              </p>

              {/* Credenciales demo: ocultas tras un disclosure para no imprimirlas en pantalla */}
              {DEMO_CREDENTIALS && (
              <div className="mt-6 overflow-hidden rounded-lg border border-dashed border-warning/50 bg-warning/6">
                <button
                  type="button"
                  onClick={() => setShowCreds((v) => !v)}
                  aria-expanded={showCreds}
                  aria-controls="demo-creds"
                  className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon name="eye" className="h-4.5 w-4.5 text-warning" />
                    <span className="text-[11px] font-black uppercase tracking-[0.14em] text-warning">
                      Credenciales de demostración
                    </span>
                  </span>
                  <Icon
                    name="chevron"
                    className={cx("h-4 w-4 flex-none text-warning transition-transform duration-300", showCreds && "rotate-90")}
                    strokeWidth={2.4}
                  />
                </button>
                <div
                  id="demo-creds"
                  className={cx(
                    "grid transition-all duration-300 ease-out",
                    showCreds ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 text-[13px] font-semibold leading-relaxed text-inktext/80">
                      Socio: <code className="rounded bg-background px-1.5 py-0.5 font-mono font-bold">{DEMO_CREDENTIALS.memberNo}</code>
                      <br />
                      Contraseña: <code className="rounded bg-background px-1.5 py-0.5 font-mono font-bold">{DEMO_CREDENTIALS.password}</code>
                      <br />
                      Código MFA: <code className="rounded bg-background px-1.5 py-0.5 font-mono font-bold">{DEMO_CREDENTIALS.mfaCode}</code>
                      <span className="mt-2 block text-[11.5px] font-semibold text-muted">
                        Solo para evaluar la demo. En producción no existirían credenciales visibles.
                      </span>
                    </p>
                  </div>
                </div>
              </div>
              )}
            </>
          ) : (
            <>
              <h2 className="font-display text-2xl font-extrabold tracking-tight text-inktext">Verificación en dos pasos</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Por tu seguridad, ingresa el código de 6 dígitos de tu aplicación autenticadora.
              </p>
              <form onSubmit={onMfa} noValidate className="mt-6 space-y-5">
                <div>
                  <label htmlFor="portal-mfa" className="field-label">Código de verificación</label>
                  <input
                    id="portal-mfa"
                    type="text"
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={6}
                    className="field-input text-center font-display text-2xl font-black tracking-[0.4em]"
                    value={mfa}
                    onChange={(e) => setMfa(e.target.value.replace(/\D/g, ""))}
                    placeholder="••••••"
                    required
                  />
                </div>
                {error && (
                  <p role="alert" className="rounded-lg border border-danger/30 bg-danger/8 px-3.5 py-3 text-[13px] font-bold text-danger">
                    {error}
                  </p>
                )}
                <button type="submit" disabled={loading || mfa.length < 6} className={cx("btn btn-primary w-full", (loading || mfa.length < 6) && "pointer-events-none opacity-60")}>
                  {loading ? "Verificando…" : "Verificar y entrar"}
                </button>
                <button type="button" onClick={() => { cancelMfa(); setStep("credentials"); setMfa(""); setError(null); }} className="btn btn-outline w-full">
                  Volver
                </button>
              </form>
              {DEMO_CREDENTIALS && (
              <p className="mt-4 text-center text-[12px] text-muted">
                Demo: usa el código <code className="rounded bg-background px-1.5 py-0.5 font-mono font-bold">{DEMO_CREDENTIALS.mfaCode}</code>
              </p>
              )}
            </>
          )}

          <p className="mt-6 border-t border-line pt-4 text-center text-[11.5px] leading-relaxed text-muted">
            {failedAttempts > 0 && failedAttempts < MAX_FAILED_ATTEMPTS
              ? `Llevas ${failedAttempts} de ${MAX_FAILED_ATTEMPTS} intentos permitidos (bloqueo de ${LOCK_SECONDS}s al llegar al límite).`
              : `Protegido con verificación en dos pasos. La cooperativa nunca te pedirá tu contraseña por teléfono.`}
          </p>
        </div>
      </div>
    </div>
  );
}
