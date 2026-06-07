import { TriangleAlert } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { useDeleteCategorie } from '@/features/categories/categories.api';
import { extractErrorMessage } from '@/lib/api';
import type { Categorie } from '@/types/api';

interface Props {
  categorie: Categorie | null;
  onClose: () => void;
}

export function DeleteCategorieDialog({ categorie, onClose }: Props) {
  const deleteMutation = useDeleteCategorie();
  const { toast } = useToast();

  async function handleDelete() {
    if (!categorie) return;
    try {
      await deleteMutation.mutateAsync(categorie.id);
      toast('Catégorie supprimée.', 'success');
      onClose();
    } catch (err) {
      toast(extractErrorMessage(err), 'error');
    }
  }

  return (
    <Modal
      open={!!categorie}
      onClose={onClose}
      size="sm"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={deleteMutation.isPending}>
            Annuler
          </Button>
          <Button variant="danger" onClick={handleDelete} loading={deleteMutation.isPending}>
            Supprimer
          </Button>
        </>
      }
    >
      <div className="flex flex-col items-center gap-4 py-2 text-center">
        <span className="grid h-12 w-12 place-items-center rounded-full bg-danger-soft text-danger">
          <TriangleAlert className="h-6 w-6" />
        </span>
        <div>
          <h2 className="font-serif text-lg font-semibold text-ink">Supprimer cette catégorie ?</h2>
          <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">
            « {categorie?.nom} » sera retirée. Les livres associés ne seront pas supprimés.
          </p>
        </div>
      </div>
    </Modal>
  );
}
