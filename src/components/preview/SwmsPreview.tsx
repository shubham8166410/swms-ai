import type { SwmsDocument } from '@/types/swms';
import { SwmsSection } from './SwmsSection';
import { HazardTable } from './HazardTable';
import { HrcwChecklist } from './HrcwChecklist';

interface SwmsPreviewProps {
  swms: SwmsDocument;
}

export function SwmsPreview({ swms }: SwmsPreviewProps) {
  return (
    <div className="text-sm">
      {/* Document header */}
      <div className="bg-orange-500 text-white rounded-xl p-5 mb-6">
        <h2 className="text-xl font-bold mb-1">{swms.metadata.jobTitle}</h2>
        <p className="text-orange-100 text-sm">{swms.metadata.whsLegislation}</p>
        <div className="flex flex-wrap gap-4 mt-3 text-sm">
          <span>📅 {swms.metadata.date}</span>
          <span>📍 {swms.scopeOfWork.location}</span>
          <span>🏛️ {swms.metadata.state}</span>
        </div>
      </div>

      {/* Scope */}
      <SwmsSection title="Scope of Work">
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase mb-1">Description</p>
            <p className="text-gray-700">{swms.scopeOfWork.description}</p>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-400 uppercase mb-1">Duration</p>
            <p className="text-gray-700">{swms.scopeOfWork.duration}</p>
          </div>
        </div>
      </SwmsSection>

      {/* Persons */}
      <SwmsSection title="Persons Conducting Work">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-500 uppercase">Role</th>
              <th className="border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-500 uppercase">Qualifications</th>
            </tr>
          </thead>
          <tbody>
            {swms.personsCondutingWork.map((person, idx) => (
              <tr key={idx} className={idx % 2 === 0 ? '' : 'bg-gray-50'}>
                <td className="border border-gray-200 px-3 py-2 font-medium">{person.role}</td>
                <td className="border border-gray-200 px-3 py-2 text-gray-600">
                  {person.qualifications.join(', ') || 'N/A'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </SwmsSection>

      {/* Plant & Equipment */}
      {swms.plantAndEquipment.length > 0 && (
        <SwmsSection title="Plant &amp; Equipment">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-500 uppercase">Item</th>
                <th className="border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-500 uppercase">Risk Controls</th>
              </tr>
            </thead>
            <tbody>
              {swms.plantAndEquipment.map((item, idx) => (
                <tr key={idx} className={idx % 2 === 0 ? '' : 'bg-gray-50'}>
                  <td className="border border-gray-200 px-3 py-2 font-medium">{item.name}</td>
                  <td className="border border-gray-200 px-3 py-2 text-gray-600">{item.riskControls}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </SwmsSection>
      )}

      {/* Work Steps */}
      <SwmsSection title="Work Steps, Hazards &amp; Controls">
        {swms.workSteps.map((step) => (
          <HazardTable key={step.stepNumber} step={step} />
        ))}
      </SwmsSection>

      {/* HRCW */}
      <SwmsSection title="High Risk Construction Work (HRCW) Checklist">
        <HrcwChecklist categories={swms.hrcwChecklist} />
      </SwmsSection>

      {/* Disclaimer */}
      <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-xl text-xs text-yellow-800">
        <strong>Important:</strong> This SWMS was generated with AI assistance. A competent person must review and approve this document before use on site. This document does not substitute for professional WHS advice.
      </div>
    </div>
  );
}
