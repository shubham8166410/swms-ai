import { z } from 'zod';
import { AUSTRALIAN_STATES } from '@/lib/constants/states';

const RiskRatingSchema = z.enum(['Low', 'Medium', 'High', 'Extreme']);

const HierarchyOfControlSchema = z.enum([
  'Elimination',
  'Substitution',
  'Isolation',
  'Engineering',
  'Administrative',
  'PPE',
]);

const ControlMeasureSchema = z.object({
  measure: z.string().min(1),
  controlType: HierarchyOfControlSchema,
});

const HazardSchema = z.object({
  description: z.string().min(1),
  riskRating: RiskRatingSchema,
  controlMeasures: z
    .array(ControlMeasureSchema)
    .min(1, 'Each hazard must have at least one control measure'),
});

const WorkStepSchema = z.object({
  stepNumber: z.number().int().positive(),
  name: z.string().min(1),
  description: z.string().min(1),
  hazards: z.array(HazardSchema).min(1, 'Each work step must have at least one hazard'),
});

const HrcwCategorySchema = z.object({
  id: z.number().int().min(1).max(18),
  name: z.string().min(1),
  applicable: z.boolean(),
  details: z.string().optional(),
});

const PersonConductingWorkSchema = z.object({
  role: z.string().min(1),
  qualifications: z.array(z.string()),
});

const PlantEquipmentItemSchema = z.object({
  name: z.string().min(1),
  riskControls: z.string().min(1),
});

const SignatureRowSchema = z.object({
  role: z.string().min(1),
  name: z.string(),
  date: z.string(),
});

const SwmsMetadataSchema = z.object({
  jobTitle: z.string().min(1),
  companyName: z.string(),
  abn: z.string().optional(),
  date: z.string().min(1),
  state: z.enum(AUSTRALIAN_STATES as [string, ...string[]] as ['NSW', 'VIC', 'QLD', 'WA', 'SA']),
  whsLegislation: z.string().min(1),
});

const ScopeOfWorkSchema = z.object({
  description: z.string().min(1),
  location: z.string().min(1),
  duration: z.string(),
});

export const SwmsDocumentSchema = z.object({
  metadata: SwmsMetadataSchema,
  scopeOfWork: ScopeOfWorkSchema,
  personsCondutingWork: z.array(PersonConductingWorkSchema).min(1),
  plantAndEquipment: z.array(PlantEquipmentItemSchema),
  workSteps: z
    .array(WorkStepSchema)
    .min(3, 'SWMS must have at least 3 work steps'),
  hrcwChecklist: z
    .array(HrcwCategorySchema)
    .length(18, 'HRCW checklist must contain exactly 18 categories'),
  signatures: z.array(SignatureRowSchema).min(1),
});

export type SwmsDocumentValidated = z.infer<typeof SwmsDocumentSchema>;
