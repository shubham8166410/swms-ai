import Link from 'next/link';
import { prisma } from '@/lib/prisma';

interface SuccessPageProps {
  searchParams: Promise<{ swmsId?: string }>;
}

export default async function SuccessPage({ searchParams }: SuccessPageProps) {
  const { swmsId } = await searchParams;

  let jobTitle: string | null = null;
  if (swmsId) {
    const record = await prisma.swmsDocument.findUnique({ where: { id: swmsId } });
    if (record) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      jobTitle = (record.swmsJson as any)?.metadata?.jobTitle ?? null;
    }
  }

  return (
    <div className="min-h-screen bg-canvas-100 flex flex-col items-center justify-center px-5">
      <div className="max-w-md w-full text-center">

        {/* Checkmark */}
        <div className="flex justify-center mb-7 animate-scale-in">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center">
              <svg
                className="w-10 h-10 text-emerald-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="20 6 9 17 4 12" className="animate-draw-check" />
              </svg>
            </div>
            <div className="absolute inset-0 rounded-full border border-emerald-300/40 animate-ping" />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-semibold text-stone-900 mb-1.5">Your SWMS is ready!</h1>
        {jobTitle && (
          <p className="text-teal-700 font-medium mb-3 text-sm">{jobTitle}</p>
        )}
        <p className="text-stone-500 text-sm mb-8 leading-relaxed">
          Payment confirmed. Your SWMS PDF is ready to download, print, and bring to site.
        </p>

        {/* CTAs */}
        {swmsId ? (
          <div className="space-y-2.5">
            <a
              href={`/api/generate-pdf?swmsId=${swmsId}`}
              className="flex items-center justify-center gap-2.5 w-full bg-teal-700 hover:bg-teal-800 text-white font-medium text-base px-8 py-3.5 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download PDF
            </a>

            <a
              href={`/preview/${swmsId}`}
              className="flex items-center justify-center w-full bg-white hover:bg-stone-50 border border-stone-200 text-stone-700 font-medium py-3 rounded-lg transition-colors text-sm"
            >
              View SWMS online
            </a>
          </div>
        ) : (
          <p className="text-stone-500 text-sm">No SWMS ID found. Check your email for a download link.</p>
        )}

        {/* Re-download note */}
        <div className="mt-6 p-4 bg-white border border-stone-200 rounded-xl text-left">
          <p className="text-xs text-stone-500 leading-relaxed">
            <span className="text-stone-700 font-medium">Bookmark this page</span> — your SWMS is saved and
            you can re-download it anytime using this URL. No account needed.
          </p>
        </div>

        <div className="mt-5">
          <Link
            href="/generate"
            className="text-sm text-stone-400 hover:text-teal-700 transition-colors"
          >
            + Generate another SWMS
          </Link>
        </div>

      </div>
    </div>
  );
}
