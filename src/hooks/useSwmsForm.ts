'use client';

import { useState } from 'react';
import type { AustralianState, SwmsDocument } from '@/types/swms';

export type FormStep = 'trade' | 'description' | 'state' | 'address' | 'generating' | 'done';

interface SwmsFormState {
  currentStep: FormStep;
  tradeType: string;
  jobDescription: string;
  state: AustralianState | '';
  siteAddress: string;
  result: { id: string; swms: SwmsDocument } | null;
  error: string | null;
  isGenerating: boolean;
}

const initialState: SwmsFormState = {
  currentStep: 'trade',
  tradeType: '',
  jobDescription: '',
  state: '',
  siteAddress: '',
  result: null,
  error: null,
  isGenerating: false,
};

export function useSwmsForm() {
  const [formState, setFormState] = useState<SwmsFormState>(initialState);

  const setTrade = (tradeType: string) =>
    setFormState((s) => ({ ...s, tradeType, currentStep: 'description' }));

  const setDescription = (jobDescription: string) =>
    setFormState((s) => ({ ...s, jobDescription }));

  const advanceToState = () =>
    setFormState((s) => ({ ...s, currentStep: 'state' }));

  const setAustralianState = (state: AustralianState) =>
    setFormState((s) => ({ ...s, state, currentStep: 'address' }));

  const setSiteAddress = (siteAddress: string) =>
    setFormState((s) => ({ ...s, siteAddress }));

  const goBack = () =>
    setFormState((s) => {
      const prev: Record<FormStep, FormStep | null> = {
        trade: null,
        description: 'trade',
        state: 'description',
        address: 'state',
        generating: 'address',
        done: 'address',
      };
      const target = prev[s.currentStep];
      return target ? { ...s, currentStep: target, error: null } : s;
    });

  const submitForGeneration = async (siteAddress?: string) => {
    const addr = siteAddress ?? formState.siteAddress;
    if (!formState.tradeType || !formState.jobDescription || !formState.state || !addr) {
      setFormState((s) => ({ ...s, error: 'Please complete all steps before generating.' }));
      return;
    }

    setFormState((s) => ({ ...s, currentStep: 'generating', isGenerating: true, error: null }));

    try {
      const response = await fetch('/api/generate-swms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tradeType: formState.tradeType,
          jobDescription: formState.jobDescription,
          state: formState.state,
          siteAddress: addr,
        }),
      });

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(data.error || `Request failed with status ${response.status}`);
      }

      const data = await response.json();
      setFormState((s) => ({
        ...s,
        currentStep: 'done',
        isGenerating: false,
        result: { id: data.id, swms: data.swms },
      }));
    } catch (error) {
      setFormState((s) => ({
        ...s,
        currentStep: 'address',
        isGenerating: false,
        error: error instanceof Error ? error.message : 'Generation failed. Please try again.',
      }));
    }
  };

  const stepNumber: Record<Exclude<FormStep, 'generating' | 'done'>, number> = {
    trade: 1,
    description: 2,
    state: 3,
    address: 4,
  };

  const currentStepNumber =
    formState.currentStep === 'generating' || formState.currentStep === 'done'
      ? 4
      : stepNumber[formState.currentStep];

  return {
    ...formState,
    currentStepNumber,
    setTrade,
    setDescription,
    advanceToState,
    setAustralianState,
    setSiteAddress,
    goBack,
    submitForGeneration,
  };
}
