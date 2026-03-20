import { ReactNode } from 'react';

type BadgeVariant =
  | 'default'
  | 'primary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'risk-low'
  | 'risk-medium'
  | 'risk-high'
  | 'risk-extreme';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  default:       'bg-stone-100 text-stone-600 border-stone-200',
  primary:       'bg-teal-50 text-teal-700 border-teal-200',
  success:       'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning:       'bg-amber-50 text-amber-700 border-amber-200',
  danger:        'bg-rose-50 text-rose-700 border-rose-200',
  'risk-low':    'bg-emerald-50 text-emerald-700 border-emerald-200',
  'risk-medium': 'bg-amber-50 text-amber-700 border-amber-200',
  'risk-high':   'bg-orange-50 text-orange-700 border-orange-200',
  'risk-extreme':'bg-rose-50 text-rose-700 border-rose-200',
};

const dotColors: Record<BadgeVariant, string> = {
  default:       'bg-stone-400',
  primary:       'bg-teal-600',
  success:       'bg-emerald-600',
  warning:       'bg-amber-600',
  danger:        'bg-rose-600',
  'risk-low':    'bg-emerald-600',
  'risk-medium': 'bg-amber-600',
  'risk-high':   'bg-orange-600',
  'risk-extreme':'bg-rose-600',
};

export function Badge({ children, variant = 'default', className = '', dot = false }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-xs font-medium border ${variantStyles[variant]} ${className}`}
    >
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${dotColors[variant]}`} />
      )}
      {children}
    </span>
  );
}

// ── Risk rating mapper ─────────────────────────────────

const RISK_VARIANTS: Record<string, BadgeVariant> = {
  low:     'risk-low',
  medium:  'risk-medium',
  high:    'risk-high',
  extreme: 'risk-extreme',
  critical:'risk-extreme',
};

export function RiskBadge({ rating }: { rating: string }) {
  const key = rating.toLowerCase();
  const variant = RISK_VARIANTS[key] ?? 'risk-medium';
  return (
    <Badge variant={variant}>
      {rating.charAt(0).toUpperCase() + rating.slice(1).toLowerCase()}
    </Badge>
  );
}
