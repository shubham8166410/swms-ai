import { NextRequest, NextResponse } from 'next/server';
import { SwmsRequestSchema } from '@/lib/schemas/swms-request.schema';
import { generateSwms } from '@/lib/claude';
import { prisma } from '@/lib/prisma';

// Allow up to 60 seconds — SWMS generation can take 15-30s
export const maxDuration = 60;

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 });
  }

  const validation = SwmsRequestSchema.safeParse(body);
  if (!validation.success) {
    return NextResponse.json(
      {
        error: 'Validation failed',
        details: validation.error.issues.map((i) => ({
          field: i.path.join('.'),
          message: i.message,
        })),
      },
      { status: 400 }
    );
  }

  const request_ = validation.data;

  try {
    const swms = await generateSwms(request_);

    const record = await prisma.swmsDocument.create({
      data: {
        tradeType: request_.tradeType,
        state: request_.state,
        siteAddress: request_.siteAddress,
        swmsJson: swms as object,
      },
    });

    return NextResponse.json({ id: record.id, swms });
  } catch (error) {
    console.error('[generate-swms] Error:', error instanceof Error ? error.message : 'Unknown error');
    return NextResponse.json(
      { error: 'Failed to generate SWMS. Please try again.' },
      { status: 500 }
    );
  }
}
