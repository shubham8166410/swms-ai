import Link from 'next/link';
import { TRADES } from '@/lib/constants/trades';
import { AUSTRALIAN_STATES, STATE_INFO } from '@/lib/constants/states';

export default function LandingPage() {
  return (
    <div className="flex flex-col text-stone-900">

      {/* ── NAV ── */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-stone-200 px-5 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-teal-700 rounded-md flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-semibold">S</span>
          </div>
          <span className="font-semibold text-stone-900 tracking-tight">SWMS AI</span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:block text-sm text-stone-500">$7 per document</span>
          <Link
            href="/generate"
            className="bg-teal-700 hover:bg-teal-800 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Create SWMS
          </Link>
        </div>
      </nav>

      {/* ── HERO ── */}
      <section className="px-5 pt-16 pb-20 bg-canvas-100">
        <div className="max-w-3xl mx-auto text-center">
          {/* Trust badge */}
          <div className="inline-flex items-center gap-2 bg-teal-50 border border-teal-200 text-teal-700 text-xs font-medium px-3.5 py-1.5 rounded-full mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-600" />
            WHS Compliant · NSW · VIC · QLD · WA · SA
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight text-stone-900 mb-5">
            Your SWMS,{' '}
            <span className="text-teal-700">ready in 60 seconds.</span>
          </h1>

          <p className="text-lg text-stone-600 max-w-xl mx-auto mb-10 leading-relaxed">
            Describe the job in plain English. Claude generates a WHS-compliant Safe Work Method
            Statement tailored to your trade, state, and site.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/generate"
              className="bg-teal-700 hover:bg-teal-800 active:brightness-90 text-white text-base font-medium px-8 py-3.5 rounded-lg transition-colors w-full sm:w-auto"
            >
              Create my SWMS →
            </Link>
            <span className="text-stone-500 text-sm">$7 AUD · No subscription · Pay to download</span>
          </div>
        </div>
      </section>

      {/* ── STATS STRIP ── */}
      <div className="bg-white border-y border-stone-200 px-5 py-5">
        <div className="max-w-3xl mx-auto flex flex-wrap justify-center gap-x-10 gap-y-3">
          {[
            { stat: '18', label: 'HRCW categories checked' },
            { stat: '5',  label: 'Australian states covered' },
            { stat: '$7', label: 'Flat fee, no subscription' },
            { stat: '60s', label: 'Average generation time' },
          ].map(({ stat, label }) => (
            <div key={label} className="flex items-baseline gap-2">
              <span className="text-xl font-semibold text-teal-700">{stat}</span>
              <span className="text-sm text-stone-500">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── HOW IT WORKS ── */}
      <section className="px-5 py-16 bg-canvas-100">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl font-semibold text-stone-900 mb-2">How it works</h2>
            <p className="text-stone-500 text-sm">Three steps from phone to printed SWMS.</p>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                n: '01',
                title: 'Describe the job',
                body: "Tell us your trade, what you're doing, the state, and the site address. Plain English — no forms to fill out.",
                icon: '💬',
              },
              {
                n: '02',
                title: 'AI generates your SWMS',
                body: 'Claude analyses your job and creates a compliant SWMS — hazard tables, control measures, HRCW checklist, all done.',
                icon: '📋',
              },
              {
                n: '03',
                title: 'Pay $7, download PDF',
                body: 'Professional PDF, print it, sign it, bring it to site. Job done.',
                icon: '📄',
              },
            ].map(({ n, title, body, icon }) => (
              <div
                key={n}
                className="bg-white border border-stone-200 rounded-xl p-5 relative overflow-hidden hover:border-stone-300 transition-colors"
              >
                <div className="absolute top-4 right-4 text-stone-200 font-semibold text-3xl select-none tabular-nums">
                  {n}
                </div>
                <div className="text-2xl mb-3">{icon}</div>
                <h3 className="font-medium text-stone-900 mb-1.5">{title}</h3>
                <p className="text-stone-500 text-sm leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRADES GRID ── */}
      <section className="px-5 py-14 bg-white border-t border-stone-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-stone-900 mb-2">Every trade covered</h2>
            <p className="text-stone-500 text-sm">SWMS generated for the specific hazards of your trade.</p>
          </div>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
            {TRADES.filter((t) => t.id !== 'other').map((trade) => (
              <Link
                key={trade.id}
                href="/generate"
                className="flex flex-col items-center gap-1.5 p-3.5 rounded-xl bg-white border border-stone-200 hover:border-teal-300 hover:bg-teal-50 transition-all group"
              >
                <span className="text-xl group-hover:scale-105 transition-transform">{trade.emoji}</span>
                <span className="text-xs text-stone-500 group-hover:text-teal-700 text-center leading-tight transition-colors">{trade.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHS BY STATE ── */}
      <section className="px-5 py-14 bg-canvas-100 border-t border-stone-200">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-stone-900 mb-2">Correct legislation, every state</h2>
            <p className="text-stone-500 text-sm">Your SWMS cites the exact WHS Act and Regulations for your state.</p>
          </div>
          <div className="grid sm:grid-cols-5 gap-2.5">
            {AUSTRALIAN_STATES.map((state) => (
              <div
                key={state}
                className="bg-white border border-stone-200 rounded-xl p-4 text-center"
              >
                <div className="text-base font-semibold text-teal-700 mb-1">{state}</div>
                <div className="text-xs text-stone-500 leading-tight">{STATE_INFO[state].name}</div>
                <div className="mt-1.5 text-[10px] text-stone-400 leading-tight">
                  {STATE_INFO[state].whsAct.split(' ').slice(-1)[0]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section className="px-5 py-16 bg-white border-t border-stone-200">
        <div className="max-w-sm mx-auto">
          <div className="bg-white border border-stone-200 rounded-xl p-8 text-center">
            <div className="inline-block bg-teal-50 text-teal-700 text-xs font-medium px-3 py-1 rounded-full mb-5 border border-teal-200">
              Simple pricing
            </div>
            <div className="flex items-baseline justify-center gap-1.5 mb-1">
              <span className="text-5xl font-semibold text-stone-900">$7</span>
              <span className="text-stone-500 text-sm">AUD</span>
            </div>
            <p className="text-stone-500 text-sm mb-7">Per document. No subscription.</p>

            <ul className="text-left text-sm text-stone-600 space-y-3 mb-7">
              {[
                'Professional A4 PDF layout',
                'State-specific WHS legislation cited',
                'All 18 HRCW categories assessed',
                'Hierarchy of controls for every hazard',
                'Signature rows for site sign-off',
                'Re-download anytime via your link',
              ].map((f) => (
                <li key={f} className="flex items-center gap-2.5">
                  <span className="w-4 h-4 rounded-md bg-teal-50 border border-teal-200 text-teal-700 flex items-center justify-center text-[10px] flex-shrink-0">
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <Link
              href="/generate"
              className="block bg-teal-700 hover:bg-teal-800 text-white font-medium text-base px-8 py-3 rounded-lg transition-colors"
            >
              Create my SWMS
            </Link>
            <p className="text-xs text-stone-400 mt-3">Secure payment via Stripe</p>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-canvas-100 border-t border-stone-200 px-5 py-8">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-5 h-5 bg-teal-700 rounded flex items-center justify-center">
                <span className="text-white text-[10px] font-semibold">S</span>
              </div>
              <span className="font-medium text-stone-900 text-sm">SWMS AI</span>
            </div>
            <p className="text-xs text-stone-500 max-w-xs leading-relaxed">
              AI-assisted SWMS generation. A competent person must review all documents before use on site.
              Not a substitute for professional WHS advice.
            </p>
          </div>
          <div className="flex flex-col gap-1 text-xs text-stone-500">
            <Link href="/generate" className="hover:text-teal-700 transition-colors">Create SWMS</Link>
            <a href="mailto:hello@swmsai.com.au" className="hover:text-teal-700 transition-colors">Contact</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
