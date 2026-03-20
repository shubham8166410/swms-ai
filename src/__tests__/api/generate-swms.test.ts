import { describe, it, expect, vi, beforeEach } from 'vitest';
import { validSwmsDocument } from '../fixtures/swms.fixture';

// Mock dependencies before importing the route
vi.mock('@/lib/claude', () => ({
  generateSwms: vi.fn(),
}));

vi.mock('@/lib/prisma', () => ({
  prisma: {
    swmsDocument: {
      create: vi.fn(),
    },
  },
}));

import { POST } from '@/app/api/generate-swms/route';
import { generateSwms } from '@/lib/claude';
import { prisma } from '@/lib/prisma';

const mockGenerateSwms = vi.mocked(generateSwms);
const mockPrismaCreate = vi.mocked(prisma.swmsDocument.create);

function makeRequest(body: unknown): Request {
  return new Request('http://localhost/api/generate-swms', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}

const validBody = {
  tradeType: 'electrician',
  jobDescription: 'Rewiring a 3-bedroom house in Parramatta — replacing the switchboard and all circuits.',
  state: 'NSW',
  siteAddress: '42 Smith Street, Parramatta NSW 2150',
};

describe('POST /api/generate-swms', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('returns 200 with SWMS and ID on success', async () => {
    const fakeId = 'aaaaaaaa-1111-2222-3333-444444444444';
    mockGenerateSwms.mockResolvedValue(validSwmsDocument);
    mockPrismaCreate.mockResolvedValue({ id: fakeId } as never);

    const response = await POST(makeRequest(validBody) as never);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.id).toBe(fakeId);
    expect(data.swms).toEqual(validSwmsDocument);
    expect(mockGenerateSwms).toHaveBeenCalledOnce();
  });

  it('returns 400 with validation errors for invalid request body', async () => {
    const response = await POST(makeRequest({ tradeType: 'electrician' }) as never);
    const data = await response.json();

    expect(response.status).toBe(400);
    expect(data.error).toBe('Validation failed');
    expect(data.details).toBeInstanceOf(Array);
    expect(mockGenerateSwms).not.toHaveBeenCalled();
  });

  it('returns 400 for non-JSON body', async () => {
    const req = new Request('http://localhost/api/generate-swms', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: 'not json',
    });
    const response = await POST(req as never);
    expect(response.status).toBe(400);
  });

  it('returns 400 for invalid state', async () => {
    const response = await POST(makeRequest({ ...validBody, state: 'TAS' }) as never);
    expect(response.status).toBe(400);
    expect(mockGenerateSwms).not.toHaveBeenCalled();
  });

  it('returns 500 when Claude throws', async () => {
    mockGenerateSwms.mockRejectedValue(new Error('Claude API error'));

    const response = await POST(makeRequest(validBody) as never);
    const data = await response.json();

    expect(response.status).toBe(500);
    expect(data.error).toBe('Failed to generate SWMS. Please try again.');
  });
});
