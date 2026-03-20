import { ReactNode } from 'react';

interface SwmsSectionProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export function SwmsSection({ title, children, className = '' }: SwmsSectionProps) {
  return (
    <div className={`mb-6 ${className}`}>
      <h3 className="text-sm font-bold text-white bg-orange-500 px-4 py-2 rounded-t-lg uppercase tracking-wide">
        {title}
      </h3>
      <div className="border border-gray-200 border-t-0 rounded-b-lg p-4">{children}</div>
    </div>
  );
}
