import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('@/lib/stripe', () => ({
  stripe: {
    webhooks: {
      constructEvent: vi.fn(),
    },
  },
}));

vi.mock('@/lib/prisma', () => ({
  prisma: {
    swmsDocument: {
      update: vi.fn(),
    },
  },
}));

import { POST } from '@/app/api/webhooks/stripe/route';
import { stripe } from '@/lib/stripe';
import { prisma } from '@/lib/prisma';

const mockConstructEvent = vi.mocked(stripe.webhooks.constructEvent);
const mockPrismaUpdate = vi.mocked(prisma.swmsDocument.update);

function makeWebhookRequest(body: string, signature = 'valid-sig'): Request {
  return new Request('http://localhost/api/webhooks/stripe', {
    method: 'POST',
    headers: { 'stripe-signature': signature, 'Content-Type': 'application/json' },
    body,
  });
}

describe('POST /api/webhooks/stripe', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    process.env.STRIPE_WEBHOOK_SECRET = 'whsec_test';
  });

  it('returns 400 when stripe-signature header is missing', async () => {
    const req = new Request('http://localhost/api/webhooks/stripe', {
      method: 'POST',
      body: '{}',
    });
    const response = await POST(req as never);
    expect(response.status).toBe(400);
  });

  it('returns 400 when signature verification fails', async () => {
    mockConstructEvent.mockImplementation(() => {
      throw new Error('Invalid signature');
    });
    const response = await POST(makeWebhookRequest('{}') as never);
    expect(response.status).toBe(400);
  });

  it('updates DB and returns 200 on checkout.session.completed with valid swmsId', async () => {
    const swmsId = 'aaaaaaaa-1111-2222-3333-444444444444';
    const fakeEvent = {
      type: 'checkout.session.completed',
      data: {
        object: {
          metadata: { swmsId },
          payment_intent: 'pi_test_123',
        },
      },
    };
    mockConstructEvent.mockReturnValue(fakeEvent as never);
    mockPrismaUpdate.mockResolvedValue({} as never);

    const response = await POST(makeWebhookRequest('{}') as never);
    const data = await response.json();

    expect(response.status).toBe(200);
    expect(data.received).toBe(true);
    expect(mockPrismaUpdate).toHaveBeenCalledWith({
      where: { id: swmsId },
      data: expect.objectContaining({ stripePaymentIntentId: 'pi_test_123' }),
    });
  });

  it('returns 400 when checkout.session.completed has no swmsId metadata', async () => {
    const fakeEvent = {
      type: 'checkout.session.completed',
      data: {
        object: { metadata: {}, payment_intent: 'pi_test_123' },
      },
    };
    mockConstructEvent.mockReturnValue(fakeEvent as never);

    const response = await POST(makeWebhookRequest('{}') as never);
    expect(response.status).toBe(400);
  });

  it('returns 200 for unhandled event types without modifying DB', async () => {
    const fakeEvent = {
      type: 'customer.created',
      data: { object: {} },
    };
    mockConstructEvent.mockReturnValue(fakeEvent as never);

    const response = await POST(makeWebhookRequest('{}') as never);
    expect(response.status).toBe(200);
    expect(mockPrismaUpdate).not.toHaveBeenCalled();
  });
});
