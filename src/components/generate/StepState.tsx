'use client';

import { useEffect } from 'react';
import type { AustralianState } from '@/types/swms';
import { AUSTRALIAN_STATES, STATE_INFO } from '@/lib/constants/states';
import { Button } from '@/components/ui/Button';

interface StepStateProps {
  onSelect: (state: AustralianState) => void;
  onBack: () => void;
}

export function StepState({ onSelect, onBack }: StepStateProps) {
  // Try to auto-detect state from browser geolocation
  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&countrycodes=au`
          );
          const data = await response.json();
          const stateCode = data?.address?.state_code?.toUpperCase() as AustralianState;
          if (stateCode && AUSTRALIAN_STATES.includes(stateCode)) {
            onSelect(stateCode);
          }
        } catch {
          // Silent fallback — user picks manually
        }
      },
      () => {
        // Permission denied or unavailable — user picks manually
      },
      { timeout: 5000 }
    );
  }, [onSelect]);

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Which state?</h2>
      <p className="text-gray-500 mb-6">
        WHS legislation varies by state. We&apos;ll reference the correct act for your SWMS.
      </p>

      <div className="grid grid-cols-1 gap-3 mb-6">
        {AUSTRALIAN_STATES.map((state) => (
          <button
            key={state}
            onClick={() => onSelect(state)}
            className="flex items-center justify-between px-5 py-4 rounded-2xl border-2 border-gray-200 bg-white text-left hover:border-orange-400 hover:bg-orange-50 transition-all active:scale-95 min-h-[64px]"
          >
            <div>
              <span className="font-bold text-gray-900 text-lg">{state}</span>
              <span className="ml-3 text-gray-500 text-sm">{STATE_INFO[state].name}</span>
            </div>
            <span className="text-gray-400 text-sm hidden sm:block">{STATE_INFO[state].whsAct.split(' ').slice(0, 4).join(' ')}…</span>
          </button>
        ))}
      </div>

      <Button variant="ghost" size="lg" onClick={onBack} className="w-full">
        ← Back
      </Button>
    </div>
  );
}
