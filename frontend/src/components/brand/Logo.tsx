import { cn } from '@/lib/utils';

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

/** Monogramme "livre ouvert" + wordmark éditorial. */
export function Logo({ className, showWordmark = true }: LogoProps) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark className="h-8 w-8 shrink-0" />
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="font-serif text-[17px] font-semibold tracking-tight text-ink">
            Bibliothèque
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-ink-faint">
            ENSAM
          </span>
        </span>
      )}
    </span>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="var(--accent)" />
      <path
        d="M8.5 9.25h6.25a2.5 2.5 0 0 1 2.5 2.5v11.5a2.25 2.25 0 0 0-2.25-2.25H8.5a.5.5 0 0 1-.5-.5V9.75a.5.5 0 0 1 .5-.5Z"
        fill="var(--accent-ink)"
      />
      <path
        d="M23.5 9.25h-6.25a2.5 2.5 0 0 0-2.5 2.5v11.5a2.25 2.25 0 0 1 2.25-2.25H23.5a.5.5 0 0 0 .5-.5V9.75a.5.5 0 0 0-.5-.5Z"
        fill="var(--accent-ink)"
        fillOpacity="0.68"
      />
    </svg>
  );
}
