import { motion } from 'framer-motion';
import { Card, CardBody, CardHeader, CardTitle } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { formatNumber } from '@/lib/utils';

interface Props {
  disponibles: number;
  empruntes: number;
}

export function AvailabilityPanel({ disponibles, empruntes }: Props) {
  const total = Math.max(disponibles + empruntes, 1);
  const pctDispo = Math.round((disponibles / total) * 100);
  const pctEmpr = 100 - pctDispo;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Disponibilité du fonds</CardTitle>
        <Badge tone="accent">{pctDispo}% disponible</Badge>
      </CardHeader>
      <CardBody>
        <div className="flex items-end gap-6">
          <div>
            <p className="font-serif text-[40px] font-semibold leading-none tracking-tight text-ink font-tabular">
              {formatNumber(disponibles)}
            </p>
            <p className="mt-1.5 text-[13px] text-ink-soft">exemplaires en rayon</p>
          </div>
        </div>

        <div className="mt-6 h-3.5 w-full overflow-hidden rounded-full bg-surface-2">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${pctDispo}%` }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="h-full rounded-full bg-accent"
          />
        </div>

        <div className="mt-4 flex items-center justify-between text-[13px]">
          <span className="flex items-center gap-2 text-ink-soft">
            <span className="h-2.5 w-2.5 rounded-full bg-accent" />
            Disponibles · {formatNumber(disponibles)}
          </span>
          <span className="flex items-center gap-2 text-ink-soft">
            <span className="h-2.5 w-2.5 rounded-full bg-surface-2 ring-1 ring-border-strong" />
            En prêt · {formatNumber(empruntes)} ({pctEmpr}%)
          </span>
        </div>
      </CardBody>
    </Card>
  );
}
