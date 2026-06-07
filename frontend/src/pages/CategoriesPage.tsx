import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Pencil, Trash2, Tags, TriangleAlert } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { CategorieFormModal } from '@/components/categories/CategorieFormModal';
import { DeleteCategorieDialog } from '@/components/categories/DeleteCategorieDialog';
import { useCategories } from '@/features/categories/categories.api';
import { useAuth } from '@/features/auth/AuthContext';
import { extractErrorMessage } from '@/lib/api';
import type { Categorie } from '@/types/api';

export function CategoriesPage() {
  const { hasRole } = useAuth();
  const canWrite = hasRole('MANAGER', 'ADMIN');
  const canDelete = hasRole('ADMIN');

  const { data, isLoading, isError, error } = useCategories();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Categorie | null>(null);
  const [deleting, setDeleting] = useState<Categorie | null>(null);

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  return (
    <div>
      <PageHeader
        eyebrow="Organisation"
        title="Catégories"
        description="Structurez le fonds documentaire par thématiques."
        actions={
          canWrite && (
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4" />
              Ajouter une catégorie
            </Button>
          )
        }
      />

      {isError ? (
        <Card>
          <CardBody className="flex flex-col items-center gap-4 py-16 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-danger-soft text-danger">
              <TriangleAlert className="h-6 w-6" />
            </span>
            <div className="max-w-sm">
              <h3 className="font-serif text-lg font-semibold text-ink">
                Impossible de charger les catégories
              </h3>
              <p className="mt-1.5 text-[14px] text-ink-soft">{extractErrorMessage(error)}</p>
            </div>
          </CardBody>
        </Card>
      ) : isLoading ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i}>
              <CardBody className="space-y-3">
                <Skeleton className="h-9 w-9 rounded-lg" />
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-3 w-full" />
              </CardBody>
            </Card>
          ))}
        </div>
      ) : data && data.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {data.map((cat, i) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.4), ease: [0.16, 1, 0.3, 1] }}
            >
              <Card className="group h-full transition-shadow duration-300 hover:shadow-card">
                <CardBody className="flex h-full flex-col">
                  <div className="flex items-start justify-between">
                    <span className="grid h-10 w-10 place-items-center rounded-lg bg-accent-soft text-accent">
                      <Tags className="h-5 w-5" />
                    </span>
                    {(canWrite || canDelete) && (
                      <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                        {canWrite && (
                          <button
                            type="button"
                            aria-label="Modifier"
                            onClick={() => {
                              setEditing(cat);
                              setFormOpen(true);
                            }}
                            className="grid h-8 w-8 place-items-center rounded-md text-ink-faint transition-colors hover:bg-surface-2 hover:text-ink"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                        )}
                        {canDelete && (
                          <button
                            type="button"
                            aria-label="Supprimer"
                            onClick={() => setDeleting(cat)}
                            className="grid h-8 w-8 place-items-center rounded-md text-ink-faint transition-colors hover:bg-danger-soft hover:text-danger"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold tracking-tight text-ink">
                    {cat.nom}
                  </h3>
                  <p className="mt-1.5 line-clamp-3 text-[13.5px] leading-relaxed text-ink-soft">
                    {cat.description || 'Aucune description.'}
                  </p>
                </CardBody>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <Card>
          <CardBody className="flex flex-col items-center gap-4 py-16 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl border border-accent-line bg-accent-soft text-accent">
              <Tags className="h-6 w-6" />
            </span>
            <div className="max-w-sm">
              <h3 className="font-serif text-lg font-semibold text-ink">Aucune catégorie</h3>
              <p className="mt-1.5 text-[14px] text-ink-soft">
                Créez des catégories pour organiser votre catalogue.
              </p>
            </div>
            {canWrite && (
              <Button size="sm" onClick={openCreate}>
                <Plus className="h-4 w-4" />
                Ajouter une catégorie
              </Button>
            )}
          </CardBody>
        </Card>
      )}

      <CategorieFormModal
        open={formOpen}
        onClose={() => setFormOpen(false)}
        categorie={editing}
      />
      <DeleteCategorieDialog categorie={deleting} onClose={() => setDeleting(null)} />
    </div>
  );
}
