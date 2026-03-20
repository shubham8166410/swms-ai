import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { stripe } from '@/lib/stripe';
import { prisma } from '@/lib/prisma';

const CheckoutRequestSchema = z.object({
  swmsId: z.string().uuid('Invalid SWMS ID'),
});

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const validation = CheckoutRequestSchema.safeParse(body);
  if (!validation.success) {
    return NextResponse.json({ error: 'Invalid request', details: validation.error.issues }, { status: 400 });
  }

  const { swmsId } = validation.data;

  const record = await prisma.swmsDocument.findUnique({ where: { id: swmsId } });
  if (!record) {
    return NextResponse.json({ error: 'SWMS not found' }, { status: 404 });
  }

  if (record.paidAt) {
    // Already paid — return download URL directly
    return NextResponse.json({
      alreadyPaid: true,
      downloadUrl: `/api/generate-pdf?swmsId=${swmsId}`,
    });
  }

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;
  if (!baseUrl) {
    return NextResponse.json({ error: 'Server misconfiguration' }, { status: 500 });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [
        {
          price: process.env.STRIPE_PRICE_ID!,
          quantity: 1,
        },
      ],
      success_url: `${baseUrl}/preview/${swmsId}?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/preview/${swmsId}?cancelled=true`,
      metadata: { swmsId },
    });

    await prisma.swmsDocument.update({
      where: { id: swmsId },
      data: { stripeSessionId: session.id },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('[checkout] Stripe error:', error instanceof Error ? error.message : 'Unknown');
    return NextResponse.json({ error: 'Failed to create checkout session' }, { status: 500 });
  }
}
