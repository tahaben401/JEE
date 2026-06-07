import { useEffect, useState, type FormEvent } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Field } from '@/components/ui/Field';
import { useToast } from '@/components/ui/Toast';
import { useCreateCategorie, useUpdateCategorie } from '@/features/categories/categories.api';
import { extractErrorMessage } from '@/lib/api';
import type { Categorie, CategorieInput } from '@/types/api';

interface Props {
  open: boolean;
  onClose: () => void;
  categorie?: Categorie | null;
}

export function CategorieFormModal({ open, onClose, categorie }: Props) {
  const isEdit = !!categorie;
  const createMutation = useCreateCategorie();
  const updateMutation = useUpdateCategorie();
  const { toast } = useToast();

  const [nom, setNom] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setNom(categorie?.nom ?? '');
    setDescription(categorie?.description ?? '');
  }, [open, categorie]);

  const pending = createMutation.isPending || updateMutation.isPending;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!nom.trim()) {
      setError('Le nom de la catégorie est obligatoire.');
      return;
    }
    const input: CategorieInput = {
      nom: nom.trim(),
      description: description.trim() || null,
    };
    try {
      if (isEdit && categorie) {
        await updateMutation.mutateAsync({ id: categorie.id, input });
        toast('Catégorie mise à jour.', 'success');
      } else {
        await createMutation.mutateAsync(input);
        toast('Catégorie créée.', 'success');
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
      title={isEdit ? 'Modifier la catégorie' : 'Nouvelle catégorie'}
      description="Les catégories structurent le fonds documentaire par thématiques."
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={pending}>
            Annuler
          </Button>
          <Button type="submit" form="categorie-form" loading={pending}>
            {isEdit ? 'Enregistrer' : 'Créer'}
          </Button>
        </>
      }
    >
      <form id="categorie-form" onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg border border-danger/30 bg-danger-soft px-3.5 py-2.5 text-[13px] text-danger">
            {error}
          </div>
        )}
        <Field label="Nom" required>
          <Input
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            placeholder="Informatique"
            autoFocus
          />
        </Field>
        <Field label="Description">
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Livres de programmation et IT…"
          />
        </Field>
      </form>
    </Modal>
  );
}
