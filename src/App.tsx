import { useEffect, useMemo, useState } from 'react';
import { FileText, Code2, Sparkles } from 'lucide-react';
import { brandConfig } from '@/config/brandConfig';
import { calculate, scenarios } from '@/lib/calculations';
import type { CalculatorInputs } from '@/lib/calculations';
import { formatCurrency, formatPercent } from '@/lib/format';
import { SliderRow } from '@/components/SliderRow';
import { HeroResults, PrimaryCta } from '@/components/Results';
import { LeadCaptureCard } from '@/components/LeadCaptureCard';
import { EmbedModal } from '@/components/EmbedModal';

const defaultInputs: CalculatorInputs = {
  monthlyTraffic: 15000,
  leadConversionRate: 1.5,
  closeRate: 20,
  ltv: 4000,
  grossMargin: 65,
  monthlyInvestment: 3000,
};

export default function App() {
  const [inputs, setInputs] = useState<CalculatorInputs>(defaultInputs);
  const [scenarioId, setScenarioId] = useState('expected');
  const [embedOpen, setEmbedOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--brand-primary', brandConfig.primaryColor);
    root.style.setProperty('--brand-accent', brandConfig.accentColor);
  }, []);

  const scenario = scenarios.find((s) => s.id === scenarioId) ?? scenarios[1];
  const results = useMemo(() => calculate(inputs, scenario), [inputs, scenario]);

  const snapshotJson = useMemo(
    () => JSON.stringify({ inputs, scenario: scenario.label, results }),
    [inputs, scenario, results],
  );

  const embedSnippet = `<iframe src="${window.location.origin}${window.location.pathname}" width="100%" height="900" frameborder="0" style="border:0;border-radius:12px" title="${brandConfig.companyName} — ${brandConfig.tagline}" loading="lazy"></iframe>`;

  function update<K extends keyof CalculatorInputs>(key: K, value: CalculatorInputs[K]) {
    setInputs((prev) => ({ ...prev, [key]: value }));
  }

  const currency = brandConfig.currencySymbol;

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900">
      {/* ---------------------------------------------------- Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md print:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-white"
              style={{ backgroundColor: brandConfig.primaryColor }}
            >
              <Sparkles className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold tracking-tight text-slate-900">
                {brandConfig.companyName}
              </p>
              <p className="truncate text-xs text-slate-500">{brandConfig.tagline}</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 sm:px-4 sm:text-sm"
            >
              <FileText className="h-4 w-4" />
              <span className="hidden sm:inline">Export PDF</span>
            </button>
            <button
              onClick={() => setEmbedOpen(true)}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200/80 bg-white px-3 py-2 text-xs font-semibold text-slate-700 shadow-sm transition-all duration-200 hover:border-slate-300 hover:bg-slate-50 sm:px-4 sm:text-sm"
            >
              <Code2 className="h-4 w-4" />
              <span className="hidden sm:inline">Embed Snippet</span>
            </button>
          </div>
        </div>
      </header>

      {/* --------------------------------------------- Print summary */}
      <div className="print-only mx-auto max-w-3xl">
        <p className="text-lg font-bold tracking-tight">{brandConfig.companyName}</p>
        <p className="text-xs text-slate-500">
          {brandConfig.tagline} — Executive Summary ({scenario.label} Scenario)
        </p>

        <div className="mt-5 rounded-lg border border-slate-200 p-4 print-avoid-break">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
            Net Monthly Profit Lift
          </p>
          <p
            className="mt-1 text-3xl font-bold tabular-nums"
            style={{ color: results.netProfitLift >= 0 ? brandConfig.accentColor : '#dc2626' }}
          >
            {formatCurrency(results.netProfitLift)}
          </p>
          <p className="mt-1 text-xs tabular-nums">
            {formatPercent(Math.round(results.annualizedRoi), 0)} Annualized Net ROI
            {results.paybackDays !== null && ` · ${Math.ceil(results.paybackDays)} Days Payback`}
          </p>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-3 text-xs print-avoid-break">
          <div className="rounded-lg border border-slate-200 p-3">
            <p className="font-medium text-slate-500">Current Monthly Net Profit</p>
            <p className="mt-1 text-base font-semibold tabular-nums">
              {formatCurrency(results.currentNetProfit)}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 p-3">
            <p className="font-medium text-slate-500">Projected Monthly Net Profit</p>
            <p className="mt-1 text-base font-semibold tabular-nums">
              {formatCurrency(results.projectedNetProfit)}
            </p>
          </div>
        </div>

        <p className="mt-5 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
          Model Inputs
        </p>
        <table className="mt-1 w-full text-left text-xs">
          <tbody>
            <tr>
              <td className="py-1 pr-6 font-medium text-slate-500">Monthly Traffic</td>
              <td className="py-1 tabular-nums">{inputs.monthlyTraffic.toLocaleString()}</td>
              <td className="py-1 pr-6 font-medium text-slate-500">Lead Conversion Rate</td>
              <td className="py-1 tabular-nums">{formatPercent(inputs.leadConversionRate)}</td>
            </tr>
            <tr>
              <td className="py-1 pr-6 font-medium text-slate-500">Sales Close Rate</td>
              <td className="py-1 tabular-nums">{formatPercent(inputs.closeRate, 0)}</td>
              <td className="py-1 pr-6 font-medium text-slate-500">Avg. Customer LTV</td>
              <td className="py-1 tabular-nums">{formatCurrency(inputs.ltv)}</td>
            </tr>
            <tr>
              <td className="py-1 pr-6 font-medium text-slate-500">Gross Profit Margin</td>
              <td className="py-1 tabular-nums">{formatPercent(inputs.grossMargin, 0)}</td>
              <td className="py-1 pr-6 font-medium text-slate-500">Monthly Investment</td>
              <td className="py-1 tabular-nums">{formatCurrency(inputs.monthlyInvestment)}</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* ------------------------------------------------ Main layout */}
      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-10 print:hidden">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[55fr_45fr] lg:items-start">
          {/* ------------------------------------ Left: inputs */}
          <section className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-card sm:p-8">
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              Model Your Growth Scenario
            </h1>
            <p className="mt-1 text-sm leading-relaxed text-slate-500">
              Adjust the levers below. Every figure updates instantly across the
              executive summary on the right.
            </p>

            <div className="mt-6 divide-y divide-slate-200/80">
              <SliderRow
                label="Monthly Website Traffic"
                min={1000}
                max={200000}
                step={500}
                value={inputs.monthlyTraffic}
                onChange={(v) => update('monthlyTraffic', v)}
                format="number"
              />
              <SliderRow
                label="Current Lead Conversion Rate"
                min={0.2}
                max={10}
                step={0.1}
                value={inputs.leadConversionRate}
                onChange={(v) => update('leadConversionRate', v)}
                format="percent"
              />
              <SliderRow
                label="Sales Close Rate"
                min={5}
                max={60}
                step={1}
                value={inputs.closeRate}
                onChange={(v) => update('closeRate', v)}
                format="percent"
              />
              <SliderRow
                label="Average Customer Lifetime Value (LTV)"
                min={500}
                max={50000}
                step={250}
                value={inputs.ltv}
                onChange={(v) => update('ltv', v)}
                format="currency"
              />
              <SliderRow
                label="Gross Profit Margin"
                helper="Ensures projections reflect true net profit, not inflated top-line revenue."
                min={10}
                max={95}
                step={5}
                value={inputs.grossMargin}
                onChange={(v) => update('grossMargin', v)}
                format="percent"
              />
              <SliderRow
                label={`Monthly Service Investment (${currency} / month)`}
                min={500}
                max={25000}
                step={250}
                value={inputs.monthlyInvestment}
                onChange={(v) => update('monthlyInvestment', v)}
                format="currency"
              />
            </div>
          </section>

          {/* ------------------------------- Right: sticky results */}
          <div className="lg:sticky lg:top-20 flex flex-col gap-5">
            {/* Scenario toggle */}
            <div className="rounded-xl border border-slate-200/80 bg-white p-1.5 shadow-card print-avoid-break">
              <div className="flex flex-wrap items-center justify-center gap-1">
                {scenarios.map((s) => {
                  const active = s.id === scenarioId;
                  return (
                    <button
                      key={s.id}
                      onClick={() => setScenarioId(s.id)}
                      className="inline-flex items-center justify-center gap-1 whitespace-nowrap rounded-lg px-3 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm"
                      style={{
                        backgroundColor: active ? brandConfig.primaryColor : 'transparent',
                        color: active ? '#ffffff' : '#64748b',
                      }}
                      aria-pressed={active}
                    >
                      {s.label}
                      <span className="tabular-nums opacity-70">+{s.lift * 100}%</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <HeroResults results={results} scenarioLabel={scenario.label} />

            <div className="grid grid-cols-2 gap-3 print-avoid-break">
              <MiniStat label="Projected Monthly Leads" value={results.projectedLeads.toFixed(0)} />
              <MiniStat
                label="Projected New Customers / mo"
                value={results.projectedCustomers.toFixed(1)}
              />
            </div>

            <div className="print-avoid-break">
              <PrimaryCta />
            </div>

            <LeadCaptureCard snapshotJson={snapshotJson} />
          </div>
        </div>

        <p className="mt-8 text-center text-[11px] leading-relaxed text-slate-400">
          Projections are directional estimates based on the inputs provided and do not
          constitute a guarantee of results.
        </p>
      </main>

      <EmbedModal open={embedOpen} onClose={() => setEmbedOpen(false)} snippet={embedSnippet} />
    </div>
  );
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-4 shadow-card">
      <p className="text-[11px] font-medium text-slate-400">{label}</p>
      <p className="mt-1 text-base font-semibold text-slate-900 tabular-nums">{value}</p>
    </div>
  );
}
