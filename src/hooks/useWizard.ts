import { useState } from 'react';
import type { WizardState } from '../types/wizard';

export const useWizard = () => {
  const [state, setState] = useState<WizardState>({
    currentStep: 1,
    formula: null,
    city: null,
    profile: null,
    priority: null,
  });

  const nextStep = () => setState(prev => ({ ...prev, currentStep: prev.currentStep + 1 }));
  const prevStep = () => setState(prev => ({ ...prev, currentStep: prev.currentStep - 1 }));
  const setStep = (step: number) => setState(prev => ({ ...prev, currentStep: step }));
  
  const updateData = (data: Partial<WizardState>) => {
    setState(prev => ({ ...prev, ...data }));
  };

  return {
    ...state,
    nextStep,
    prevStep,
    setStep,
    updateData,
  };
};
