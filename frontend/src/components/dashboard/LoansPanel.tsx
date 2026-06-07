import { Cell, Pie, PieChart, ResponsiveContainer } from 'recharts';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { Card, CardBody, CardHeader, CardTitle } from '@/components/ui/Card';
import { formatNumber } from '@/lib/utils';

interface Props {
  enCours: number;
  enRetard: number;
}

export function LoansPanel({ enCours, enRetard }: Props) {
  const aTemps = Math.max(enCours - enRetard, 0);
  const data = [
    { name: 'À temps', value: aTemps, color: 'var(--accent)' },
    { name: 'En retard', value: enRetard, color: 'var(--danger)' },
  ];
  const hasData = enCours > 0;
  const retardRate = hasData ? Math.round((enRetard / enCours) * 100) : 0;

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>État des emprunts</CardTitle>
      </CardHeader>
      <CardBody className="flex items-center gap-5">
        <div className="relative h-[136px] w-[136px] shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={hasData ? data : [{ name: 'Aucun', value: 1, color: 'var(--surface-2)' }]}
                dataKey="value"
                innerRadius={48}
                outerRadius={64}
                startAngle={90}
                endAngle={-270}
                paddingAngle={hasData && enRetard > 0 ? 3 : 0}
                strokeWidth={0}
              >
                {(hasData ? data : [{ color: 'var(--surface-2)' }]).map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-serif text-2xl font-semibold text-ink font-tabular">
              {formatNumber(enCours)}
            </span>
            <span className="text-[11px] text-ink-faint">en cours</span>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-3">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-[18px] w-[18px] text-accent" />
            <div>
              <p className="text-[13px] font-medium text-ink">{formatNumber(aTemps)} à temps</p>
              <p className="text-[11.5px] text-ink-faint">dans les délais</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-[18px] w-[18px] text-danger" />
            <div>
              <p className="text-[13px] font-medium text-ink">
                {formatNumber(enRetard)} en retard
              </p>
              <p className="text-[11.5px] text-ink-faint">{retardRate}% des emprunts</p>
            </div>
          </div>
        </div>
      </CardBody>
    </Card>
  );
}
