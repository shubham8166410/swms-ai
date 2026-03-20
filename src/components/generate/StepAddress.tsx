'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';

interface StepAddressProps {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
  onBack: () => void;
  isLoading: boolean;
  error: string | null;
}

export function StepAddress({ value, onChange, onSubmit, onBack, isLoading, error }: StepAddressProps) {
  const [touched, setTouched] = useState(false);
  const isValid = value.trim().length >= 5;

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Site address</h2>
      <p className="text-gray-500 mb-6">
        The job site address will appear in the document header.
      </p>

      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setTouched(true)}
        placeholder="E.g. 42 Smith Street, Parramatta NSW 2150"
        className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 text-base focus:border-orange-500 focus:outline-none mb-2"
        onKeyDown={(e) => e.key === 'Enter' && isValid && !isLoading && onSubmit()}
      />

      {touched && !isValid && (
        <p className="text-sm text-red-500 mb-4">Please enter the site address.</p>
      )}

      {error && (
        <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700 mb-4">
          {error}
        </div>
      )}

      <p className="text-xs text-gray-400 mb-6">
        Generation takes 15–30 seconds. Claude will analyse the job and generate a compliant SWMS.
      </p>

      <div className="flex gap-3">
        <Button variant="ghost" size="lg" onClick={onBack} className="flex-1" disabled={isLoading}>
          ← Back
        </Button>
        <Button
          variant="primary"
          size="lg"
          onClick={onSubmit}
          disabled={!isValid || isLoading}
          loading={isLoading}
          className="flex-[2]"
        >
          {isLoading ? 'Generating SWMS…' : 'Generate SWMS →'}
        </Button>
      </div>
    </div>
  );
}
