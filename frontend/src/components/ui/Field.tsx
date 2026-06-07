import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function Field({
  label,
  required,
  hint,
  className,
  children,
}: {
  label: string;
  required?: boolean;
  hint?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label className="mb-1.5 flex items-center gap-1 text-[13px] font-medium text-ink">
        {label}
        {required && <span className="text-accent">*</span>}
      </label>
      {children}
      {hint && <p className={cn('mt-1.5 text-[12px] text-ink-faint')}>{hint}</p>}
    </div>
  );
}
