export type AustralianState = 'NSW' | 'VIC' | 'QLD' | 'WA' | 'SA';

export type RiskRating = 'Low' | 'Medium' | 'High' | 'Extreme';

export type HierarchyOfControl =
  | 'Elimination'
  | 'Substitution'
  | 'Isolation'
  | 'Engineering'
  | 'Administrative'
  | 'PPE';

export interface ControlMeasure {
  measure: string;
  controlType: HierarchyOfControl;
}

export interface Hazard {
  description: string;
  riskRating: RiskRating;
  controlMeasures: ControlMeasure[];
}

export interface WorkStep {
  stepNumber: number;
  name: string;
  description: string;
  hazards: Hazard[];
}

export interface HrcwCategory {
  id: number;
  name: string;
  applicable: boolean;
  details?: string;
}

export interface PersonConductingWork {
  role: string;
  qualifications: string[];
}

export interface PlantEquipmentItem {
  name: string;
  riskControls: string;
}

export interface SignatureRow {
  role: string;
  name: string;
  date: string;
}

export interface SwmsDocumentMetadata {
  jobTitle: string;
  companyName: string;
  abn?: string;
  date: string;
  state: AustralianState;
  whsLegislation: string;
}

export interface ScopeOfWork {
  description: string;
  location: string;
  duration: string;
}

export interface SwmsDocument {
  metadata: SwmsDocumentMetadata;
  scopeOfWork: ScopeOfWork;
  personsCondutingWork: PersonConductingWork[];
  plantAndEquipment: PlantEquipmentItem[];
  workSteps: WorkStep[];
  hrcwChecklist: HrcwCategory[];
  signatures: SignatureRow[];
}
