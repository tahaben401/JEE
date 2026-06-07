import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface PaginationProps {
  page: number; // index 0-based
  totalPages: number;
  totalElements: number;
  onChange: (page: number) => void;
}

export function Pagination({ page, totalPages, totalElements, onChange }: PaginationProps) {
  if (totalPages <= 1) {
    return (
      <p className="text-[13px] text-ink-faint">
        {totalElements} résultat{totalElements > 1 ? 's' : ''}
      </p>
    );
  }

  return (
    <div className="flex items-center justify-between gap-3">
      <p className="text-[13px] text-ink-faint">
        Page <span className="font-medium text-ink-soft">{page + 1}</span> sur {totalPages}
        <span className="mx-2 text-border-strong">·</span>
        {totalElements} résultats
      </p>
      <div className="flex items-center gap-1.5">
        <PageButton disabled={page === 0} onClick={() => onChange(page - 1)} label="Précédent">
          <ChevronLeft className="h-4 w-4" />
        </PageButton>
        <PageButton disabled={page >= totalPages - 1} onClick={() => onChange(page + 1)} label="Suivant">
          <ChevronRight className="h-4 w-4" />
        </PageButton>
      </div>
    </div>
  );
}

function PageButton({
  children,
  disabled,
  onClick,
  label,
}: {
  children: React.ReactNode;
  disabled?: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className={cn(
        'grid h-9 w-9 place-items-center rounded-lg border border-border text-ink-soft transition-colors',
        'hover:border-border-strong hover:bg-surface-2 disabled:pointer-events-none disabled:opacity-40',
      )}
    >
      {children}
    </button>
  );
}
