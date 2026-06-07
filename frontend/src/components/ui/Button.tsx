import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost' | 'outline' | 'danger';
type Size = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
}

const base =
  'relative inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium ' +
  'transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] select-none ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/45 focus-visible:ring-offset-2 ' +
  'focus-visible:ring-offset-bg disabled:pointer-events-none disabled:opacity-55 active:scale-[0.98]';

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-accent-ink shadow-soft hover:bg-accent-hover hover:shadow-card',
  secondary:
    'bg-surface-2 text-ink border border-border hover:border-border-strong hover:bg-elevated',
  ghost: 'text-ink-soft hover:bg-surface-2 hover:text-ink',
  outline:
    'border border-border-strong bg-transparent text-ink hover:bg-surface-2',
  danger: 'bg-danger text-white hover:brightness-95 shadow-soft',
};

const sizes: Record<Size, string> = {
  sm: 'h-9 px-3 text-[13px]',
  md: 'h-10 px-4 text-sm',
  lg: 'h-12 px-6 text-[15px]',
  icon: 'h-10 w-10',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', loading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        disabled={disabled || loading}
        {...props}
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        <span className={cn('inline-flex items-center gap-2', loading && 'opacity-90')}>
          {children}
        </span>
      </button>
    );
  },
);
Button.displayName = 'Button';
