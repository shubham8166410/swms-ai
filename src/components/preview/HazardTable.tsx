import type { WorkStep, RiskRating } from '@/types/swms';

const RISK_CLASSES: Record<RiskRating, string> = {
  Low: 'bg-green-100 text-green-800',
  Medium: 'bg-yellow-100 text-yellow-800',
  High: 'bg-orange-100 text-orange-800',
  Extreme: 'bg-red-100 text-red-800',
};

interface HazardTableProps {
  step: WorkStep;
}

export function HazardTable({ step }: HazardTableProps) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-2">
        <span className="flex-shrink-0 w-7 h-7 rounded-full bg-orange-500 text-white text-sm font-bold flex items-center justify-center">
          {step.stepNumber}
        </span>
        <div>
          <h4 className="font-semibold text-gray-900">{step.name}</h4>
          <p className="text-sm text-gray-500">{step.description}</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="bg-gray-50 text-left">
              <th className="border border-gray-200 px-3 py-2 font-medium text-gray-600 w-[28%]">Hazard</th>
              <th className="border border-gray-200 px-3 py-2 font-medium text-gray-600 w-[10%]">Risk</th>
              <th className="border border-gray-200 px-3 py-2 font-medium text-gray-600 w-[40%]">Control Measure</th>
              <th className="border border-gray-200 px-3 py-2 font-medium text-gray-600 w-[22%]">Control Type</th>
            </tr>
          </thead>
          <tbody>
            {step.hazards.map((hazard, hIdx) =>
              hazard.controlMeasures.map((control, cIdx) => (
                <tr key={`${hIdx}-${cIdx}`} className="border-b border-gray-100">
                  <td className="border border-gray-200 px-3 py-2 text-gray-700">
                    {cIdx === 0 ? hazard.description : ''}
                  </td>
                  <td className="border border-gray-200 px-3 py-2">
                    {cIdx === 0 && (
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                          RISK_CLASSES[hazard.riskRating] ?? 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {hazard.riskRating}
                      </span>
                    )}
                  </td>
                  <td className="border border-gray-200 px-3 py-2 text-gray-700">{control.measure}</td>
                  <td className="border border-gray-200 px-3 py-2">
                    <span className="text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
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
