'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

interface StepDescriptionProps {
  value: string;
  onChange: (val: string) => void;
  onNext: () => void;
  onBack: () => void;
  tradeName: string;
}

const MIN_LENGTH = 20;
const MAX_LENGTH = 2000;

export function StepDescription({ value, onChange, onNext, onBack, tradeName }: StepDescriptionProps) {
  const [touched, setTouched] = useState(false);
  const count = value.length;
  const isValid = count >= MIN_LENGTH;

  const placeholder = `Describe the job in plain English. E.g. "Rewiring a 3-bedroom house in Parramatta — replacing the switchboard, running new circuits to all rooms, and installing new power points and light fittings."`;

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Describe the job</h2>
      <p className="text-gray-500 mb-6">
        The more detail you provide about the {tradeName} work, the more accurate your SWMS will be.
      </p>

      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setTouched(true)}
        placeholder={placeholder}
        rows={5}
        maxLength={MAX_LENGTH}
        className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-base focus:border-orange-500 focus:outline-none resize-none"
      />

      <div className="flex justify-between items-center mt-2 mb-6">
        {touched && !isValid ? (
          <p className="text-sm text-red-500">Please enter at least {MIN_LENGTH} characters.</p>
        ) : (
          <span />
        )}
        <span className={`text-sm ${count > MAX_LENGTH * 0.9 ? 'text-orange-500' : 'text-gray-400'}`}>
          {count}/{MAX_LENGTH}
        </span>
      </div>

      <div className="flex gap-3">
        <Button variant="ghost" size="lg" onClick={onBack} className="flex-1">
          ← Back
        </Button>
        <Button
          variant="primary"
          size="lg"
          onClick={onNext}
          disabled={!isValid}
          className="flex-[2]"
        >
          Next →
        </Button>
      </div>
    </div>
  );
}
