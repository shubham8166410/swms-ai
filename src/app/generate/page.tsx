'use client';

import Link from 'next/link';
import { ChatFlow } from '@/components/generate/ChatFlow';

export default function GeneratePage() {
  return (
    <div className="h-screen bg-canvas-100 flex flex-col overflow-hidden">
      {/* Header */}
      <header className="flex-shrink-0 flex items-center justify-between px-4 py-3 bg-white border-b border-stone-200">
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 bg-teal-700 rounded-md flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-semibold">S</span>
          </div>
          <span className="font-medium text-stone-900 tracking-tight">SWMS AI</span>
        </div>

        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm text-stone-500 hover:text-stone-900 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Back
        </Link>
      </header>

      {/* Chat area */}
      <div className="flex-1 overflow-hidden max-w-2xl w-full mx-auto flex flex-col">
        <ChatFlow />
      </div>
    </div>
  );
}
