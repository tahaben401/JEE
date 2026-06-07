import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/utils';

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        ref={ref}
        className={cn(
          'min-h-[84px] w-full resize-none rounded-lg border border-border bg-surface px-3.5 py-2.5 text-[15px] text-ink transition-all duration-200',
          'placeholder:text-ink-faint/80 hover:border-border-strong focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/12',
          className,
        )}
        {...props}
      />
    );
  },
);
Textarea.displayName = 'Textarea';
