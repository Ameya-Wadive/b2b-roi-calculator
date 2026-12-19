import { useState } from 'react';
import type { FormEvent } from 'react';
import { CheckCircle2, Mail } from 'lucide-react';

interface LeadForm {
  fullName: string;
  email: string;
  website: string;
}

const emptyForm: LeadForm = { fullName: '', email: '', website: '' };

const storageKey = 'roi-lead-capture';

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function LeadCaptureCard({ snapshotJson }: { snapshotJson: string }) {
  const [form, setForm] = useState<LeadForm>(emptyForm);
  const [errors, setErrors] = useState<Partial<LeadForm>>({});
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const next: Partial<LeadForm> = {};
    if (!form.fullName.trim()) next.fullName = 'Please enter your name.';
    if (!isEmail(form.email)) next.email = 'Enter a valid work email.';
    if (!form.website.trim()) next.website = 'Please add your company website.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const payload = {
      ...form,
      modelSnapshot: JSON.parse(snapshotJson),
      capturedAt: new Date().toISOString(),
    };

    // ----------------------------------------------------------------
    // WEBHOOK / CRM INTEGRATION POINT
    // Replace the localStorage persistence below with your destination:
    //   fetch('https://hooks.your-crm.com/lead', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify(payload),
    //   });
    // The payload already includes the full calculator snapshot
    // (inputs + scenario + results) so any CRM can store the lead
    // with full context.
    // ----------------------------------------------------------------
    try {
      const existing: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
      const list = Array.isArray(existing) ? existing : [];
      list.push(payload);
      localStorage.setItem(storageKey, JSON.stringify(list));
    } catch {
      localStorage.setItem(storageKey, JSON.stringify([payload]));
    }

    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="flex items-start gap-3 rounded-xl border border-slate-200/80 bg-white p-5 shadow-card print-avoid-break">
        <CheckCircle2
          className="mt-0.5 h-5 w-5 shrink-0"
          style={{ color: 'var(--brand-accent)' }}
        />
        <div>
          <p className="text-sm font-semibold text-slate-900">
            Verified — your custom ROI model is on its way.
          </p>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
            We&apos;ve sent the full breakdown for {form.email}. A strategist may reach out
            with tailored next steps.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-slate-200/80 bg-white p-5 shadow-card print-avoid-break">
      <div className="flex items-center gap-2">
        <Mail className="h-4 w-4 text-slate-400" />
        <h3 className="text-sm font-semibold text-slate-900">
          Send This Custom ROI Model to Your Inbox
        </h3>
      </div>
      <form onSubmit={handleSubmit} noValidate className="mt-4 grid grid-cols-1 gap-3">
        <div>
          <input
            type="text"
            placeholder="Full Name"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5"
            aria-label="Full Name"
          />
          {errors.fullName && (
            <p className="mt-1 text-[11px] text-red-600">{errors.fullName}</p>
          )}
        </div>
        <div>
          <input
            type="email"
            placeholder="Work Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5"
            aria-label="Work Email"
          />
          {errors.email && <p className="mt-1 text-[11px] text-red-600">{errors.email}</p>}
        </div>
        <div>
          <input
            type="text"
            placeholder="Company Website"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:border-slate-400 focus:ring-4 focus:ring-slate-900/5"
            aria-label="Company Website"
          />
          {errors.website && (
            <p className="mt-1 text-[11px] text-red-600">{errors.website}</p>
          )}
        </div>
        <button
          type="submit"
          className="w-full rounded-lg px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:opacity-90"
          style={{ backgroundColor: 'var(--brand-primary)' }}
        >
          Send My Model
        </button>
      </form>
    </div>
  );
}
