import { NextRequest, NextResponse } from 'next/server';
import type Stripe from 'stripe';
import { stripe } from '@/lib/stripe';
import { prisma } from '@/lib/prisma';

// Must NOT parse body — Stripe signature verification requires the raw bytes
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const signature = request.headers.get('stripe-signature');
  if (!signature) {
    return NextResponse.json({ error: 'Missing stripe-signature header' }, { status: 400 });
  }

  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!webhookSecret) {
    return NextResponse.json({ error: 'Webhook secret not configured' }, { status: 500 });
  }

  let event: Stripe.Event;
  try {
    const rawBody = await request.text();
    event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
  } catch (error) {
    console.error('[webhook] Signature verification failed:', error instanceof Error ? error.message : 'Unknown');
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as Stripe.Checkout.Session;
    const swmsId = session.metadata?.swmsId;

    if (!swmsId) {
      console.error('[webhook] checkout.session.completed missing swmsId metadata', session.id);
      return NextResponse.json({ error: 'Missing swmsId in metadata' }, { status: 400 });
    }

    try {
      await prisma.swmsDocument.update({
        where: { id: swmsId },
        data: {
          paidAt: new Date(),
          stripePaymentIntentId: typeof session.payment_intent === 'string'
            ? session.payment_intent
            : null,
        },
      });
    } catch (error) {
      console.error('[webhook] DB update failed for swmsId', swmsId, error);
      return NextResponse.json({ error: 'DB update failed' }, { status: 500 });
    }
  }

  // Return 200 for all handled (and unhandled) events
  return NextResponse.json({ received: true });
}
