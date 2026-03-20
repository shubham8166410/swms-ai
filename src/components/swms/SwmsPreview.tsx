import type { SwmsDocument, WorkStep, HrcwCategory } from '@/types/swms';
import { RiskBadge } from '@/components/ui/Badge';

// ── Section wrapper ────────────────────────────────────
function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-4">
      <div className="bg-stone-50 border border-stone-200 rounded-t-xl px-4 py-2.5">
        <h3 className="text-xs font-semibold text-stone-500 uppercase tracking-widest">{title}</h3>
      </div>
      <div className="bg-white border border-stone-200 border-t-0 rounded-b-xl p-4">
        {children}
      </div>
    </div>
  );
}

// ── Hazard table for one work step ─────────────────────
function StepHazards({ step }: { step: WorkStep }) {
  return (
    <div className="mb-5 last:mb-0">
      <div className="flex items-start gap-3 mb-3">
        <span className="flex-shrink-0 w-5 h-5 rounded-md bg-teal-700 text-white text-[10px] font-semibold flex items-center justify-center mt-0.5">
          {step.stepNumber}
        </span>
        <div>
          <p className="font-medium text-stone-900 text-sm">{step.name}</p>
          <p className="text-xs text-stone-500 mt-0.5">{step.description}</p>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-stone-200">
        <table className="w-full text-xs min-w-[500px]">
          <thead>
            <tr className="bg-stone-50 border-b border-stone-200">
              <th className="text-left px-3 py-2 text-stone-500 font-medium w-[28%]">Hazard</th>
              <th className="text-left px-3 py-2 text-stone-500 font-medium w-[10%]">Risk</th>
              <th className="text-left px-3 py-2 text-stone-500 font-medium w-[40%]">Control Measure</th>
              <th className="text-left px-3 py-2 text-stone-500 font-medium w-[22%]">Type</th>
            </tr>
          </thead>
          <tbody>
            {step.hazards.map((hazard, hIdx) =>
              hazard.controlMeasures.map((control, cIdx) => (
                <tr
                  key={`${hIdx}-${cIdx}`}
                  className="border-b border-stone-100 last:border-0 hover:bg-stone-50 transition-colors"
                >
                  <td className="px-3 py-2 text-stone-700 align-top">
                    {cIdx === 0 ? hazard.description : ''}
                  </td>
                  <td className="px-3 py-2 align-top">
                    {cIdx === 0 && <RiskBadge rating={hazard.riskRating} />}
                  </td>
                  <td className="px-3 py-2 text-stone-700 align-top">{control.measure}</td>
                  <td className="px-3 py-2 align-top">
                    <span className="inline-block px-2 py-0.5 rounded bg-stone-100 text-stone-500 text-[10px] border border-stone-200">
                      {control.controlType}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ── HRCW checklist ─────────────────────────────────────
function HrcwList({ categories }: { categories: HrcwCategory[] }) {
  const applicable = categories.filter((c) => c.applicable);

  return (
    <div>
      {applicable.length > 0 && (
        <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-sm font-medium text-amber-800 mb-1">
            {applicable.length} HRCW {applicable.length === 1 ? 'category' : 'categories'} identified
          </p>
          <ul className="text-xs text-amber-700 list-disc list-inside space-y-0.5">
            {applicable.map((c) => (
              <li key={c.id}>{c.name}{c.details ? ` — ${c.details}` : ''}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className={`flex items-start gap-2 p-2 rounded-lg text-xs border ${
              cat.applicable
                ? 'bg-teal-50 border-teal-200'
                : 'bg-stone-50 border-stone-200'
            }`}
          >
            <span className={`mt-0.5 flex-shrink-0 font-semibold text-xs ${cat.applicable ? 'text-teal-700' : 'text-stone-400'}`}>
              {cat.applicable ? '✓' : '○'}
            </span>
            <span className={cat.applicable ? 'text-stone-800 font-medium' : 'text-stone-400'}>
              {cat.id}. {cat.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main SwmsPreview ───────────────────────────────────
interface SwmsPreviewProps {
  swms: SwmsDocument;
}

export function SwmsPreview({ swms }: SwmsPreviewProps) {
  return (
    <div className="text-sm">
      {/* Document header */}
      <div className="bg-teal-700 rounded-xl p-5 mb-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-teal-200 text-xs font-medium uppercase tracking-wider mb-1">
              Safe Work Method Statement
            </p>
            <h2 className="text-lg font-semibold text-white leading-tight mb-1.5">
              {swms.metadata.jobTitle}
            </h2>
            <p className="text-teal-200 text-xs">{swms.metadata.whsLegislation}</p>
          </div>
          <span className="flex-shrink-0 bg-white/20 text-white text-xs font-medium px-2.5 py-1 rounded-md">
            {swms.metadata.state}
          </span>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-1 mt-4 text-xs text-teal-200">
          <span>📅 {swms.metadata.date}</span>
          <span>📍 {swms.scopeOfWork.location}</span>
          <span>⏱ {swms.scopeOfWork.duration}</span>
        </div>
      </div>

      {/* Scope */}
      <Section title="Scope of Work">
        <div className="grid sm:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-xs text-stone-500 uppercase tracking-wide font-medium mb-1">Description</p>
            <p className="text-stone-700">{swms.scopeOfWork.description}</p>
          </div>
          <div>
            <p className="text-xs text-stone-500 uppercase tracking-wide font-medium mb-1">Duration</p>
            <p className="text-stone-700">{swms.scopeOfWork.duration}</p>
          </div>
        </div>
      </Section>

      {/* Persons */}
      <Section title="Persons Conducting Work">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-b border-stone-200">
              <th className="text-left pb-2 text-stone-500 font-medium w-[35%]">Role</th>
              <th className="text-left pb-2 text-stone-500 font-medium">Qualifications / Licences</th>
            </tr>
          </thead>
          <tbody>
            {swms.personsCondutingWork.map((p, i) => (
              <tr key={i} className="border-b border-stone-100 last:border-0">
                <td className="py-2 pr-3 text-stone-800 font-medium">{p.role}</td>
                <td className="py-2 text-stone-600">{p.qualifications.join(', ') || 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      {/* Plant & Equipment */}
      {swms.plantAndEquipment.length > 0 && (
        <Section title="Plant &amp; Equipment">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-stone-200">
                <th className="text-left pb-2 text-stone-500 font-medium w-[35%]">Item</th>
                <th className="text-left pb-2 text-stone-500 font-medium">Risk Controls</th>
              </tr>
            </thead>
            <tbody>
              {swms.plantAndEquipment.map((item, i) => (
                <tr key={i} className="border-b border-stone-100 last:border-0">
                  <td className="py-2 pr-3 text-stone-800 font-medium">{item.name}</td>
                  <td className="py-2 text-stone-600">{item.riskControls}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>
      )}

      {/* Work Steps */}
      <Section title="Work Steps, Hazards &amp; Controls">
        {swms.workSteps.map((step) => (
          <StepHazards key={step.stepNumber} step={step} />
        ))}
      </Section>

      {/* HRCW */}
      <Section title="HRCW Checklist">
        <HrcwList categories={swms.hrcwChecklist} />
      </Section>

      {/* Disclaimer */}
      <div className="mt-4 p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 leading-relaxed">
        <strong className="font-medium">Important:</strong> This SWMS was generated with AI assistance.
        A competent person must review and approve this document before use on site.
      </div>
    </div>
  );
}
