import { useEffect, useState } from 'react';
import { Undo2 } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Field } from '@/components/ui/Field';
import { useToast } from '@/components/ui/Toast';
import { useReturnEmprunt } from '@/features/emprunts/emprunts.api';
import { extractErrorMessage } from '@/lib/api';
import type { Emprunt } from '@/types/api';

interface Props {
  emprunt: Emprunt | null;
  onClose: () => void;
}

export function ReturnEmpruntDialog({ emprunt, onClose }: Props) {
  const returnMutation = useReturnEmprunt();
  const { toast } = useToast();
  const [etat, setEtat] = useState('');

  useEffect(() => {
    if (emprunt) setEtat('');
  }, [emprunt]);

  async function handleReturn() {
    if (!emprunt) return;
    try {
      await returnMutation.mutateAsync({ id: emprunt.id, etatRetour: etat.trim() || undefined });
      toast('Retour enregistré.', 'success');
      onClose();
    } catch (err) {
      toast(extractErrorMessage(err), 'error');
    }
  }

  return (
    <Modal
      open={!!emprunt}
      onClose={onClose}
      size="sm"
      title="Enregistrer le retour"
      description={emprunt ? `« ${emprunt.livreTitre} » — ${emprunt.userUsername}` : undefined}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={returnMutation.isPending}>
            Annuler
          </Button>
          <Button onClick={handleReturn} loading={returnMutation.isPending}>
            <Undo2 className="h-4 w-4" />
            Confirmer le retour
          </Button>
        </>
      }
    >
      <Field label="État au retour" hint="Optionnel — ex. « Bon état », « Couverture abîmée »…">
        <Input
          value={etat}
          onChange={(e) => setEtat(e.target.value)}
          placeholder="Bon état"
          autoFocus
        />
      </Field>
    </Modal>
  );
}
