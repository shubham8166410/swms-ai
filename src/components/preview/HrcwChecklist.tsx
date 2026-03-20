import type { HrcwCategory } from '@/types/swms';

interface HrcwChecklistProps {
  categories: HrcwCategory[];
}

export function HrcwChecklist({ categories }: HrcwChecklistProps) {
  const applicable = categories.filter((c) => c.applicable);

  return (
    <div>
      {applicable.length > 0 && (
        <div className="mb-4 p-3 bg-orange-50 border border-orange-200 rounded-lg">
          <p className="text-sm font-semibold text-orange-800 mb-1">
            {applicable.length} HRCW categor{applicable.length === 1 ? 'y' : 'ies'} identified
          </p>
          <ul className="text-sm text-orange-700 list-disc list-inside">
            {applicable.map((c) => (
              <li key={c.id}>{c.name}{c.details ? ` — ${c.details}` : ''}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {categories.map((cat) => (
          <div
            key={cat.id}
            className={`flex items-start gap-2 p-2 rounded-lg text-sm ${
              cat.applicable ? 'bg-orange-50' : 'bg-gray-50'
            }`}
          >
            <span className={`mt-0.5 flex-shrink-0 ${cat.applicable ? 'text-orange-500' : 'text-gray-300'}`}>
              {cat.applicable ? '✓' : '○'}
            </span>
            <span className={cat.applicable ? 'text-gray-900 font-medium' : 'text-gray-400'}>
              {cat.id}. {cat.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
