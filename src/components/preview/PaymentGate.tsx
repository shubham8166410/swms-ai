'use client';

import { useState } from 'react';

interface PaymentGateProps {
  swmsId: string;
  isPaid: boolean;
  cancelled?: boolean;
}

export function PaymentGate({ swmsId, isPaid, cancelled = false }: PaymentGateProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ swmsId }),
      });

      const data = await response.json();

      if (!response.ok) throw new Error(data.error || 'Checkout failed');
      if (data.alreadyPaid) { window.location.reload(); return; }
      if (data.url) window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred. Please try again.');
      setLoading(false);
    }
  };

  if (isPaid) {
    return (
      <div className="bg-white border border-stone-200 rounded-xl p-5 text-center">
        <div className="w-10 h-10 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-3">
          <svg className="w-5 h-5 text-emerald-700" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
        <h3 className="font-medium text-stone-900 mb-1">Payment confirmed</h3>
        <p className="text-sm text-stone-500 mb-4">Your SWMS is ready to download.</p>
        <a
          href={`/api/generate-pdf?swmsId=${swmsId}`}
          className="flex items-center justify-center gap-2 w-full bg-teal-700 hover:bg-teal-800 text-white font-medium py-2.5 rounded-lg transition-colors text-sm"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3M3 17v1a2 2 0 002 2h14a2 2 0 002-2v-1" />
          </svg>
          Download PDF
        </a>
        <p className="text-xs text-stone-400 mt-2.5">Re-download anytime from this page.</p>
      </div>
    );
  }

  return (
    <div className="bg-white border border-stone-200 rounded-xl p-5">
      <div className="text-center mb-5">
        <div className="flex items-baseline justify-center gap-1.5 mb-0.5">
          <span className="text-4xl font-semibold text-stone-900">$7</span>
          <span className="text-stone-500 text-sm">AUD</span>
        </div>
        <p className="text-stone-500 text-sm">Professional SWMS PDF</p>
      </div>

      <ul className="text-sm text-stone-600 space-y-2 mb-5">
        {[
          'Professional A4 PDF layout',
          'State-specific WHS legislation',
          'Hazard tables + HRCW checklist',
          'Signature rows included',
          'Re-download anytime',
        ].map((f) => (
          <li key={f} className="flex items-center gap-2.5">
            <span className="w-4 h-4 rounded-md bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center text-[10px] flex-shrink-0">
              ✓
            </span>
            {f}
          </li>
        ))}
      </ul>

      {cancelled && !error && (
        <div className="text-xs text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mb-4 text-center">
          Payment cancelled. Try again below.
        </div>
      )}

      {error && (
        <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2 mb-4 text-center">
          {error}
        </div>
      )}

      <button
        onClick={handleCheckout}
        disabled={loading}
        className="w-full bg-teal-700 hover:bg-teal-800 disabled:opacity-50 disabled:cursor-not-allowed text-white font-medium py-3 rounded-lg transition-colors flex items-center justify-center gap-2 text-sm"
      >
        {loading ? (
          <>
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Redirecting…
          </>
        ) : (
          'Pay $7 AUD & Download'
        )}
      </button>

      <p className="text-xs text-stone-400 text-center mt-3">Secure payment via Stripe · No subscription</p>
    </div>
  );
}
