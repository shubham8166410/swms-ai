import { describe, it, expect } from 'vitest';
import { SwmsRequestSchema } from '@/lib/schemas/swms-request.schema';

describe('SwmsRequestSchema', () => {
  const validRequest = {
    tradeType: 'electrician',
    jobDescription: 'Rewiring a 3-bedroom house in Parramatta — replacing the switchboard and all circuits.',
    state: 'NSW',
    siteAddress: '42 Smith Street, Parramatta NSW 2150',
  };

  it('accepts a valid request', () => {
    const result = SwmsRequestSchema.safeParse(validRequest);
    expect(result.success).toBe(true);
  });

  it('accepts optional companyName and abn', () => {
    const result = SwmsRequestSchema.safeParse({
      ...validRequest,
      companyName: 'Test Electrical Pty Ltd',
      abn: '12345678901',
    });
    expect(result.success).toBe(true);
  });

  it('rejects a missing tradeType', () => {
    const { tradeType: _, ...rest } = validRequest;
    const result = SwmsRequestSchema.safeParse(rest);
    expect(result.success).toBe(false);
  });

  it('rejects an invalid trade type', () => {
    const result = SwmsRequestSchema.safeParse({ ...validRequest, tradeType: 'astronaut' });
    expect(result.success).toBe(false);
  });

  it('rejects a jobDescription under 20 characters', () => {
    const result = SwmsRequestSchema.safeParse({ ...validRequest, jobDescription: 'Short desc' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].message).toContain('20 characters');
    }
  });

  it('rejects a jobDescription over 2000 characters', () => {
    const result = SwmsRequestSchema.safeParse({
      ...validRequest,
      jobDescription: 'a'.repeat(2001),
    });
    expect(result.success).toBe(false);
  });

  it('rejects an invalid state', () => {
    const result = SwmsRequestSchema.safeParse({ ...validRequest, state: 'TAS' });
    expect(result.success).toBe(false);
  });

  it('accepts all valid states', () => {
    for (const state of ['NSW', 'VIC', 'QLD', 'WA', 'SA'] as const) {
      const result = SwmsRequestSchema.safeParse({ ...validRequest, state });
      expect(result.success).toBe(true);
    }
  });

  it('rejects a siteAddress under 5 characters', () => {
    const result = SwmsRequestSchema.safeParse({ ...validRequest, siteAddress: '123' });
    expect(result.success).toBe(false);
  });

  it('rejects an ABN that is not 11 digits', () => {
    const result = SwmsRequestSchema.safeParse({ ...validRequest, abn: '1234567' });
    expect(result.success).toBe(false);
  });

  it('accepts an ABN with exactly 11 digits', () => {
    const result = SwmsRequestSchema.safeParse({ ...validRequest, abn: '12345678901' });
    expect(result.success).toBe(true);
  });
});
