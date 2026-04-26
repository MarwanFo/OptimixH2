export type FormulaType = 'simple' | 'vip' | 'advanced';

export interface ProjectProfile {
  type: 'industry' | 'agriculture' | 'energy';
  need: 'low' | 'medium' | 'high';
  budget: number;
}

export interface SimulationResult {
  id: string;
  formula: FormulaType;
  city: string;
  priority: 'cost' | 'co2' | 'balance';
  energyMix: {
    solar: number;
    wind: number;
    grid: number;
    biomass: number;
  };
  metrics: {
    productionCost: number;
    co2Emissions: number;
    stability: number;
  };
}

export interface WizardState {
  currentStep: number;
  formula: FormulaType | null;
  city: string | null;
  profile: ProjectProfile | null;
  priority: string | null;
}
