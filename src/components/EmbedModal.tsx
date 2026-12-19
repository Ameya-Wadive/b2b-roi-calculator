import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';

interface EmbedModalProps {
  open: boolean;
  onClose: () => void;
  snippet: string;
}

export function EmbedModal({ open, onClose, snippet }: EmbedModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) setCopied(false);
  }, [open]);

  if (!open) return null;

  async function copy() {
    try {
      await navigator.clipboard.writeText(snippet);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = snippet;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopied(true);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Embed snippet"
    >
      <div
        className="w-full max-w-lg rounded-2xl border border-slate-200/80 bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-base font-semibold tracking-tight text-slate-900">
              Embed This Calculator
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Paste this snippet anywhere on your site to embed the interactive
              calculator. It runs fully client-side.
            </p>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 transition-colors duration-200 hover:bg-slate-100 hover:text-slate-600"
            aria-label="Close"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <pre className="mt-4 overflow-x-auto rounded-lg bg-slate-50 p-4 text-[11px] leading-relaxed text-slate-700 ring-1 ring-inset ring-slate-200/80">
          <code>{snippet}</code>
        </pre>

        <button
          onClick={copy}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-all duration-200 hover:opacity-90"
          style={{ backgroundColor: 'var(--brand-primary)' }}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" style={{ color: 'var(--brand-accent)' }} />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy Code
            </>
          )}
        </button>
      </div>
    </div>
  );
}
