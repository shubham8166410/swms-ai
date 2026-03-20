import { NextRequest, NextResponse } from 'next/server';
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { renderToBuffer } = require('@react-pdf/renderer');
import { createElement } from 'react';
import { prisma } from '@/lib/prisma';
import { SwmsPdfDocument } from '@/components/pdf/SwmsPdfDocument';
import type { SwmsDocument } from '@/types/swms';

export const maxDuration = 60;

export async function GET(request: NextRequest) {
  const swmsId = request.nextUrl.searchParams.get('swmsId');

  if (!swmsId) {
    return NextResponse.json({ error: 'swmsId is required' }, { status: 400 });
  }

  const record = await prisma.swmsDocument.findUnique({ where: { id: swmsId } });

  if (!record) {
    return NextResponse.json({ error: 'SWMS not found' }, { status: 404 });
  }

  if (!record.paidAt) {
    return NextResponse.json({ error: 'Payment required to download PDF' }, { status: 402 });
  }

  try {
    const swms = record.swmsJson as unknown as SwmsDocument;
    // renderToBuffer requires @react-pdf/renderer's own React element type;
    // we require() it to avoid TS DOM/renderer type conflicts at the call site.
    const buffer: Buffer = await renderToBuffer(createElement(SwmsPdfDocument, { swms }));

    await prisma.swmsDocument.update({
      where: { id: swmsId },
      data: { downloadCount: { increment: 1 } },
    });

    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="SWMS-${swmsId.slice(0, 8)}.pdf"`,
        'Content-Length': String(buffer.byteLength),
        'Cache-Control': 'no-store',
      },
    });
  } catch (error) {
    console.error('[generate-pdf] Error:', error instanceof Error ? error.message : 'Unknown error');
    return NextResponse.json({ error: 'PDF generation failed' }, { status: 500 });
  }
}
