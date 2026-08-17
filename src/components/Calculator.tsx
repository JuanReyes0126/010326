import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { calculatorConfig as cfg } from "../data/siteConfig";
import { amortize, cx, formatDOP, formatInt } from "../lib/utils";
import { Icon } from "./Icons";

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/**
 * Calculadora de préstamos (amortización francesa).
 * La tasa inicial es configurable en siteConfig.ts y la interfaz
 * permite ajustarla: la tasa oficial se definirá posteriormente.
 */
export function Calculator({ compact = false }: { compact?: boolean }) {
  const [searchParams] = useSearchParams();

  const [amount, setAmount] = useState(() => {
    const q = Number(searchParams.get("monto"));
    return Number.isFinite(q) && q > 0 ? clamp(q, cfg.minAmount, cfg.maxAmount) : cfg.defaultAmount;
  });
  const [rate, setRate] = useState(() => {
    const q = Number(searchParams.get("tasa"));
    return Number.isFinite(q) && q > 0 ? clamp(q, cfg.minRate, cfg.maxRate) : cfg.defaultRate;
  });
  const [months, setMonths] = useState(() => {
    const q = Number(searchParams.get("plazo"));
    return Number.isFinite(q) && q > 0 ? clamp(Math.round(q), cfg.minTermMonths, cfg.maxTermMonths) : cfg.defaultTermMonths;
  });
  const [unit, setUnit] = useState<"meses" | "años">("meses");

  const result = useMemo(() => amortize(amount, rate, months), [amount, rate, months]);
  const principalPct = result.total > 0 ? (amount / result.total) * 100 : 100;

  const termValue = unit === "meses" ? months : months / 12;
  const setTerm = (v: number) => {
    const m = unit === "meses" ? v : Math.round(v * 12);
    setMonths(clamp(Math.round(m), cfg.minTermMonths, cfg.maxTermMonths));
  };

  const fillStyle = (v: number, min: number, max: number) =>
    ({ ["--fill" as string]: `${((v - min) / (max - min)) * 100}%` });

  return (
    <div className="card overflow-hidden rounded-xl">
      {/* Controles */}
      <div className={cx("grid gap-8 p-6 md:p-8", !compact && "lg:grid-cols-[1.15fr_1fr] lg:gap-10")}>
        <div className="space-y-8">
          {/* Monto */}
          <div>
            <div className="flex items-end justify-between gap-4">
              <label htmlFor="calc-monto" className="field-label !mb-0">
                Monto solicitado
              </label>
              <div className="flex items-center gap-1.5 rounded-lg border border-line bg-background px-3 py-1.5">
                <span className="text-xs font-extrabold text-primary">RD$</span>
                <input
                  id="calc-monto"
                  type="number"
                  inputMode="numeric"
                  min={cfg.minAmount}
                  max={cfg.maxAmount}
                  step={cfg.stepAmount}
                  value={amount}
                  onChange={(e) => setAmount(clamp(Number(e.target.value) || cfg.minAmount, cfg.minAmount, cfg.maxAmount))}
                  className="w-28 bg-transparent text-right font-display text-base font-extrabold text-inktext outline-none"
                />
              </div>
            </div>
            <input
              type="range"
              aria-label="Monto solicitado"
              min={cfg.minAmount}
              max={cfg.maxAmount}
              step={cfg.stepAmount}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="mt-4"
              style={fillStyle(amount, cfg.minAmount, cfg.maxAmount)}
            />
            <div className="mt-2 flex justify-between text-xs font-semibold text-muted">
              <span>RD$ {formatInt(cfg.minAmount)}</span>
              <span>RD$ {formatInt(cfg.maxAmount)}</span>
            </div>
          </div>

          {/* Tasa */}
          <div>
            <div className="flex items-end justify-between gap-4">
              <label htmlFor="calc-tasa" className="field-label !mb-0">
                Tasa de interés anual
              </label>
              <div className="flex items-center gap-1.5 rounded-lg border border-line bg-background px-3 py-1.5">
                <input
                  id="calc-tasa"
                  type="number"
                  inputMode="decimal"
                  min={cfg.minRate}
                  max={cfg.maxRate}
                  step={cfg.stepRate}
                  value={rate}
                  onChange={(e) => setRate(clamp(Number(e.target.value) || cfg.minRate, cfg.minRate, cfg.maxRate))}
                  className="w-16 bg-transparent text-right font-display text-base font-extrabold text-inktext outline-none"
                />
                <span className="text-xs font-extrabold text-primary">%</span>
              </div>
            </div>
            <input
              type="range"
              aria-label="Tasa de interés anual"
              min={cfg.minRate}
              max={cfg.maxRate}
              step={cfg.stepRate}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="mt-4"
              style={fillStyle(rate, cfg.minRate, cfg.maxRate)}
            />
            <p className="mt-2 flex items-start gap-1.5 text-xs leading-relaxed text-muted">
              <Icon name="doc" className="mt-0.5 h-3.5 w-3.5 flex-none" />
              Ajusta la tasa según la indicada por la Cooperativa para tu tipo de préstamo.
            </p>
          </div>

          {/* Plazo */}
          <div>
            <div className="flex items-end justify-between gap-4">
              <label htmlFor="calc-plazo" className="field-label !mb-0">
                Plazo
              </label>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 rounded-lg border border-line bg-background px-3 py-1.5">
                  <input
                    id="calc-plazo"
                    type="number"
                    inputMode="numeric"
                    min={unit === "meses" ? cfg.minTermMonths : 1}
                    max={unit === "meses" ? cfg.maxTermMonths : cfg.maxTermMonths / 12}
                    step={1}
                    value={Number.isInteger(termValue) ? termValue : termValue.toFixed(1)}
                    onChange={(e) => setTerm(Number(e.target.value) || 1)}
                    className="w-14 bg-transparent text-right font-display text-base font-extrabold text-inktext outline-none"
                  />
                  <span className="text-xs font-extrabold text-primary">{unit}</span>
                </div>
                <div className="flex rounded-lg border border-line p-0.5" role="group" aria-label="Unidad del plazo">
                  {(["meses", "años"] as const).map((u) => (
                    <button
                      key={u}
                      type="button"
                      aria-pressed={unit === u}
                      onClick={() => setUnit(u)}
                      className={cx(
                        "rounded-md px-3 py-1.5 text-xs font-extrabold capitalize transition-colors",
                        unit === u ? "bg-primary text-white" : "text-muted hover:text-primary"
                      )}
                    >
                      {u}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <input
              type="range"
              aria-label="Plazo en meses"
              min={cfg.minTermMonths}
              max={cfg.maxTermMonths}
              step={3}
              value={months}
              onChange={(e) => setMonths(Number(e.target.value))}
              className="mt-4"
              style={fillStyle(months, cfg.minTermMonths, cfg.maxTermMonths)}
            />
            <div className="mt-2 flex justify-between text-xs font-semibold text-muted">
              <span>{cfg.minTermMonths} meses</span>
              <span>{cfg.maxTermMonths} meses</span>
            </div>
          </div>
        </div>

        {/* Resultados */}
        <div className="noise relative overflow-hidden rounded-xl bg-ink p-6 text-white md:p-8">
          <p className="kicker kicker--light">Resultado estimado</p>
          <div className="mt-6">
            <p className="text-sm font-semibold text-white/60">Cuota mensual estimada</p>
            <p key={result.monthly.toFixed(2)} className="anim-in mt-1 font-display text-4xl font-black tracking-tight text-accent md:text-[2.9rem]" style={{ animationDuration: "0.4s" }}>
              {formatDOP(result.monthly)}
            </p>
          </div>

          <div className="mt-7 space-y-4 border-t border-white/10 pt-6">
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm font-semibold text-white/60">Total pagado</span>
              <span className="font-display text-lg font-extrabold">{formatDOP(result.total)}</span>
            </div>
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-sm font-semibold text-white/60">Intereses estimados</span>
              <span className="font-display text-lg font-extrabold">{formatDOP(result.interest)}</span>
            </div>
          </div>

          {/* Composición del total */}
          <div className="mt-6">
            <div className="flex h-2.5 overflow-hidden rounded-full bg-white/12" role="img" aria-label={`Composición: ${Math.round(principalPct)}% capital, ${Math.round(100 - principalPct)}% intereses`}>
              <span className="bg-accent transition-all duration-500" style={{ width: `${principalPct}%` }} />
              <span className="bg-primary transition-all duration-500" style={{ width: `${100 - principalPct}%` }} />
            </div>
            <div className="mt-3 flex justify-between text-[11px] font-bold uppercase tracking-[0.1em] text-white/50">
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" /> Capital
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-primary" aria-hidden="true" /> Intereses
              </span>
            </div>
          </div>

          <p className="mt-7 rounded-lg bg-white/6 p-3.5 text-xs leading-relaxed text-white/55">
            {cfg.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
