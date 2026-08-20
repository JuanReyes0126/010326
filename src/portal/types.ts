/* ============================================================
   PORTAL DEL SOCIO — Contrato de tipos
   Espejo del modelo de datos de docs/PORTAL_ARCHITECTURE.md §2.
   En producción estos tipos los define el cliente de la API;
   aquí alimentan la capa de datos ficticios (DEMO).
   ============================================================ */

export type Role = "SOCIO" | "EMPLEADO" | "OFICIAL_CREDITO" | "ADMINISTRADOR";

export interface Member {
  id: string;
  memberNo: string; // número de socio (se muestra parcialmente oculto)
  fullName: string;
  phone: string;
  email: string;
  address: string;
  memberSince: string; // ISO
  mfaEnabled: boolean;
}

export type AccountType = "AHORRO" | "AHORRO_PROGRAMADO" | "APORTACIONES";

export interface Account {
  id: string;
  type: AccountType;
  productName: string;
  maskedNumber: string;
  availableBalance: number;
  currentBalance: number;
  lastMovementAt: string; // ISO
  goal?: string;
}

export interface ContributionHistoryEntry {
  id: string;
  month: string; // "2026-01"
  amount: number;
}

export type LoanStatus = "VIGENTE" | "EN_MORA" | "PAGADO";

export interface Loan {
  id: string;
  type: string;
  maskedNumber: string;
  originalAmount: number;
  outstandingBalance: number;
  ratePct: number; // DEMO: tasa ficticia de ejemplo
  installment: number;
  nextDueDate: string; // ISO
  termMonths: number;
  installmentsPaid: number;
  installmentsRemaining: number;
  status: LoanStatus;
}

export interface LoanPayment {
  id: string;
  loanId: string;
  seq: number;
  dueDate: string;
  paidAt: string | null;
  amount: number;
}

export type TxKind = "ENTRADA" | "SALIDA";

export interface Transaction {
  id: string;
  accountId: string;
  accountLabel: string;
  postedAt: string; // ISO
  description: string;
  kind: TxKind;
  amount: number;
  runningBalance: number | null;
}

export type ApplicationStatus =
  | "RECIBIDA"
  | "EN_REVISION"
  | "DOCS_REQUERIDOS"
  | "APROBADA"
  | "RECHAZADA";

export interface LoanApplication {
  id: string; // número de solicitud
  productType: string;
  amount: number;
  termMonths: number;
  purpose: string;
  status: ApplicationStatus;
  requestedAt: string;
  history: { status: ApplicationStatus; at: string }[];
}

export interface MemberDocument {
  id: string;
  docType: "CONTRATO" | "ESTADO_CUENTA" | "CERTIFICACION" | "OTRO";
  title: string;
  issuedAt: string;
  sizeKb: number;
}

export type NotificationCategory = "SOLICITUD" | "PAGO" | "DOCUMENTO" | "INSTITUCIONAL" | "SEGURIDAD";

export interface PortalNotification {
  id: string;
  category: NotificationCategory;
  title: string;
  body: string;
  createdAt: string;
  read: boolean;
}

export interface SessionInfo {
  id: string;
  device: string;
  browser: string;
  location: string;
  lastSeenAt: string;
  current: boolean;
}

export interface AuditEntry {
  id: string;
  event: string;
  detail: string;
  at: string;
}
