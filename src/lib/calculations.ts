export interface CalculatorInputs {
  monthlyTraffic: number;
  leadConversionRate: number; // percent, e.g. 1.5
  closeRate: number; // percent, e.g. 20
  ltv: number;
  grossMargin: number; // percent, e.g. 65
  monthlyInvestment: number;
}

export interface Scenario {
  id: string;
  label: string;
  lift: number; // fractional conversion-rate lift, e.g. 0.5 => +50%
}

export const scenarios: Scenario[] = [
  { id: 'conservative', label: 'Conservative', lift: 0.25 },
  { id: 'expected', label: 'Expected', lift: 0.5 },
  { id: 'aggressive', label: 'Aggressive', lift: 1.0 },
];

export interface Results {
  currentLeads: number;
  currentCustomers: number;
  currentNetProfit: number;
  projectedLeads: number;
  projectedCustomers: number;
  projectedNetProfit: number;
  /** Net Monthly Profit Lift = projected net − current net − investment */
  netProfitLift: number;
  grossNewProfit: number; // projected net − current net, before investment
  annualizedRoi: number; // percent
  paybackDays: number | null;
}

export function calculate(inputs: CalculatorInputs, scenario: Scenario): Results {
  const margin = inputs.grossMargin / 100;

  const currentLeads = inputs.monthlyTraffic * (inputs.leadConversionRate / 100);
  const currentCustomers = currentLeads * (inputs.closeRate / 100);
  const currentNetProfit = currentCustomers * inputs.ltv * margin;

  const projectedLeads = currentLeads * (1 + scenario.lift);
  const projectedCustomers = projectedLeads * (inputs.closeRate / 100);
  const projectedNetProfit = projectedCustomers * inputs.ltv * margin;

  const grossNewProfit = projectedNetProfit - currentNetProfit;
  const netProfitLift = grossNewProfit - inputs.monthlyInvestment;

  const annualizedRoi =
    inputs.monthlyInvestment > 0 ? (netProfitLift / inputs.monthlyInvestment) * 100 : 0;

  const paybackDays =
    grossNewProfit > 0 ? (inputs.monthlyInvestment / grossNewProfit) * 30.44 : null;

  return {
    currentLeads,
    currentCustomers,
    currentNetProfit,
    projectedLeads,
    projectedCustomers,
    projectedNetProfit,
    netProfitLift,
    grossNewProfit,
    annualizedRoi,
    paybackDays,
  };
}
