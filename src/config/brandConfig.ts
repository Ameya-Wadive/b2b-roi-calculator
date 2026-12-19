/**
 * 60-Second Client Rebranding
 * ---------------------------
 * Change the values below and the entire calculator rebrands:
 * colors are applied via CSS custom properties (--brand-primary,
 * --brand-accent) to toggles, sliders, CTAs and badges automatically.
 */
export interface BrandConfig {
  /** Prospect-facing company name shown in the header and print summary */
  companyName: string;
  /** Subtitle shown under the company name */
  tagline: string;
  /** Deep slate default — drives sliders, active toggles, primary CTA */
  primaryColor: string;
  /** Emerald default — drives positive profit lift and ROI badges */
  accentColor: string;
  /** "$" or "₹" — number grouping switches to Indian formatting for ₹ */
  currencySymbol: string;
  /** Label of the primary call-to-action button */
  ctaText: string;
  /** Destination of the primary call-to-action button */
  ctaUrl: string;
}

export const brandConfig: BrandConfig = {
  companyName: 'Apex Growth Partners',
  tagline: 'Interactive Revenue & Payback Estimator',
  primaryColor: '#0F172A',
  accentColor: '#059669',
  currencySymbol: '$',
  ctaText: 'Book Your Custom Strategy Call',
  ctaUrl: 'https://calendly.com',
};
