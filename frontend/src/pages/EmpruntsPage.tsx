import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus,
  Search,
  Undo2,
  ArrowLeftRight,
  TriangleAlert,
  BookMarked,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Skeleton } from '@/components/ui/Skeleton';
import { Segmented } from '@/components/ui/Segmented';
import { CreateEmpruntModal } from '@/components/emprunts/CreateEmpruntModal';
import { ReturnEmpruntDialog } from '@/components/emprunts/ReturnEmpruntDialog';
import { EmpruntStatusBadge } from '@/components/emprunts/EmpruntStatusBadge';
import { matchesFilter, type EmpruntFilter } from '@/components/emprunts/empruntStatus';
import { useEmprunts } from '@/features/emprunts/emprunts.api';
import { useAuth } from '@/features/auth/AuthContext';
import { useDebounce } from '@/hooks/useDebounce';
import { extractErrorMessage } from '@/lib/api';
import { cn, formatDate } from '@/lib/utils';
import type { Emprunt } from '@/types/api';

const FILTERS: { value: EmpruntFilter; label: string }[] = [
  { value: 'all', label: 'Tous' },
  { value: 'en_cours', label: 'En cours' },
  { value: 'en_retard', label: 'En retard' },
  { value: 'retourne', label: 'Retournés' },
];

export function EmpruntsPage() {
  const { hasRole } = useAuth();
  const canManage = hasRole('MANAGER', 'ADMIN');

  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<EmpruntFilter>('all');
  const [createOpen, setCreateOpen] = useState(false);
  const [returning, setReturning] = useState<Emprunt | null>(null);
  const debounced = useDebounce(search, 250);

  const { data, isLoading, isError, error } = useEmprunts();

  const filtered = useMemo(() => {
    const term = debounced.trim().toLowerCase();
    return (data ?? [])
      .filter((e) => matchesFilter(e, filter))
      .filter(
        (e) =>
          !term ||
          e.livreTitre.toLowerCase().includes(term) ||
          e.userUsername.toLowerCase().includes(term),
      )
      .sort((a, b) => b.id - a.id);
  }, [data, filter, debounced]);

  return (
    <div>
      <PageHeader
        eyebrow="Circulation"
        title="Emprunts"
        description="Suivez les prêts en cours, les retours et les retards."
        actions={
          canManage && (
            <Button onClick={() => setCreateOpen(true)}>
              <Plus className="h-4 w-4" />
              Nouvel emprunt
            </Button>
          )
        }
      />

      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="sm:max-w-xs sm:flex-1">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un livre, un membre…"
            leftIcon={<Search className="h-[18px] w-[18px]" />}
          />
        </div>
        <Segmented value={filter} onChange={setFilter} options={FILTERS} />
      </div>

      {isError ? (
        <StateCard
          icon={TriangleAlert}
          tone="danger"
          title="Impossible de charger les emprunts"
          message={extractErrorMessage(error)}
        />
      ) : isLoading ? (
        <ListSkeleton />
      ) : filtered.length > 0 ? (
        <Card className="overflow-hidden">
          {/* Desktop */}
          <div className="hidden md:block">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-left">
                  <Th className="pl-5">Ouvrage</Th>
                  <Th>Membre</Th>
                  <Th className="hidden lg:table-cell">Emprunté le</Th>
                  <Th>Retour prévu</Th>
                  <Th>Statut</Th>
                  {canManage && <Th className="pr-5 text-right">Action</Th>}
                </tr>
              </thead>
              <tbody>
                {filtered.map((e, i) => (
                  <motion.tr
                    key={e.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.3) }}
                    className="group border-b border-border/70 last:border-0 transition-colors hover:bg-surface-2/50"
                  >
                    <Td className="pl-5">
                      <p className="font-medium text-ink">{e.livreTitre}</p>
                      {e.notes && (
                        <p className="truncate text-[12px] text-ink-faint">{e.notes}</p>
                      )}
                    </Td>
                    <Td className="text-ink-soft">{e.userUsername}</Td>
                    <Td className="hidden font-tabular text-ink-soft lg:table-cell">
                      {formatDate(e.dateEmprunt)}
                    </Td>
                    <Td className="font-tabular text-ink-soft">
                      {e.statut === 'RETOURNE'
                        ? `Rendu le ${formatDate(e.dateRetourEffective)}`
                        : formatDate(e.dateRetourPrevue)}
                    </Td>
                    <Td>
                      <EmpruntStatusBadge emprunt={e} />
                    </Td>
                    {canManage && (
                      <Td className="pr-5 text-right">
                        {e.statut !== 'RETOURNE' ? (
                          <Button variant="secondary" size="sm" onClick={() => setReturning(e)}>
                            <Undo2 className="h-4 w-4" />
                            Retour
                          </Button>
                        ) : (
                          <span className="text-[12.5px] text-ink-faint">{e.etatAuRetour ?? '—'}</span>
                        )}
                      </Td>
                    )}
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile */}
          <div className="divide-y divide-border md:hidden">
            {filtered.map((e) => (
              <div key={e.id} className="flex items-start gap-3 p-4">
                <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                  <BookMarked className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-ink">{e.livreTitre}</p>
                  <p className="text-[12.5px] text-ink-faint">{e.userUsername}</p>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <EmpruntStatusBadge emprunt={e} />
                    <span className="text-[12px] text-ink-faint">
                      {e.statut === 'RETOURNE'
                        ? `Rendu le ${formatDate(e.dateRetourEffective)}`
                        : `À rendre le ${formatDate(e.dateRetourPrevue)}`}
                    </span>
                  </div>
                  {canManage && e.statut !== 'RETOURNE' && (
                    <Button
                      variant="secondary"
                      size="sm"
                      className="mt-3"
                      onClick={() => setReturning(e)}
                    >
                      <Undo2 className="h-4 w-4" />
                      Enregistrer le retour
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      ) : (
        <StateCard
          icon={ArrowLeftRight}
          tone="accent"
          title={data && data.length > 0 ? 'Aucun résultat' : 'Aucun emprunt'}
          message={
            data && data.length > 0
              ? 'Aucun emprunt ne correspond à ce filtre.'
              : 'Les emprunts apparaîtront ici dès le premier prêt enregistré.'
          }
          action={
            canManage && (!data || data.length === 0) ? (
              <Button size="sm" onClick={() => setCreateOpen(true)}>
                <Plus className="h-4 w-4" />
                Nouvel emprunt
              </Button>
            ) : undefined
          }
        />
      )}

      <CreateEmpruntModal open={createOpen} onClose={() => setCreateOpen(false)} />
      <ReturnEmpruntDialog emprunt={returning} onClose={() => setReturning(null)} />
    </div>
  );
}

/* ------------------------------- helpers UI ------------------------------- */

function Th({ children, className }: { children?: React.ReactNode; className?: string }) {
  return (
    <th
      className={cn(
        'px-3 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-faint',
        className,
      )}
    >
      {children}
    </th>
  );
}

function Td({ children, className }: { children?: React.ReactNode; className?: string }) {
  return <td className={cn('px-3 py-3.5 align-middle text-[14px]', className)}>{children}</td>;
}

function StateCard({
  icon: Icon,
  tone,
  title,
  message,
  action,
}: {
  icon: typeof ArrowLeftRight;
  tone: 'accent' | 'danger';
  title: string;
  message: string;
  action?: React.ReactNode;
}) {
  return (
    <Card>
      <CardBody className="flex flex-col items-center gap-4 py-16 text-center">
        <span
          className={cn(
            'grid h-14 w-14 place-items-center rounded-2xl',
            tone === 'danger'
              ? 'bg-danger-soft text-danger'
              : 'border border-accent-line bg-accent-soft text-accent',
          )}
        >
          <Icon className="h-6 w-6" />
        </span>
        <div className="max-w-sm">
          <h3 className="font-serif text-lg font-semibold text-ink">{title}</h3>
          <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">{message}</p>
        </div>
        {action}
      </CardBody>
    </Card>
  );
}

function ListSkeleton() {
  return (
    <Card className="overflow-hidden">
      <div className="divide-y divide-border">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4">
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-52" />
              <Skeleton className="h-3 w-32" />
            </div>
            <Skeleton className="hidden h-3 w-24 lg:block" />
            <Skeleton className="h-6 w-20 rounded-full" />
            <Skeleton className="h-8 w-20 rounded-lg" />
          </div>
        ))}
      </div>
    </Card>
  );
}
