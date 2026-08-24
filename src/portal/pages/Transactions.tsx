import { useMemo, useState } from "react";
import { Icon } from "../../components/Icons";
import { fmtDate, mockAccounts, mockTransactions } from "../data/mock";
import { Amount, EmptyState, PageTitle } from "../components/ui";
import { cx, usePageMeta } from "../../lib/utils";
import type { TxKind } from "../types";

/* ============================================================
   MOVIMIENTOS — DEMO (datos ficticios)
   Búsqueda, filtros y paginación del lado del cliente.
   En producción: consultas paginadas por cursor en el backend.
   ============================================================ */

const PAGE_SIZE = 12;

export function PortalTransactions() {
  usePageMeta("Movimientos | Portal del Socio — Cooperativa San Francisco Javier (DEMO)");
  const [query, setQuery] = useState("");
  const [product, setProduct] = useState("todos");
  const [kind, setKind] = useState<"todos" | TxKind>("todos");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return mockTransactions.filter((tx) => {
      if (product !== "todos" && tx.accountId !== product) return false;
      if (kind !== "todos" && tx.kind !== kind) return false;
      if (q && !tx.description.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, product, kind]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const reset = () => {
    setQuery("");
    setProduct("todos");
    setKind("todos");
    setPage(1);
  };

  return (
    <div className="space-y-7">
      <PageTitle
        kicker="Movimientos"
        title="Historial de movimientos"
        desc="Busca y filtra los movimientos de tus productos. Datos ficticios de demostración."
      />

      {/* Filtros */}
      <div className="grid gap-3.5 rounded-xl border border-line bg-surface p-4 shadow-[var(--shadow-card)] sm:grid-cols-[1.4fr_1fr_1fr_auto]">
        <div className="relative">
          <label htmlFor="tx-q" className="sr-only">Buscar movimiento</label>
          <Icon name="eye" className="pointer-events-none absolute left-3 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-muted" />
          <input
            id="tx-q"
            type="search"
            className="field-input pl-10"
            placeholder="Buscar por descripción…"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setPage(1); }}
          />
        </div>
        <div>
          <label htmlFor="tx-product" className="sr-only">Filtrar por producto</label>
          <select id="tx-product" className="field-input" value={product} onChange={(e) => { setProduct(e.target.value); setPage(1); }}>
            <option value="todos">Todos los productos</option>
            {mockAccounts.map((a) => (
              <option key={a.id} value={a.id}>{a.productName}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="tx-kind" className="sr-only">Filtrar por tipo</label>
          <select id="tx-kind" className="field-input" value={kind} onChange={(e) => { setKind(e.target.value as "todos" | TxKind); setPage(1); }}>
            <option value="todos">Entradas y salidas</option>
            <option value="ENTRADA">Solo entradas</option>
            <option value="SALIDA">Solo salidas</option>
          </select>
        </div>
        <button type="button" onClick={reset} className="btn btn-outline btn-sm self-center">
          Limpiar
        </button>
      </div>

      <p className="text-[13px] font-bold text-muted" role="status">
        {filtered.length} {filtered.length === 1 ? "movimiento" : "movimientos"} encontrados
      </p>

      {filtered.length === 0 ? (
        <EmptyState
          icon="pulse"
          title="Sin resultados"
          text="No encontramos movimientos que coincidan con tu búsqueda o filtros."
          action={<button type="button" onClick={reset} className="btn btn-outline btn-sm">Limpiar filtros</button>}
        />
      ) : (
        <>
          {/* Lista */}
          <ul className="divide-y divide-line/70 overflow-hidden rounded-xl border border-line bg-surface shadow-[var(--shadow-card)]">
            {pageItems.map((tx) => (
              <li key={tx.id} className="flex items-center gap-4 px-5 py-4 transition-colors hover:bg-background/60">
                <span className={cx("flex h-10 w-10 flex-none items-center justify-center rounded-full", tx.kind === "ENTRADA" ? "bg-success/10 text-success" : "bg-danger/8 text-danger")}>
                  <Icon name="arrow" className={cx("h-4.5 w-4.5", tx.kind === "ENTRADA" ? "-rotate-45" : "rotate-[135deg]")} strokeWidth={2.2} />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[14px] font-bold text-inktext">{tx.description}</p>
                  <p className="mt-0.5 text-[12px] font-semibold text-muted">
                    {tx.accountLabel} · {fmtDate(tx.postedAt)}
                  </p>
                </div>
                <div className="text-right">
                  <Amount value={tx.amount} sign={tx.kind === "ENTRADA" ? "+" : "-"} />
                  {tx.runningBalance !== null && (
                    <p className="mt-0.5 text-[11px] font-semibold text-muted">Bal. {tx.runningBalance.toLocaleString("es-DO", { maximumFractionDigits: 0 })}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          {/* Paginación */}
          <nav aria-label="Paginación de movimientos" className="flex items-center justify-between gap-4">
            <button type="button" onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={safePage === 1} className="btn btn-outline btn-sm disabled:pointer-events-none disabled:opacity-40">
              Anterior
            </button>
            <span className="text-[13px] font-bold text-muted">
              Página {safePage} de {totalPages}
            </span>
            <button type="button" onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={safePage === totalPages} className="btn btn-outline btn-sm disabled:pointer-events-none disabled:opacity-40">
              Siguiente
            </button>
          </nav>
        </>
      )}
    </div>
  );
}
