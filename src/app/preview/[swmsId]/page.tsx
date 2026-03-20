import { notFound } from 'next/navigation';
import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import { stripe } from '@/lib/stripe';
import { SwmsPreview } from '@/components/swms/SwmsPreview';
import { PaymentGate } from '@/components/preview/PaymentGate';
import type { SwmsDocument } from '@/types/swms';

interface PreviewPageProps {
  params: Promise<{ swmsId: string }>;
  searchParams: Promise<{ session_id?: string; cancelled?: string }>;
}

export default async function PreviewPage({ params, searchParams }: PreviewPageProps) {
  const { swmsId } = await params;
  const { session_id, cancelled } = await searchParams;

  const record = await prisma.swmsDocument.findUnique({ where: { id: swmsId } });
  if (!record) notFound();

  let isPaid = record.paidAt !== null;

  if (!isPaid && session_id) {
    try {
      const session = await stripe.checkout.sessions.retrieve(session_id);
      if (session.payment_status === 'paid' && session.metadata?.swmsId === swmsId) {
        await prisma.swmsDocument.update({
          where: { id: swmsId },
          data: {
            paidAt: new Date(),
            stripePaymentIntentId:
              typeof session.payment_intent === 'string' ? session.payment_intent : null,
          },
        });
        isPaid = true;
      }
    } catch (error) {
      console.error('[preview] Stripe session check failed:', error);
    }
  }

  const swms = record.swmsJson as unknown as SwmsDocument;

  return (
    <div className="min-h-screen bg-canvas-100">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-white border-b border-stone-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-teal-700 rounded-md flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-semibold">S</span>
          </div>
          <span className="font-medium text-stone-900 tracking-tight">SWMS AI</span>
          <span className="hidden sm:inline text-stone-300 font-light text-lg ml-1">|</span>
          <span className="hidden sm:inline text-stone-500 text-sm">Preview</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-xs text-stone-400 font-mono hidden sm:block">{swmsId.slice(0, 8)}…</span>
          <Link
            href="/generate"
            className="text-xs text-stone-500 hover:text-teal-700 transition-colors border border-stone-200 hover:border-teal-300 px-3 py-1.5 rounded-md"
          >
            + New SWMS
          </Link>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="lg:flex lg:gap-8 lg:items-start">

          {/* Preview panel */}
          <div className="flex-1 min-w-0">
            <SwmsPreview swms={swms} />
          </div>

          {/* Payment panel */}
          <div className="mt-6 lg:mt-0 lg:w-72 lg:flex-shrink-0">
            <div className="lg:sticky lg:top-20">
              <PaymentGate
                swmsId={swmsId}
                isPaid={isPaid}
                cancelled={cancelled === 'true'}
              />
              <div className="mt-3 text-center">
                <Link href="/generate" className="text-xs text-stone-400 hover:text-teal-700 transition-colors">
                  + Generate another SWMS
                </Link>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
