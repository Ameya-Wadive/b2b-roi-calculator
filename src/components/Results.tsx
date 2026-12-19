import { ArrowRight, TrendingUp } from 'lucide-react';
import { brandConfig } from '@/config/brandConfig';
import { formatCurrency, formatPercent } from '@/lib/format';
import type { Results } from '@/lib/calculations';

interface BreakdownBarProps {
  results: Results;
}

/**
 * Pure CSS horizontal comparison bar: Current Profit | Agency Cost | Net New Profit
 */
export function BreakdownBar({ results }: BreakdownBarProps) {
  const { currentNetProfit, grossNewProfit } = results;
  const investment = grossNewProfit > 0 ? grossNewProfit - results.netProfitLift : 0;

  const segments = [
    { key: 'current', label: 'Current Profit', value: currentNetProfit, color: '#94a3b8' },
    { key: 'investment', label: 'Agency Cost', value: investment, color: brandConfig.primaryColor },
    { key: 'new', label: 'Net New Profit', value: Math.max(grossNewProfit, 0), color: brandConfig.accentColor },
  ];
  const total = segments.reduce((sum, s) => sum + Math.max(s.value, 0), 0) || 1;

  return (
    <div>
      <div className="flex h-9 w-full overflow-hidden rounded-lg bg-slate-100">
        {segments.map((seg) => {
          const width = (Math.max(seg.value, 0) / total) * 100;
          return (
            <div
              key={seg.key}
              className="h-full transition-all duration-500 ease-out"
              style={{ width: `${width}%`, backgroundColor: seg.color }}
              title={`${seg.label}: ${formatCurrency(seg.value)}`}
            />
          );
        })}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {segments.map((seg) => (
          <div key={seg.key} className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span
                className="h-2 w-2 shrink-0 rounded-full"
                style={{ backgroundColor: seg.color }}
              />
              <span className="truncate text-[11px] font-medium text-slate-500">
                {seg.label}
              </span>
            </div>
            <p className="mt-0.5 text-xs font-semibold text-slate-900 tabular-nums">
              {formatCurrency(seg.value)}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

interface HeroResultsProps {
  results: Results;
  scenarioLabel: string;
}

export function HeroResults({ results, scenarioLabel }: HeroResultsProps) {
  const { netProfitLift, annualizedRoi, paybackDays, currentNetProfit, projectedNetProfit } =
    results;

  const positive = netProfitLift >= 0;

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-card">
      <div className="flex items-center justify-between">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
          Net Monthly Profit Lift
        </p>
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-500 ring-1 ring-inset ring-slate-200/80">
          <TrendingUp className="h-3 w-3" />
          {scenarioLabel} scenario
        </span>
      </div>

      <div className="mt-2 flex flex-wrap items-baseline gap-x-3">
        <p
          className="text-4xl font-bold tracking-tight tabular-nums"
          style={{ color: positive ? brandConfig.accentColor : '#dc2626' }}
        >
          {formatCurrency(netProfitLift)}
          <span className="text-base font-medium text-slate-400"> /mo</span>
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <span
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tabular-nums"
          style={{
            backgroundColor: positive
              ? 'color-mix(in srgb, var(--brand-accent) 10%, white)'
              : '#fef2f2',
            color: positive ? brandConfig.accentColor : '#dc2626',
          }}
        >
          <TrendingUp className="h-3.5 w-3.5" />
          {formatPercent(Math.round(annualizedRoi), 0)} Annualized Net ROI
        </span>
        {paybackDays !== null && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white tabular-nums">
            {Math.ceil(paybackDays)} Days Payback
          </span>
        )}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-slate-50/70 p-3.5 ring-1 ring-inset ring-slate-200/80">
          <p className="text-[11px] font-medium text-slate-400">Current Monthly Net Profit</p>
          <p className="mt-1 text-lg font-semibold text-slate-700 tabular-nums">
            {formatCurrency(currentNetProfit)}
          </p>
        </div>
        <div
          className="rounded-lg p-3.5 ring-1 ring-inset transition-colors duration-200"
          style={{ backgroundColor: 'color-mix(in srgb, var(--brand-accent) 6%, white)' }}
        >
          <p className="text-[11px] font-medium text-slate-400">Projected Monthly Net Profit</p>
          <p className="mt-1 text-lg font-semibold text-slate-900 tabular-nums">
            {formatCurrency(projectedNetProfit)}
          </p>
        </div>
      </div>

      <div className="mt-5">
        <BreakdownBar results={results} />
      </div>
    </div>
  );
}

interface PrimaryCtaProps {
  className?: string;
}

export function PrimaryCta({ className = '' }: PrimaryCtaProps) {
  return (
    <a
      href={brandConfig.ctaUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex w-full items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:opacity-90 hover:shadow-md active:scale-[0.99] ${className}`}
      style={{ backgroundColor: brandConfig.primaryColor }}
    >
      {brandConfig.ctaText}
      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    </a>
  );
}
