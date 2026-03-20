import { ReactNode, KeyboardEvent } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  selected?: boolean;
  /** Removes border/bg — use for layout wrapper only */
  bare?: boolean;
}

export function Card({ children, className = '', onClick, selected = false, bare = false }: CardProps) {
  const base = bare
    ? 'rounded-xl transition-colors'
    : 'bg-white border rounded-xl transition-colors';

  const interactive = onClick
    ? 'cursor-pointer hover:border-stone-300 active:bg-stone-50'
    : '';

  const selectedStyle = selected
    ? 'border-teal-700 ring-1 ring-teal-700/20'
    : bare
    ? ''
    : 'border-stone-200';

  const handleKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (onClick && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      onClick();
    }
  };

  return (
    <div
      className={`${base} ${interactive} ${selectedStyle} ${className}`}
      onClick={onClick}
      onKeyDown={onClick ? handleKeyDown : undefined}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {children}
    </div>
  );
}
