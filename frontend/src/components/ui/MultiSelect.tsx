import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, ChevronDown, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export interface Option {
  value: number;
  label: string;
}

interface MultiSelectProps {
  options: Option[];
  value: number[];
  onChange: (value: number[]) => void;
  placeholder?: string;
  emptyLabel?: string;
}

export function MultiSelect({
  options,
  value,
  onChange,
  placeholder = 'Sélectionner…',
  emptyLabel = 'Aucune option',
}: MultiSelectProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const selected = options.filter((o) => value.includes(o.value));

  const toggle = (val: number) => {
    onChange(value.includes(val) ? value.filter((v) => v !== val) : [...value, val]);
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className={cn(
          'flex min-h-11 w-full items-center gap-2 rounded-lg border bg-surface px-3 py-1.5 text-left transition-all duration-200',
          open
            ? 'border-accent ring-4 ring-accent/12'
            : 'border-border hover:border-border-strong',
        )}
      >
        <div className="flex flex-1 flex-wrap gap-1.5">
          {selected.length === 0 ? (
            <span className="py-1 text-[15px] text-ink-faint/80">{placeholder}</span>
          ) : (
            selected.map((o) => (
              <span
                key={o.value}
                className="inline-flex items-center gap-1 rounded-md border border-accent-line bg-accent-soft py-0.5 pl-2 pr-1 text-[12.5px] font-medium text-accent-hover"
              >
                {o.label}
                <span
                  role="button"
                  tabIndex={-1}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggle(o.value);
                  }}
                  className="grid h-4 w-4 place-items-center rounded hover:bg-accent/15"
                >
                  <X className="h-3 w-3" />
                </span>
              </span>
            ))
          )}
        </div>
        <ChevronDown
          className={cn(
            'h-4 w-4 shrink-0 text-ink-faint transition-transform duration-200',
            open && 'rotate-180',
          )}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
            className="absolute z-20 mt-1.5 max-h-60 w-full overflow-auto rounded-lg border border-border bg-elevated p-1 shadow-lift"
          >
            {options.length === 0 ? (
              <p className="px-3 py-2 text-[13px] text-ink-faint">{emptyLabel}</p>
            ) : (
              options.map((o) => {
                const active = value.includes(o.value);
                return (
                  <button
                    key={o.value}
                    type="button"
                    onClick={() => toggle(o.value)}
                    className={cn(
                      'flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-[14px] transition-colors',
                      active ? 'bg-accent-soft text-accent-hover' : 'text-ink hover:bg-surface-2',
                    )}
                  >
                    {o.label}
                    {active && <Check className="h-4 w-4" />}
                  </button>
                );
              })
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
