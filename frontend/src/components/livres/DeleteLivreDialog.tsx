import { TriangleAlert } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { useDeleteLivre } from '@/features/livres/livres.api';
import { extractErrorMessage } from '@/lib/api';
import type { Livre } from '@/types/api';

interface Props {
  livre: Livre | null;
  onClose: () => void;
}

export function DeleteLivreDialog({ livre, onClose }: Props) {
  const deleteMutation = useDeleteLivre();
  const { toast } = useToast();

  async function handleDelete() {
    if (!livre) return;
    try {
      await deleteMutation.mutateAsync(livre.id);
      toast('Livre supprimé.', 'success');
      onClose();
    } catch (err) {
      toast(extractErrorMessage(err), 'error');
    }
  }

  return (
    <Modal
      open={!!livre}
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
          <h2 className="font-serif text-lg font-semibold text-ink">Supprimer ce livre ?</h2>
          <p className="mt-1.5 text-[14px] leading-relaxed text-ink-soft">
            « {livre?.titre} » sera définitivement retiré du catalogue. Cette action est
            irréversible.
          </p>
        </div>
      </div>
    </Modal>
  );
}
