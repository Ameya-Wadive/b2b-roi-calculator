import { useMemo, useState } from 'react';
import type { CSSProperties } from 'react';
import { brandConfig } from '@/config/brandConfig';
import { formatCurrency, formatNumber, formatPercent } from '@/lib/format';

interface SliderRowProps {
  label: string;
  helper?: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
  format: 'currency' | 'number' | 'percent';
}

export function SliderRow({
  label,
  helper,
  min,
  max,
  step,
  value,
  onChange,
  format,
}: SliderRowProps) {
  const [draft, setDraft] = useState<string | null>(null);

  const fillPct = useMemo(
    () => ((value - min) / (max - min)) * 100,
    [value, min, max],
  );

  const display =
    format === 'currency'
      ? Math.round(value).toLocaleString('en-US')
      : format === 'percent'
        ? formatPercent(value)
        : formatNumber(value);

  const sliderStyle = { '--fill-pct': `${fillPct}%` } as CSSProperties;

  function commitDraft() {
    if (draft === null) return;
    const parsed = Number(draft.replace(/[^0-9.]/g, ''));
    if (!Number.isNaN(parsed) && parsed >= min && parsed <= max) {
      onChange(Number(parsed.toFixed(step < 1 ? 1 : 0)));
    }
    setDraft(null);
  }

  return (
    <div className="py-4">
      <div className="flex items-center justify-between gap-4">
        <label className="text-sm font-medium text-slate-700">{label}</label>
        <div className="flex items-center rounded-full border border-slate-200/80 bg-slate-50 px-1 py-0.5 transition-all duration-200 focus-within:border-slate-400 focus-within:bg-white focus-within:shadow-sm">
          {format === 'currency' && (
            <span className="pl-2 text-xs font-medium text-slate-400">
              {brandConfig.currencySymbol}
            </span>
          )}
          <input
            type="text"
            inputMode="decimal"
            value={draft ?? display}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commitDraft}
            onKeyDown={(e) => {
              if (e.key === 'Enter') (e.target as HTMLInputElement).blur();
            }}
            className="w-[4.5rem] rounded-full bg-transparent px-1.5 py-0.5 text-right text-xs font-semibold text-slate-900 tabular-nums outline-none"
            aria-label={label}
          />
          {format === 'percent' && (
            <span className="pr-2 text-xs font-medium text-slate-400 tabular-nums">%</span>
          )}
        </div>
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="roi-slider mt-2.5"
        style={sliderStyle}
        aria-label={`${label} slider`}
      />
      <div className="mt-1 flex justify-between text-[10px] font-medium text-slate-400 tabular-nums">
        <span>{format === 'percent' ? formatPercent(min) : format === 'currency' ? formatCurrency(min) : formatNumber(min)}</span>
        <span>{format === 'percent' ? formatPercent(max) : format === 'currency' ? formatCurrency(max) : formatNumber(max)}</span>
      </div>

      {helper && <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{helper}</p>}
    </div>
  );
}
