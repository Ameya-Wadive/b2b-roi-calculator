import { brandConfig } from '@/config/brandConfig';

/** Indian grouping for ₹, western grouping otherwise */
function localeFor(symbol: string): string {
  return symbol === '₹' ? 'en-IN' : 'en-US';
}

export function formatCurrency(value: number): string {
  const locale = localeFor(brandConfig.currencySymbol);
  const rounded = Math.round(value);
  const sign = rounded < 0 ? '-' : '';
  return `${sign}${brandConfig.currencySymbol}${Math.abs(rounded).toLocaleString(locale)}`;
}

export function formatPercent(value: number, decimals = 1): string {
  return `${value.toFixed(decimals)}%`;
}

export function formatNumber(value: number): string {
  return Math.round(value).toLocaleString(localeFor(brandConfig.currencySymbol));
}
