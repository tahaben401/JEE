import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCountUp } from '@/hooks/useCountUp';
import { formatNumber } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface StatTileProps {
  label: string;
  value: number;
  icon: LucideIcon;
  hint?: string;
  tone?: 'default' | 'accent' | 'danger';
  index?: number;
}

const toneRing: Record<NonNullable<StatTileProps['tone']>, string> = {
  default: 'text-ink-soft bg-surface-2',
  accent: 'text-accent bg-accent-soft',
  danger: 'text-danger bg-danger-soft',
};

export function StatTile({
  label,
  value,
  icon: Icon,
  hint,
  tone = 'default',
  index = 0,
}: StatTileProps) {
  const animated = useCountUp(value);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden rounded-xl border border-border bg-surface p-5 shadow-soft transition-shadow duration-300 hover:shadow-card"
    >
      <div className="flex items-start justify-between">
        <span className="text-[12.5px] font-medium uppercase tracking-[0.1em] text-ink-faint">
          {label}
        </span>
        <span className={cn('grid h-9 w-9 place-items-center rounded-lg', toneRing[tone])}>
          <Icon className="h-[18px] w-[18px]" />
        </span>
      </div>

      <div className="mt-4 font-serif text-[34px] font-semibold leading-none tracking-tight text-ink font-tabular">
        {formatNumber(animated)}
      </div>

      {hint && <p className="mt-2 text-[12.5px] text-ink-soft">{hint}</p>}

      <span
        className="pointer-events-none absolute -right-6 -top-6 h-20 w-20 rounded-full bg-accent/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        aria-hidden="true"
      />
    </motion.div>
  );
}
