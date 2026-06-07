import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Plus,
  Search,
  Pencil,
  Trash2,
  BookMarked,
  TriangleAlert,
  BookOpen,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { Pagination } from '@/components/ui/Pagination';
import { LivreFormModal } from '@/components/livres/LivreFormModal';
import { DeleteLivreDialog } from '@/components/livres/DeleteLivreDialog';
import { useLivres } from '@/features/livres/livres.api';
import { useAuth } from '@/features/auth/AuthContext';
import { useDebounce } from '@/hooks/useDebounce';
import { extractErrorMessage } from '@/lib/api';
import { cn } from '@/lib/utils';
import type { Livre } from '@/types/api';

const PAGE_SIZE = 8;
type AvailabilityFilter = 'all' | 'available';

export function LivresPage() {
  const { hasRole } = useAuth();
  const canWrite = hasRole('MANAGER', 'ADMIN');
  const canDelete = hasRole('ADMIN');

  const [search, setSearch] = useState('');
  const [availability, setAvailability] = useState<AvailabilityFilter>('all');
  const [page, setPage] = useState(0);
  const debouncedSearch = useDebounce(search, 350);

  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Livre | null>(null);
  const [deleting, setDeleting] = useState<Livre | null>(null);

  useEffect(() => {
    setPage(0);
  }, [debouncedSearch, availability]);

  const query = useMemo(
    () => ({
      page,
      size: PAGE_SIZE,
      search: debouncedSearch.trim() || undefined,
      available: availability === 'available' ? true : undefined,
    }),
    [page, debouncedSearch, availability],
  );

  const { data, isLoading, isError, error, isFetching } = useLivres(query);

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };
  const openEdit = (livre: Livre) => {
    setEditing(livre);
    setFormOpen(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Catalogue"
        title="Livres"
        description="Gérez le catalogue, les exemplaires et leurs catégories."
        actions={
          canWrite && (
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4" />
              Ajouter un livre
            </Button>
          )
        }
      />

      {/* Barre d'outils */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="sm:max-w-xs sm:flex-1">
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher un titre, un auteur…"
            leftIcon={<Search className="h-[18px] w-[18px]" />}
          />
        </div>
        <Segmented
          value={availability}
          onChange={setAvailability}
          options={[
            { value: 'all', label: 'Tous' },
            { value: 'available', label: 'Disponibles' },
          ]}
        />
        {isFetching && !isLoading && (
          <span className="hidden text-[12px] text-ink-faint sm:inline">Actualisation…</span>
        )}
      </div>

      {isError ? (
        <StateCard
          icon={TriangleAlert}
          tone="danger"
          title="Impossible de charger les livres"
          message={extractErrorMessage(error)}
        />
      ) : isLoading ? (
        <TableSkeleton />
      ) : data && data.content.length > 0 ? (
        <>
          <Card className="overflow-hidden">
            {/* Desktop : tableau */}
            <div className="hidden md:block">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border text-left">
                    <Th className="pl-5">Ouvrage</Th>
                    <Th className="hidden lg:table-cell">ISBN</Th>
                    <Th className="hidden lg:table-cell">Année</Th>
                    <Th className="hidden xl:table-cell">Catégories</Th>
                    <Th>Disponibilité</Th>
                    {(canWrite || canDelete) && <Th className="pr-5 text-right">Actions</Th>}
                  </tr>
                </thead>
                <tbody>
                  {data.content.map((livre, i) => (
                    <motion.tr
                      key={livre.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.3, delay: i * 0.03 }}
                      className="group border-b border-border/70 last:border-0 transition-colors hover:bg-surface-2/50"
                    >
                      <Td className="pl-5">
                        <p className="font-medium text-ink">{livre.titre}</p>
                        <p className="text-[12.5px] text-ink-faint">{livre.auteur}</p>
                      </Td>
                      <Td className="hidden font-tabular text-ink-soft lg:table-cell">
                        {livre.isbn ?? '—'}
                      </Td>
                      <Td className="hidden font-tabular text-ink-soft lg:table-cell">
                        {livre.anneePublication ?? '—'}
                      </Td>
                      <Td className="hidden xl:table-cell">
                        <CategoryChips livre={livre} />
                      </Td>
                      <Td>
                        <AvailabilityBadge livre={livre} />
                      </Td>
                      {(canWrite || canDelete) && (
                        <Td className="pr-5">
                          <RowActions
                            livre={livre}
                            canWrite={canWrite}
                            canDelete={canDelete}
                            onEdit={openEdit}
                            onDelete={setDeleting}
                          />
                        </Td>
                      )}
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile : cartes */}
            <div className="divide-y divide-border md:hidden">
              {data.content.map((livre) => (
                <div key={livre.id} className="flex items-start gap-3 p-4">
                  <span className="mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent-soft text-accent">
                    <BookMarked className="h-5 w-5" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-ink">{livre.titre}</p>
                    <p className="text-[12.5px] text-ink-faint">{livre.auteur}</p>
                    <div className="mt-2 flex items-center gap-2">
                      <AvailabilityBadge livre={livre} />
                      {livre.anneePublication && (
                        <span className="text-[12px] text-ink-faint">
                          {livre.anneePublication}
                        </span>
                      )}
                    </div>
                  </div>
                  {(canWrite || canDelete) && (
                    <RowActions
                      livre={livre}
                      canWrite={canWrite}
                      canDelete={canDelete}
                      onEdit={openEdit}
                      onDelete={setDeleting}
                    />
                  )}
                </div>
              ))}
            </div>
          </Card>

          <div className="mt-4">
            <Pagination
              page={data.number}
              totalPages={data.totalPages}
              totalElements={data.totalElements}
              onChange={setPage}
            />
          </div>
        </>
      ) : (
        <StateCard
          icon={BookOpen}
          tone="accent"
          title={debouncedSearch ? 'Aucun résultat' : 'Catalogue vide'}
          message={
            debouncedSearch
              ? `Aucun livre ne correspond à « ${debouncedSearch} ».`
              : 'Commencez par ajouter votre premier ouvrage au catalogue.'
          }
          action={
            canWrite && !debouncedSearch ? (
              <Button onClick={openCreate} size="sm">
                <Plus className="h-4 w-4" />
                Ajouter un livre
              </Button>
            ) : undefined
          }
        />
      )}

      <LivreFormModal open={formOpen} onClose={() => setFormOpen(false)} livre={editing} />
      <DeleteLivreDialog livre={deleting} onClose={() => setDeleting(null)} />
    </div>
  );
}

/* ----------------------------- sous-composants ---------------------------- */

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

function AvailabilityBadge({ livre }: { livre: Livre }) {
  if (livre.exemplairesDisponibles === 0) {
    return <Badge tone="danger">Épuisé</Badge>;
  }
  const tone = livre.exemplairesDisponibles < livre.nombreExemplaires ? 'warning' : 'success';
  return (
    <Badge tone={tone}>
      <span className="font-tabular">
        {livre.exemplairesDisponibles}/{livre.nombreExemplaires}
      </span>
      &nbsp;dispo.
    </Badge>
  );
}

function CategoryChips({ livre }: { livre: Livre }) {
  if (livre.categories.length === 0) {
    return <span className="text-[13px] text-ink-faint">—</span>;
  }
  return (
    <div className="flex flex-wrap gap-1">
      {livre.categories.slice(0, 2).map((c) => (
        <span
          key={c.id}
          className="rounded-md border border-border bg-surface-2 px-2 py-0.5 text-[12px] text-ink-soft"
        >
          {c.nom}
        </span>
      ))}
      {livre.categories.length > 2 && (
        <span className="px-1 text-[12px] text-ink-faint">+{livre.categories.length - 2}</span>
      )}
    </div>
  );
}

function RowActions({
  livre,
  canWrite,
  canDelete,
  onEdit,
  onDelete,
}: {
  livre: Livre;
  canWrite: boolean;
  canDelete: boolean;
  onEdit: (l: Livre) => void;
  onDelete: (l: Livre) => void;
}) {
  return (
    <div className="flex items-center justify-end gap-1">
      {canWrite && (
        <button
          type="button"
          onClick={() => onEdit(livre)}
          aria-label="Modifier"
          className="grid h-8 w-8 place-items-center rounded-md text-ink-faint transition-colors hover:bg-surface-2 hover:text-ink"
        >
          <Pencil className="h-4 w-4" />
        </button>
      )}
      {canDelete && (
        <button
          type="button"
          onClick={() => onDelete(livre)}
          aria-label="Supprimer"
          className="grid h-8 w-8 place-items-center rounded-md text-ink-faint transition-colors hover:bg-danger-soft hover:text-danger"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}

function Segmented<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: { value: T; label: string }[];
}) {
  return (
    <div className="inline-flex rounded-lg border border-border bg-surface-2 p-0.5">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={cn(
            'relative rounded-[7px] px-3 py-1.5 text-[13px] font-medium transition-colors',
            value === o.value ? 'text-ink' : 'text-ink-faint hover:text-ink-soft',
          )}
        >
          {value === o.value && (
            <motion.span
              layoutId="seg-active"
              className="absolute inset-0 -z-10 rounded-[7px] border border-border bg-surface shadow-soft"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            />
          )}
          {o.label}
        </button>
      ))}
    </div>
  );
}

function StateCard({
  icon: Icon,
  tone,
  title,
  message,
  action,
}: {
  icon: typeof BookOpen;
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

function TableSkeleton() {
  return (
    <Card className="overflow-hidden">
      <div className="divide-y divide-border">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4">
            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-48" />
              <Skeleton className="h-3 w-28" />
            </div>
            <Skeleton className="hidden h-3 w-24 lg:block" />
            <Skeleton className="h-6 w-24 rounded-full" />
          </div>
        ))}
      </div>
    </Card>
  );
}
