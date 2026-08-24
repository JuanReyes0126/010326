import { useMemo, useState } from "react";
import { Icon } from "../../components/Icons";
import { fmtDate, maskMemberNo, mockAccounts, mockMember, mockTransactions } from "../data/mock";
import { Modal, PageTitle } from "../components/ui";
import { formatDOP, usePageMeta } from "../../lib/utils";

/* ============================================================
   ESTADOS DE CUENTA — DEMO
   En producción: el backend genera el PDF y lo sirve mediante
   una URL firmada de corta duración, verificando que el documento
   pertenezca al socio autenticado. Aquí se genera una vista
   imprimible local con datos ficticios.
   ============================================================ */

const MONTHS = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

export function PortalStatements() {
  usePageMeta("Estados de cuenta | Portal del Socio — Cooperativa San Francisco Javier (DEMO)");
  const now = new Date();
  const years = [now.getFullYear(), now.getFullYear() - 1, now.getFullYear() - 2];

  const [accountId, setAccountId] = useState(mockAccounts[0].id);
  const [month, setMonth] = useState(now.getMonth());
  const [year, setYear] = useState(now.getFullYear());
  const [open, setOpen] = useState(false);

  const account = mockAccounts.find((a) => a.id === accountId) ?? mockAccounts[0];

  const rows = useMemo(
    () =>
      mockTransactions
        .filter((tx) => tx.accountId === accountId)
        .filter((tx) => {
          const d = new Date(tx.postedAt);
          return d.getMonth() === month && d.getFullYear() === year;
        })
        .slice(0, 14),
    [accountId, month, year]
  );

  return (
    <div className="space-y-7">
      <PageTitle
        kicker="Estados de cuenta"
        title="Descarga tu estado de cuenta"
        desc="Selecciona el producto y el período. En producción, el documento se genera en el servidor y se entrega de forma segura."
      />

      <div className="grid gap-5 rounded-xl border border-line bg-surface p-5 shadow-[var(--shadow-card)] sm:grid-cols-3">
        <div>
          <label htmlFor="st-account" className="field-label">Producto</label>
          <select id="st-account" className="field-input" value={accountId} onChange={(e) => setAccountId(e.target.value)}>
            {mockAccounts.map((a) => (
              <option key={a.id} value={a.id}>{a.productName}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="st-month" className="field-label">Mes</label>
          <select id="st-month" className="field-input" value={month} onChange={(e) => setMonth(Number(e.target.value))}>
            {MONTHS.map((m, i) => (
              <option key={m} value={i}>{m}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="st-year" className="field-label">Año</label>
          <select id="st-year" className="field-input" value={year} onChange={(e) => setYear(Number(e.target.value))}>
            {years.map((y) => (
              <option key={y} value={y}>{y}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="button" onClick={() => setOpen(true)} className="btn btn-primary">
          <Icon name="doc" className="h-4.5 w-4.5" strokeWidth={2} />
          Generar estado de cuenta
        </button>
        <p className="flex items-center gap-2 text-[12.5px] font-semibold text-muted">
          <Icon name="lock" className="h-4 w-4 text-primary" strokeWidth={2} />
          Documento privado · solo visible para ti
        </p>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={`Estado de cuenta — ${MONTHS[month]} ${year}`} wide>
        <div id="print-area">
          {/* Encabezado del documento */}
          <div className="rounded-lg border border-line bg-background/60 p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="font-display text-lg font-extrabold text-inktext">Cooperativa San Francisco Javier, INC.</p>
                <p className="text-[12px] font-semibold text-muted">Estado de cuenta · {account.productName} {account.maskedNumber}</p>
              </div>
              <span className="rounded-md border border-warning/40 bg-warning/10 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-warning">Demo</span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-[12.5px] sm:grid-cols-4">
              <div><p className="font-extrabold text-muted">Socio</p><p className="font-bold text-inktext">{mockMember.fullName}</p></div>
              <div><p className="font-extrabold text-muted">N° socio</p><p className="font-bold text-inktext">{maskMemberNo(mockMember.memberNo)}</p></div>
              <div><p className="font-extrabold text-muted">Período</p><p className="font-bold text-inktext">{MONTHS[month]} {year}</p></div>
              <div><p className="font-extrabold text-muted">Emitido</p><p className="font-bold text-inktext">{fmtDate(new Date().toISOString())}</p></div>
            </div>
          </div>

          {/* Detalle */}
          <table className="mt-5 w-full text-left text-[12.5px]">
            <thead>
              <tr className="text-[10.5px] font-extrabold uppercase tracking-wide text-muted">
                <th className="pb-2 pr-3 font-extrabold">Fecha</th>
                <th className="pb-2 pr-3 font-extrabold">Descripción</th>
                <th className="pb-2 pr-3 text-right font-extrabold">Débito</th>
                <th className="pb-2 text-right font-extrabold">Crédito</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={4} className="py-6 text-center text-[13px] font-semibold text-muted">
                    No hay movimientos registrados en este período.
                  </td>
                </tr>
              ) : (
                rows.map((tx) => (
                  <tr key={tx.id}>
                    <td className="py-2.5 pr-3 font-semibold tabular-nums text-muted">{fmtDate(tx.postedAt)}</td>
                    <td className="py-2.5 pr-3 font-bold text-inktext">{tx.description}</td>
                    <td className="py-2.5 pr-3 text-right font-bold tabular-nums text-danger">{tx.kind === "SALIDA" ? formatDOP(tx.amount) : "—"}</td>
                    <td className="py-2.5 text-right font-bold tabular-nums text-success">{tx.kind === "ENTRADA" ? formatDOP(tx.amount) : "—"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>

          <div className="mt-5 flex items-center justify-between rounded-lg border border-line bg-background/60 px-4 py-3">
            <p className="text-[12px] font-bold text-muted">Balance al cierre del período</p>
            <p className="font-display text-lg font-extrabold tabular-nums text-primary-dark">{formatDOP(account.currentBalance)}</p>
          </div>
        </div>

        <div className="no-print mt-6 flex flex-wrap gap-3">
          <button type="button" onClick={() => window.print()} className="btn btn-primary">
            <Icon name="doc" className="h-4.5 w-4.5" strokeWidth={2} />
            Imprimir / Guardar como PDF
          </button>
          <button type="button" onClick={() => setOpen(false)} className="btn btn-outline">Cerrar</button>
        </div>
        <p className="no-print mt-4 text-[11.5px] leading-relaxed text-muted">
          Demostración: este documento se genera localmente con datos ficticios. En producción será un PDF
          emitido por el servidor, disponible mediante enlaces firmados de corta duración.
        </p>
      </Modal>
    </div>
  );
}
