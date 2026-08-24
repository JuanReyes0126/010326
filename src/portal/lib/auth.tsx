import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { mockAudit, mockMember } from "../data/mock";
import { DEMO_CREDENTIALS } from "../data/demoCredentials";
import type { AuditEntry, Member } from "../types";

/* ============================================================
   ESTADO DE SESIÓN DEL PORTAL — MODO DEMO
   ------------------------------------------------------------
   ⚠️ Esta implementación es una demostración de interfaz.
   En producción la sesión la maneja el BACKEND mediante cookies
   HttpOnly + Secure + SameSite, argon2id, MFA real, rate limiting
   y autorización por recurso (docs/PORTAL_ARCHITECTURE.md §3-§5).
   Nada de lo que ocurre aquí constituye seguridad real.
   ============================================================ */

const SESSION_KEY = "sfj.portal.session";
const IDLE_LIMIT_MS = 15 * 60 * 1000; // 15 min de inactividad (demo)
const WARN_WINDOW_MS = 60 * 1000; // avisa 60 s antes de expirar
const SESSION_TTL_MS = 30 * 60 * 1000; // vida absoluta de la sesión (demo)
export const MAX_FAILED_ATTEMPTS = 5;
export const LOCK_SECONDS = 30;

interface SessionPayload {
  memberId: string;
  expiresAt: number;
  lastActivity: number;
}

export type LoginResult = { ok: true; needsMfa: true } | { ok: true; needsMfa: false } | { ok: false; error: string };

interface PortalAuthValue {
  member: Member | null;
  pendingMfa: boolean;
  lockUntil: number | null;
  failedAttempts: number;
  audit: AuditEntry[];
  /** Segundos restantes cuando la sesión está por expirar por inactividad (null = sin aviso) */
  idleSecondsLeft: number | null;
  login: (memberNo: string, password: string) => LoginResult;
  verifyMfa: (code: string) => boolean;
  cancelMfa: () => void;
  logout: (reason?: string) => void;
  /** El socio confirma que sigue activo y la sesión se extiende */
  extendSession: () => void;
  /** Step-up authentication (demo): re-verifica la contraseña actual */
  stepUp: (password: string) => boolean;
  addAudit: (event: string, detail: string) => void;
  updateMember: (patch: Partial<Member>) => void;
}

const PortalAuthContext = createContext<PortalAuthValue | null>(null);

function readSession(): SessionPayload | null {
  try {
    const raw = sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const s = JSON.parse(raw) as SessionPayload;
    const now = Date.now();
    if (s.expiresAt < now || now - s.lastActivity > IDLE_LIMIT_MS) {
      sessionStorage.removeItem(SESSION_KEY);
      return null;
    }
    return s;
  } catch {
    return null;
  }
}

export function PortalAuthProvider({ children }: { children: ReactNode }) {
  const [member, setMember] = useState<Member | null>(() => (readSession() ? mockMember : null));
  const [pendingMfa, setPendingMfa] = useState(false);
  const [lockUntil, setLockUntil] = useState<number | null>(null);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [idleSecondsLeft, setIdleSecondsLeft] = useState<number | null>(null);
  const [audit, setAudit] = useState<AuditEntry[]>(mockAudit);
  const idleTimer = useRef<number | null>(null);
  /** Mientras el aviso de inactividad está visible, la actividad no extiende en silencio */
  const warningActive = useRef(false);

  const addAudit = useCallback((event: string, detail: string) => {
    setAudit((prev) => [
      { id: `a-${Date.now()}`, event, detail, at: new Date().toISOString() },
      ...prev,
    ]);
  }, []);

  const persist = useCallback(() => {
    const payload: SessionPayload = {
      memberId: mockMember.id,
      expiresAt: Date.now() + SESSION_TTL_MS,
      lastActivity: Date.now(),
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(payload));
  }, []);

  /* Vigilancia de inactividad + expiración (DEMO de lo que haría el backend).
     - La actividad renueva la sesión… excepto cuando el aviso está visible:
       entonces el socio debe confirmarlo explícitamente (patrón bancario).
     - A 60 s del límite se muestra la cuenta regresiva. */
  useEffect(() => {
    if (!member) return;
    const touch = () => {
      if (warningActive.current) return; // exige confirmación explícita
      const s = readSession();
      if (s) persist();
    };
    const events: (keyof WindowEventMap)[] = ["mousemove", "keydown", "click", "scroll"];
    events.forEach((e) => window.addEventListener(e, touch, { passive: true }));

    idleTimer.current = window.setInterval(() => {
      let s: SessionPayload | null = null;
      try {
        const raw = sessionStorage.getItem(SESSION_KEY);
        if (raw) s = JSON.parse(raw) as SessionPayload;
      } catch {
        s = null; // almacenamiento corrupto → tratar como sesión inválida
      }
      if (!s) {
        setMember(null);
        setIdleSecondsLeft(null);
        warningActive.current = false;
        sessionStorage.removeItem(SESSION_KEY);
        return;
      }
      const now = Date.now();
      const idle = now - s.lastActivity;
      if (now > s.expiresAt || idle >= IDLE_LIMIT_MS) {
        sessionStorage.removeItem(SESSION_KEY);
        setMember(null);
        setIdleSecondsLeft(null);
        warningActive.current = false;
        addAudit("Sesión expirada", "Cierre automático por inactividad o tiempo máximo");
        return;
      }
      const remaining = IDLE_LIMIT_MS - idle;
      if (remaining <= WARN_WINDOW_MS) {
        warningActive.current = true;
        setIdleSecondsLeft(Math.max(1, Math.ceil(remaining / 1000)));
      } else if (warningActive.current) {
        warningActive.current = false;
        setIdleSecondsLeft(null);
      }
    }, 1000);

    return () => {
      events.forEach((e) => window.removeEventListener(e, touch));
      if (idleTimer.current) window.clearInterval(idleTimer.current);
    };
  }, [member, persist, addAudit]);

  /* Desbloqueo automático tras el periodo de bloqueo */
  useEffect(() => {
    if (!lockUntil) return;
    const t = window.setInterval(() => {
      if (Date.now() >= lockUntil) {
        setLockUntil(null);
        setFailedAttempts(0);
      }
    }, 500);
    return () => window.clearInterval(t);
  }, [lockUntil]);

  const login = useCallback(
    (memberNo: string, password: string): LoginResult => {
      if (lockUntil && Date.now() < lockUntil) {
        return { ok: false, error: "Demasiados intentos. Espera antes de volver a intentarlo." };
      }
      if (!DEMO_CREDENTIALS) {
        return {
          ok: false,
          error: "El acceso interactivo no está disponible en este entorno. La autenticación real requiere el backend de la cooperativa.",
        };
      }
      const valid = memberNo.trim() === DEMO_CREDENTIALS.memberNo && password === DEMO_CREDENTIALS.password;
      if (!valid) {
        const attempts = failedAttempts + 1;
        setFailedAttempts(attempts);
        addAudit("Intento de acceso fallido", `Intento ${attempts} (credenciales incorrectas)`);
        if (attempts >= MAX_FAILED_ATTEMPTS) {
          setLockUntil(Date.now() + LOCK_SECONDS * 1000);
          addAudit("Bloqueo temporal activado", `${LOCK_SECONDS} segundos tras ${attempts} intentos fallidos`);
          return { ok: false, error: "Cuenta bloqueada temporalmente por seguridad." };
        }
        return {
          ok: false,
          error: `Credenciales incorrectas. Te quedan ${MAX_FAILED_ATTEMPTS - attempts} intentos.`,
        };
      }
      setFailedAttempts(0);
      setPendingMfa(mockMember.mfaEnabled);
      addAudit("Contraseña verificada", "Pendiente de verificación MFA");
      return { ok: true, needsMfa: mockMember.mfaEnabled };
    },
    [addAudit, failedAttempts, lockUntil]
  );

  const verifyMfa = useCallback(
    (code: string): boolean => {
      if (!DEMO_CREDENTIALS || code.trim() !== DEMO_CREDENTIALS.mfaCode) return false;
      setPendingMfa(false);
      setMember(mockMember);
      persist();
      addAudit("Inicio de sesión", "Verificación con contraseña + MFA (demo)");
      return true;
    },
    [addAudit, persist]
  );

  const cancelMfa = useCallback(() => setPendingMfa(false), []);

  const logout = useCallback(
    (reason = "Cierre de sesión manual") => {
      sessionStorage.removeItem(SESSION_KEY);
      setMember(null);
      setPendingMfa(false);
      addAudit("Cierre de sesión", reason);
    },
    [addAudit]
  );

  const stepUp = useCallback(
    (password: string): boolean => {
      const ok = DEMO_CREDENTIALS !== null && password === DEMO_CREDENTIALS.password;
      if (ok) addAudit("Verificación adicional (step-up)", "Operación sensible autorizada");
      return ok;
    },
    [addAudit]
  );

  const updateMember = useCallback((patch: Partial<Member>) => {
    setMember((m) => (m ? { ...m, ...patch } : m));
  }, []);

  const extendSession = useCallback(() => {
    persist(); // renueva lastActivity + expiresAt
    warningActive.current = false;
    setIdleSecondsLeft(null);
    addAudit("Sesión extendida", "El socio confirmó actividad");
  }, [persist, addAudit]);

  const value = useMemo(
    () => ({
      member,
      pendingMfa,
      lockUntil,
      failedAttempts,
      audit,
      idleSecondsLeft,
      login,
      verifyMfa,
      cancelMfa,
      logout,
      extendSession,
      stepUp,
      addAudit,
      updateMember,
    }),
    [member, pendingMfa, lockUntil, failedAttempts, audit, idleSecondsLeft, login, verifyMfa, cancelMfa, logout, extendSession, stepUp, addAudit, updateMember]
  );

  return <PortalAuthContext.Provider value={value}>{children}</PortalAuthContext.Provider>;
}

export function usePortalAuth(): PortalAuthValue {
  const ctx = useContext(PortalAuthContext);
  if (!ctx) throw new Error("usePortalAuth debe usarse dentro de PortalAuthProvider");
  return ctx;
}
