import { ReactNode } from 'react';

interface ChatMessageProps {
  type: 'bot' | 'user';
  children: ReactNode;
  animate?: boolean;
}

export function ChatMessage({ type, children, animate = true }: ChatMessageProps) {
  if (type === 'bot') {
    return (
      <div className={`flex items-end gap-2.5 ${animate ? 'animate-fade-in-up' : ''}`}>
        {/* Bot avatar */}
        <div className="flex-shrink-0 w-7 h-7 rounded-full bg-teal-700 flex items-center justify-center text-white text-[10px] font-semibold">
          AI
        </div>
        {/* Bubble */}
        <div className="max-w-[85%] bg-white border border-stone-200 rounded-2xl rounded-bl-sm px-4 py-3 text-stone-800 text-sm leading-relaxed">
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className={`flex items-end justify-end gap-2.5 ${animate ? 'animate-fade-in-up' : ''}`}>
      {/* Bubble */}
      <div className="max-w-[85%] bg-teal-700 rounded-2xl rounded-br-sm px-4 py-3 text-white text-sm leading-relaxed">
        {children}
      </div>
      {/* User avatar */}
      <div className="flex-shrink-0 w-7 h-7 rounded-full bg-stone-200 flex items-center justify-center text-stone-600 text-[10px] font-semibold">
        You
      </div>
    </div>
  );
}
