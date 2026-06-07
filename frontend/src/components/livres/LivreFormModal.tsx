import { useEffect, useState, type FormEvent, type ReactNode } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { MultiSelect } from '@/components/ui/MultiSelect';
import { useToast } from '@/components/ui/Toast';
import { useCategories } from '@/features/categories/categories.api';
import { useCreateLivre, useUpdateLivre } from '@/features/livres/livres.api';
import { extractErrorMessage } from '@/lib/api';
import type { Livre, LivreInput } from '@/types/api';

interface Props {
  open: boolean;
  onClose: () => void;
  livre?: Livre | null;
}

interface FormState {
  titre: string;
  auteur: string;
  isbn: string;
  anneePublication: string;
  nombreExemplaires: string;
  categorieIds: number[];
}

const EMPTY: FormState = {
  titre: '',
  auteur: '',
  isbn: '',
  anneePublication: '',
  nombreExemplaires: '1',
  categorieIds: [],
};

export function LivreFormModal({ open, onClose, livre }: Props) {
  const isEdit = !!livre;
  const { data: categories } = useCategories();
  const createMutation = useCreateLivre();
  const updateMutation = useUpdateLivre();
  const { toast } = useToast();

  const [form, setForm] = useState<FormState>(EMPTY);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setForm(
      livre
        ? {
            titre: livre.titre,
            auteur: livre.auteur,
            isbn: livre.isbn ?? '',
            anneePublication: livre.anneePublication?.toString() ?? '',
            nombreExemplaires: livre.nombreExemplaires.toString(),
            categorieIds: livre.categories.map((c) => c.id),
          }
        : EMPTY,
    );
  }, [open, livre]);

  const set = <K extends keyof FormState>(key: K, val: FormState[K]) =>
    setForm((f) => ({ ...f, [key]: val }));

  const pending = createMutation.isPending || updateMutation.isPending;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    const exemplaires = Number(form.nombreExemplaires);
    if (!form.titre.trim() || !form.auteur.trim()) {
      setError('Le titre et l’auteur sont obligatoires.');
      return;
    }
    if (!Number.isFinite(exemplaires) || exemplaires < 1) {
      setError('Le nombre d’exemplaires doit être au moins 1.');
      return;
    }

    const input: LivreInput = {
      titre: form.titre.trim(),
      auteur: form.auteur.trim(),
      isbn: form.isbn.trim() || null,
      anneePublication: form.anneePublication ? Number(form.anneePublication) : null,
      nombreExemplaires: exemplaires,
      categorieIds: form.categorieIds,
    };

    try {
      if (isEdit && livre) {
        await updateMutation.mutateAsync({ id: livre.id, input });
        toast('Livre mis à jour.', 'success');
      } else {
        await createMutation.mutateAsync(input);
        toast('Livre ajouté au catalogue.', 'success');
      }
      onClose();
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title={isEdit ? 'Modifier le livre' : 'Ajouter un livre'}
      description={
        isEdit
          ? 'Mettez à jour les informations de l’ouvrage.'
          : 'Renseignez les informations du nouvel ouvrage.'
      }
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={pending}>
            Annuler
          </Button>
          <Button type="submit" form="livre-form" loading={pending}>
            {isEdit ? 'Enregistrer' : 'Ajouter le livre'}
          </Button>
        </>
      }
    >
      <form id="livre-form" onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg border border-danger/30 bg-danger-soft px-3.5 py-2.5 text-[13px] text-danger">
            {error}
          </div>
        )}

        <Field label="Titre" required>
          <Input
            value={form.titre}
            onChange={(e) => set('titre', e.target.value)}
            placeholder="Clean Code"
            autoFocus
          />
        </Field>

        <Field label="Auteur" required>
          <Input
            value={form.auteur}
            onChange={(e) => set('auteur', e.target.value)}
            placeholder="Robert C. Martin"
          />
        </Field>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Field label="ISBN" className="sm:col-span-1">
            <Input
              value={form.isbn}
              onChange={(e) => set('isbn', e.target.value)}
              placeholder="978-0-13…"
            />
          </Field>
          <Field label="Année">
            <Input
              type="number"
              value={form.anneePublication}
              onChange={(e) => set('anneePublication', e.target.value)}
              placeholder="2008"
            />
          </Field>
          <Field label="Exemplaires" required>
            <Input
              type="number"
              min={1}
              value={form.nombreExemplaires}
              onChange={(e) => set('nombreExemplaires', e.target.value)}
            />
          </Field>
        </div>

        <Field label="Catégories">
          <MultiSelect
            options={(categories ?? []).map((c) => ({ value: c.id, label: c.nom }))}
            value={form.categorieIds}
            onChange={(ids) => set('categorieIds', ids)}
            placeholder="Associer des catégories…"
            emptyLabel="Aucune catégorie disponible"
          />
        </Field>
      </form>
    </Modal>
  );
}

function Field({
  label,
  required,
  className,
  children,
}: {
  label: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label className="mb-1.5 block text-[13px] font-medium text-ink">
        {label}
        {required && <span className="ml-0.5 text-accent">*</span>}
      </label>
      {children}
    </div>
  );
}
