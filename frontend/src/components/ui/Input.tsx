import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  leftIcon?: ReactNode;
  rightSlot?: ReactNode;
  invalid?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, leftIcon, rightSlot, invalid, ...props }, ref) => {
    return (
      <div
        className={cn(
          'group flex h-11 items-center gap-2.5 rounded-lg border bg-surface px-3.5 transition-all duration-200',
          'focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/12',
          invalid
            ? 'border-danger focus-within:border-danger focus-within:ring-danger/12'
            : 'border-border hover:border-border-strong',
        )}
      >
        {leftIcon && (
          <span className="flex shrink-0 text-ink-faint transition-colors group-focus-within:text-accent">
            {leftIcon}
          </span>
        )}
        <input
          ref={ref}
          className={cn(
            'w-full bg-transparent text-[15px] text-ink placeholder:text-ink-faint/80 focus:outline-none',
            className,
          )}
          {...props}
        />
        {rightSlot && <span className="flex shrink-0 items-center">{rightSlot}</span>}
      </div>
    );
  },
);
Input.displayName = 'Input';
