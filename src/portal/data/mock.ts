/* ============================================================
   ⚠️ ENTORNO DEMO — DATOS DE PRUEBA
   ============================================================
   TODO el contenido de este archivo es FICTICIO y existe únicamente
   para desarrollar la interfaz del Portal del Socio.

   - NO representa saldos, socios ni operaciones reales.
   - NO está conectado al core financiero de la cooperativa.
   - Las tasas, montos y fechas mostrados son ejemplos sin validez.

   En producción este módulo se reemplaza por un cliente de la API
   del backend (ver docs/PORTAL_ARCHITECTURE.md §7 y §8).
   ============================================================ */

import type {
  Account,
  AuditEntry,
  ContributionHistoryEntry,
  Loan,
  LoanApplication,
  LoanPayment,
  Member,
  MemberDocument,
  PortalNotification,
  SessionInfo,
  Transaction,
} from "../types";

/* ---------- Credenciales DEMO (solo para la demostración) ---------- */
export const DEMO_CREDENTIALS = {
  memberNo: "0001234",
  password: "Demo2024!",
  mfaCode: "123456",
};

/* ---------- Utilidades de fecha (es-DO) ---------- */
export function fmtDate(iso: string): string {
  return new Date(iso).toLocaleDateString("es-DO", { day: "2-digit", month: "2-digit", year: "numeric" });
}
export function fmtDateLong(iso: string): string {
  return new Date(iso).toLocaleDateString("es-DO", { day: "numeric", month: "long", year: "numeric" });
}
function daysAgo(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() - n);
  d.setHours(9 + (n % 8), (n * 17) % 60, 0, 0);
  return d.toISOString();
}
function daysAhead(n: number): string {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString();
}

/* ---------- Socio ---------- */
export const mockMember: Member = {
  id: "m-demo-001",
  memberNo: "0001234",
  fullName: "María Altagracia Rodríguez Pérez",
  phone: "(809) 555-0142",
  email: "maria.rodriguez@correo-ejemplo.do",
  address: "Calle Ejemplo #12, Los Cerros de Gurabo, Santiago",
  memberSince: "2021-03-15",
  mfaEnabled: true,
};

/** Oculta parte del número de socio: 000••34 */
export function maskMemberNo(no: string): string {
  if (no.length < 5) return no;
  return `${no.slice(0, 3)}••${no.slice(-2)}`;
}

/* ---------- Cuentas / productos ---------- */
export const mockAccounts: Account[] = [
  {
    id: "acc-ahorro",
    type: "AHORRO",
    productName: "Ahorro Tradicional",
    maskedNumber: "•••• 4821",
    availableBalance: 48250.75,
    currentBalance: 48250.75,
    lastMovementAt: daysAgo(2),
  },
  {
    id: "acc-programado",
    type: "AHORRO_PROGRAMADO",
    productName: "Ahorro Programado",
    maskedNumber: "•••• 7710",
    availableBalance: 112400.0,
    currentBalance: 112400.0,
    lastMovementAt: daysAgo(9),
    goal: "Meta: inicial de vivienda",
  },
  {
    id: "acc-aportaciones",
    type: "APORTACIONES",
    productName: "Aportaciones al Capital Social",
    maskedNumber: "•••• 3308",
    availableBalance: 15000.0,
    currentBalance: 15000.0,
    lastMovementAt: daysAgo(21),
  },
];

export const mockContributions: ContributionHistoryEntry[] = Array.from({ length: 8 }, (_, i) => {
  const d = new Date();
  d.setDate(1);
  d.setMonth(d.getMonth() - i);
  return {
    id: `c-ap-${i}`,
    month: `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`,
    amount: 1500,
  };
});

/* ---------- Préstamos ---------- */
export const mockLoans: Loan[] = [
  {
    id: "loan-1",
    type: "Préstamo Personal",
    maskedNumber: "•••• 9053",
    originalAmount: 150000,
    outstandingBalance: 87450.2,
    ratePct: 18.5, // ⚠️ DEMO — tasa ficticia de ejemplo, sin validez
    installment: 6230.0,
    nextDueDate: daysAhead(12),
    termMonths: 36,
    installmentsPaid: 14,
    installmentsRemaining: 22,
    status: "VIGENTE",
  },
  {
    id: "loan-2",
    type: "Préstamo para Electrodomésticos",
    maskedNumber: "•••• 2216",
    originalAmount: 45000,
    outstandingBalance: 12875.5,
    ratePct: 17.0, // ⚠️ DEMO — tasa ficticia de ejemplo, sin validez
    installment: 3980.0,
    nextDueDate: daysAhead(12),
    termMonths: 12,
    installmentsPaid: 9,
    installmentsRemaining: 3,
    status: "VIGENTE",
  },
];

export const mockLoanPayments: LoanPayment[] = mockLoans.flatMap((loan) =>
  Array.from({ length: Math.min(loan.installmentsPaid, 6) }, (_, i) => {
    const seq = loan.installmentsPaid - i;
    return {
      id: `pay-${loan.id}-${seq}`,
      loanId: loan.id,
      seq,
      dueDate: daysAgo(30 * (i + 1) - 12),
      paidAt: daysAgo(30 * (i + 1) - 14),
      amount: loan.installment,
    };
  })
);

/* ---------- Movimientos (generados de forma determinística) ---------- */
const txTemplates: { desc: string; kind: "ENTRADA" | "SALIDA"; min: number; max: number; acc: number }[] = [
  { desc: "Depósito en oficina Gurabo", kind: "ENTRADA", min: 2000, max: 9000, acc: 0 },
  { desc: "Aportación mensual al capital", kind: "SALIDA", min: 1500, max: 1500, acc: 0 },
  { desc: "Pago de cuota — Préstamo Personal", kind: "SALIDA", min: 6230, max: 6230, acc: 0 },
  { desc: "Compra — Supermercado local", kind: "SALIDA", min: 800, max: 4200, acc: 0 },
  { desc: "Transferencia recibida", kind: "ENTRADA", min: 3000, max: 12000, acc: 0 },
  { desc: "Retiro en oficina", kind: "SALIDA", min: 1000, max: 5000, acc: 0 },
  { desc: "Abono a ahorro programado", kind: "ENTRADA", min: 3000, max: 6000, acc: 1 },
  { desc: "Pago de servicios — Energía", kind: "SALIDA", min: 900, max: 2600, acc: 0 },
];

export const mockTransactions: Transaction[] = Array.from({ length: 64 }, (_, i) => {
  const t = txTemplates[i % txTemplates.length];
  const amount = Math.round(t.min + ((i * 137) % 97) * ((t.max - t.min) / 97));
  const acc = mockAccounts[t.acc];
  return {
    id: `tx-${1000 + i}`,
    accountId: acc.id,
    accountLabel: acc.productName,
    postedAt: daysAgo(1 + Math.floor(i / 2)),
    description: t.desc,
    kind: t.kind,
    amount,
    runningBalance: acc.id === "acc-ahorro" ? Math.max(5000, acc.availableBalance + ((i * 911) % 40) * 120 - 24000) : null,
  };
}).sort((a, b) => (a.postedAt < b.postedAt ? 1 : -1));

/* ---------- Solicitudes de préstamo ---------- */
export const mockApplications: LoanApplication[] = [
  {
    id: "SOL-2026-00147",
    productType: "Préstamo para Vehículo",
    amount: 450000,
    termMonths: 48,
    purpose: "Compra de vehículo para el negocio familiar",
    status: "EN_REVISION",
    requestedAt: daysAgo(6),
    history: [
      { status: "RECIBIDA", at: daysAgo(6) },
      { status: "EN_REVISION", at: daysAgo(4) },
    ],
  },
];

/* ---------- Documentos ---------- */
export const mockDocuments: MemberDocument[] = [
  { id: "doc-1", docType: "CONTRATO", title: "Contrato — Préstamo Personal •••• 9053", issuedAt: daysAgo(320), sizeKb: 482 },
  { id: "doc-2", docType: "ESTADO_CUENTA", title: "Estado de cuenta — Ahorro Tradicional", issuedAt: daysAgo(28), sizeKb: 96 },
  { id: "doc-3", docType: "CERTIFICACION", title: "Certificación de aportaciones", issuedAt: daysAgo(75), sizeKb: 61 },
];

/* ---------- Notificaciones ---------- */
export const mockNotifications: PortalNotification[] = [
  {
    id: "n-1",
    category: "SOLICITUD",
    title: "Tu solicitud está en revisión",
    body: "La solicitud SOL-2026-00147 (Préstamo para Vehículo) pasó al comité de crédito. Te avisaremos por este medio.",
    createdAt: daysAgo(4),
    read: false,
  },
  {
    id: "n-2",
    category: "PAGO",
    title: "Próximo pago de préstamo",
    body: "Tu cuota de RD$ 6,230.00 vence en los próximos días. Evita recargos pagando a tiempo.",
    createdAt: daysAgo(2),
    read: false,
  },
  {
    id: "n-3",
    category: "DOCUMENTO",
    title: "Nuevo estado de cuenta disponible",
    body: "Ya puedes descargar tu estado de cuenta más reciente desde la sección Documentos.",
    createdAt: daysAgo(6),
    read: true,
  },
  {
    id: "n-4",
    category: "INSTITUCIONAL",
    title: "Bienvenida a nuestra sucursal de Maimón",
    body: "Ya abrimos nuestra nueva sucursal en Maimón. ¡Te esperamos!",
    createdAt: daysAgo(12),
    read: true,
  },
  {
    id: "n-5",
    category: "SEGURIDAD",
    title: "Nuevo inicio de sesión",
    body: "Detectamos un acceso a tu cuenta desde un nuevo dispositivo. Si fuiste tú, no necesitas hacer nada.",
    createdAt: daysAgo(1),
    read: false,
  },
];

/* ---------- Sesiones / dispositivos ---------- */
export const mockSessions: SessionInfo[] = [
  {
    id: "s-1",
    device: "Este dispositivo",
    browser: "Navegador actual",
    location: "Santiago, R.D.",
    lastSeenAt: new Date().toISOString(),
    current: true,
  },
  {
    id: "s-2",
    device: "Teléfono Android",
    browser: "Chrome móvil",
    location: "Santiago, R.D.",
    lastSeenAt: daysAgo(3),
    current: false,
  },
];

/* ---------- Auditoría (demo) ---------- */
export const mockAudit: AuditEntry[] = [
  { id: "a-1", event: "Inicio de sesión", detail: "Verificación con contraseña + MFA", at: daysAgo(0) },
  { id: "a-2", event: "Descarga de documento", detail: "Estado de cuenta — Ahorro Tradicional", at: daysAgo(5) },
  { id: "a-3", event: "Creación de solicitud", detail: "SOL-2026-00147 — Préstamo para Vehículo", at: daysAgo(6) },
  { id: "a-4", event: "Cambio de datos de contacto", detail: "Teléfono actualizado (verificación adicional)", at: daysAgo(19) },
];

/* ---------- Configuración de solicitud (lo que "el backend" expondría) ---------- */
export const applicationConfig = {
  minAmount: 10000,
  maxAmount: 2000000,
  termOptions: [12, 24, 36, 48, 60],
  referenceRatePct: 18.5, // ⚠️ DEMO — referencia ficticia; en producción viene del backend
  allowedFileTypes: [".pdf", ".jpg", ".jpeg", ".png"],
  maxFileSizeMb: 5,
};
