import { describe, it, expect } from 'vitest';
import { SwmsDocumentSchema } from '@/lib/schemas/swms-document.schema';
import { validSwmsDocument } from '../fixtures/swms.fixture';

describe('SwmsDocumentSchema', () => {
  it('accepts a valid SWMS document', () => {
    const result = SwmsDocumentSchema.safeParse(validSwmsDocument);
    expect(result.success).toBe(true);
  });

  it('rejects a document with fewer than 3 work steps', () => {
    const doc = {
      ...validSwmsDocument,
      workSteps: validSwmsDocument.workSteps.slice(0, 2),
    };
    const result = SwmsDocumentSchema.safeParse(doc);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((i) => i.message.includes('3 work steps'))).toBe(true);
    }
  });

  it('rejects a work step with no hazards', () => {
    const doc = {
      ...validSwmsDocument,
      workSteps: [{ ...validSwmsDocument.workSteps[0], hazards: [] }, ...validSwmsDocument.workSteps.slice(1)],
    };
    const result = SwmsDocumentSchema.safeParse(doc);
    expect(result.success).toBe(false);
  });

  it('rejects a hazard with no control measures', () => {
    const doc = {
      ...validSwmsDocument,
      workSteps: [
        {
          ...validSwmsDocument.workSteps[0],
          hazards: [{ ...validSwmsDocument.workSteps[0].hazards[0], controlMeasures: [] }],
        },
        ...validSwmsDocument.workSteps.slice(1),
      ],
    };
    const result = SwmsDocumentSchema.safeParse(doc);
    expect(result.success).toBe(false);
  });

  it('rejects a document with fewer than 18 HRCW items', () => {
    const doc = {
      ...validSwmsDocument,
      hrcwChecklist: validSwmsDocument.hrcwChecklist.slice(0, 10),
    };
    const result = SwmsDocumentSchema.safeParse(doc);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((i) => i.message.includes('18'))).toBe(true);
    }
  });

  it('rejects a document with more than 18 HRCW items', () => {
    const doc = {
      ...validSwmsDocument,
      hrcwChecklist: [...validSwmsDocument.hrcwChecklist, { id: 19, name: 'Extra', applicable: false }],
    };
    const result = SwmsDocumentSchema.safeParse(doc);
    expect(result.success).toBe(false);
  });

  it('rejects an invalid risk rating', () => {
    const doc = {
      ...validSwmsDocument,
      workSteps: [
        {
          ...validSwmsDocument.workSteps[0],
          hazards: [
            {
              ...validSwmsDocument.workSteps[0].hazards[0],
              riskRating: 'Critical', // invalid
            },
          ],
        },
        ...validSwmsDocument.workSteps.slice(1),
      ],
    };
    const result = SwmsDocumentSchema.safeParse(doc);
    expect(result.success).toBe(false);
  });

  it('rejects an invalid hierarchy of control type', () => {
    const doc = {
      ...validSwmsDocument,
      workSteps: [
        {
          ...validSwmsDocument.workSteps[0],
          hazards: [
            {
              ...validSwmsDocument.workSteps[0].hazards[0],
              controlMeasures: [{ measure: 'Wear helmet', controlType: 'Magic' }],
            },
          ],
        },
        ...validSwmsDocument.workSteps.slice(1),
      ],
    };
    const result = SwmsDocumentSchema.safeParse(doc);
    expect(result.success).toBe(false);
  });

  it('rejects a document missing required metadata fields', () => {
    const { jobTitle: _, ...metaWithoutTitle } = validSwmsDocument.metadata;
    const doc = { ...validSwmsDocument, metadata: metaWithoutTitle };
    const result = SwmsDocumentSchema.safeParse(doc);
    expect(result.success).toBe(false);
  });

  it('rejects a document with no persons conducting work', () => {
    const doc = { ...validSwmsDocument, personsCondutingWork: [] };
    const result = SwmsDocumentSchema.safeParse(doc);
    expect(result.success).toBe(false);
  });
});
