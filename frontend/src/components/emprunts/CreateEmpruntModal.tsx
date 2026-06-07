import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Textarea } from '@/components/ui/Textarea';
import { Field } from '@/components/ui/Field';
import { useToast } from '@/components/ui/Toast';
import { useLivres } from '@/features/livres/livres.api';
import { useUsers } from '@/features/users/users.api';
import { useCreateEmprunt } from '@/features/emprunts/emprunts.api';
import { useAuth } from '@/features/auth/AuthContext';
import { extractErrorMessage } from '@/lib/api';
import type { EmpruntInput } from '@/types/api';

interface Props {
  open: boolean;
  onClose: () => void;
}

function defaultDueDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 14);
  return d.toISOString().slice(0, 10);
}

export function CreateEmpruntModal({ open, onClose }: Props) {
  const { hasRole } = useAuth();
  const { data: livresPage } = useLivres({ page: 0, size: 100, available: true });
  const { data: users } = useUsers(open && hasRole('ADMIN'));
  const createMutation = useCreateEmprunt();
  const { toast } = useToast();

  const [livreId, setLivreId] = useState('');
  const [userId, setUserId] = useState('');
  const [dueDate, setDueDate] = useState(defaultDueDate);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setLivreId('');
      setUserId('');
      setDueDate(defaultDueDate());
      setNotes('');
      setError(null);
    }
  }, [open]);

  const livreOptions = useMemo(
    () =>
      (livresPage?.content ?? []).map((l) => ({
        value: l.id,
        label: `${l.titre} — ${l.auteur} (${l.exemplairesDisponibles} dispo.)`,
      })),
    [livresPage],
  );

  const userOptions = useMemo(
    () =>
      (users ?? []).map((u) => ({
        value: u.id,
        label: `${u.username} · ${u.email}`,
      })),
    [users],
  );

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    if (!livreId || !userId) {
      setError('Sélectionnez un livre et un membre.');
      return;
    }
    const input: EmpruntInput = {
      livreId: Number(livreId),
      userId: Number(userId),
      dateRetourPrevue: dueDate || null,
      notes: notes.trim() || null,
    };
    try {
      await createMutation.mutateAsync(input);
      toast('Emprunt enregistré.', 'success');
      onClose();
    } catch (err) {
      setError(extractErrorMessage(err));
    }
  }

  const noBooks = livreOptions.length === 0;

  return (
    <Modal
      open={open}
      onClose={onClose}
      size="lg"
      title="Nouvel emprunt"
      description="Enregistrez la sortie d’un ouvrage pour un membre."
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={createMutation.isPending}>
            Annuler
          </Button>
          <Button type="submit" form="emprunt-form" loading={createMutation.isPending} disabled={noBooks}>
            Enregistrer l’emprunt
          </Button>
        </>
      }
    >
      <form id="emprunt-form" onSubmit={handleSubmit} className="space-y-4">
        {error && (
          <div className="rounded-lg border border-danger/30 bg-danger-soft px-3.5 py-2.5 text-[13px] text-danger">
            {error}
          </div>
        )}

        {noBooks && (
          <div className="rounded-lg border border-warning/30 bg-warning-soft px-3.5 py-2.5 text-[13px] text-warning">
            Aucun exemplaire disponible à l’emprunt pour le moment.
          </div>
        )}

        <Field label="Livre" required>
          <Select
            value={livreId}
            onChange={(e) => setLivreId(e.target.value)}
            options={livreOptions}
            placeholder="Choisir un ouvrage disponible…"
          />
        </Field>

        <Field
          label="Membre"
          required
          hint={
            userOptions.length === 0
              ? 'La liste des membres nécessite un compte administrateur.'
              : undefined
          }
        >
          <Select
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            options={userOptions}
            placeholder="Choisir un membre…"
          />
        </Field>

        <Field label="Date de retour prévue">
          <Input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
        </Field>

        <Field label="Notes">
          <Textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Remarque éventuelle sur cet emprunt…"
          />
        </Field>
      </form>
    </Modal>
  );
}
