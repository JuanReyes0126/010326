import { useEffect } from "react";
import { hours } from "../data/siteConfig";

/** Une clases condicionales */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}

/** Formato monetario dominicano: RD$ 1,234.56 */
export function formatDOP(value: number): string {
  return new Intl.NumberFormat("es-DO", {
    style: "currency",
    currency: "DOP",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

/** Formato de números enteros: 1,234,567 */
export function formatInt(value: number): string {
  return new Intl.NumberFormat("es-DO", { maximumFractionDigits: 0 }).format(value);
}

export interface AmortizationResult {
  monthly: number;
  total: number;
  interest: number;
  valid: boolean;
}

/** Amortización francesa (cuota fija): cuota = P·i / (1 − (1+i)^−n) */
export function amortize(principal: number, annualRatePct: number, months: number): AmortizationResult {
  const valid = principal > 0 && months > 0 && annualRatePct >= 0;
  if (!valid) return { monthly: 0, total: 0, interest: 0, valid: false };
  if (annualRatePct === 0) {
    const monthly = principal / months;
    return { monthly, total: principal, interest: 0, valid: true };
  }
  const i = annualRatePct / 100 / 12;
  const monthly = (principal * i) / (1 - Math.pow(1 + i, -months));
  const total = monthly * months;
  return { monthly, total, interest: total - principal, valid: true };
}

/* ---------- Estado de apertura en vivo (basado en horario oficial) ---------- */
export interface OpenStatus {
  open: boolean;
  label: string;
}

function fmtMinutes(mins: number): string {
  const h24 = Math.floor(mins / 60);
  const m = mins % 60;
  const suffix = h24 >= 12 ? "PM" : "AM";
  let h = h24 % 12;
  if (h === 0) h = 12;
  return `${h}:${String(m).padStart(2, "0")} ${suffix}`;
}

const DAY_NAMES = ["el domingo", "el lunes", "el martes", "el miércoles", "el jueves", "el viernes", "el sábado"];

export function getOpenStatus(now = new Date()): OpenStatus {
  const day = now.getDay();
  const mins = now.getHours() * 60 + now.getMinutes();
  const today = hours.find((h) => h.day === day);

  if (today && today.startMin !== null && today.endMin !== null) {
    if (mins >= today.startMin && mins < today.endMin) {
      return { open: true, label: `Abierto ahora · cierra a las ${fmtMinutes(today.endMin)}` };
    }
    if (mins < today.startMin) {
      return { open: false, label: `Cerrado · abre hoy a las ${fmtMinutes(today.startMin)}` };
    }
  }
  // Buscar el próximo día de apertura
  for (let offset = 1; offset <= 7; offset++) {
    const nextDay = (day + offset) % 7;
    const next = hours.find((h) => h.day === nextDay);
    if (next && next.startMin !== null) {
      const when = offset === 1 ? "mañana" : DAY_NAMES[nextDay];
      return { open: false, label: `Cerrado · abre ${when} a las ${fmtMinutes(next.startMin)}` };
    }
  }
  return { open: false, label: "Cerrado" };
}

/** Horario de hoy para mostrar */
export function todayHours(now = new Date()): { name: string; text: string } {
  const today = hours.find((h) => h.day === now.getDay());
  if (!today || today.startMin === null) return { name: "Domingo", text: "Cerrado" };
  return { name: today.name, text: `${today.open} – ${today.close}` };
}

/* ---------- SEO dinámico por página ---------- */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title;
    if (description) {
      let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]');
      if (!meta) {
        meta = document.createElement("meta");
        meta.name = "description";
        document.head.appendChild(meta);
      }
      meta.content = description;
    }
  }, [title, description]);
}

export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
