import { ReactNode } from 'react';

interface Step {
  label: string;
  id: string;
}

interface StepIndicatorProps {
  steps: Step[];
  currentStep: string;
  className?: string;
}

type StepState = 'complete' | 'active' | 'upcoming';

function getStepState(steps: Step[], currentStep: string, stepId: string): StepState {
  const currentIdx = steps.findIndex((s) => s.id === currentStep);
  const thisIdx = steps.findIndex((s) => s.id === stepId);
  if (thisIdx < currentIdx) return 'complete';
  if (thisIdx === currentIdx) return 'active';
  return 'upcoming';
}

const stepStyles: Record<StepState, { circle: string; label: string }> = {
  complete: {
    circle: 'bg-teal-700 border-teal-700 text-white',
    label:  'text-stone-500',
  },
  active: {
    circle: 'bg-white border-teal-700 text-teal-700 ring-4 ring-teal-700/15',
    label:  'text-stone-900 font-medium',
  },
  upcoming: {
    circle: 'bg-white border-stone-300 text-stone-400',
    label:  'text-stone-400',
  },
};

function CheckIcon() {
  return (
    <svg className="w-3 h-3" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <polyline
        points="1.5 6 4.5 9 10.5 3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StepIndicator({ steps, currentStep, className = '' }: StepIndicatorProps) {
  return (
    <nav aria-label="Progress" className={`flex items-center ${className}`}>
      {steps.map((step, i) => {
        const state = getStepState(steps, currentStep, step.id);
        const { circle, label } = stepStyles[state];
        const isLast = i === steps.length - 1;

        return (
          <div key={step.id} className="flex items-center">
            <div className="flex flex-col items-center gap-1.5">
              <div
                className={`w-7 h-7 rounded-full border-2 flex items-center justify-center text-xs font-semibold transition-all ${circle}`}
                aria-current={state === 'active' ? 'step' : undefined}
              >
                {state === 'complete' ? <CheckIcon /> : i + 1}
              </div>
              <span className={`text-[10px] whitespace-nowrap transition-colors ${label}`}>
                {step.label}
              </span>
            </div>
            {!isLast && (
              <div
                className={`h-px w-8 sm:w-12 mx-1 mb-4 transition-colors ${
                  state === 'complete' ? 'bg-teal-300' : 'bg-stone-200'
                }`}
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}

// ── Inline dot variant ─────────────────────────────────

interface InlineStepDotsProps {
  total: number;
  current: number;
  label?: string;
}

export function InlineStepDots({ total, current, label }: InlineStepDotsProps) {
  return (
    <div className="flex items-center gap-2" aria-label={label}>
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className={`rounded-full transition-all ${
            i < current
              ? 'w-2 h-2 bg-teal-600'
              : i === current
              ? 'w-3 h-3 bg-teal-700 ring-2 ring-teal-700/25'
              : 'w-2 h-2 bg-stone-300'
          }`}
        />
      ))}
    </div>
  );
}
