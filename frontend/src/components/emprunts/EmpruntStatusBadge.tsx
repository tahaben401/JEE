import { Badge } from '@/components/ui/Badge';
import type { Emprunt } from '@/types/api';
import { isOverdue } from './empruntStatus';

export function EmpruntStatusBadge({ emprunt }: { emprunt: Emprunt }) {
  if (emprunt.statut === 'RETOURNE') {
    return <Badge tone="success">Retourné</Badge>;
  }
  if (isOverdue(emprunt)) {
    return <Badge tone="danger">En retard</Badge>;
  }
  return <Badge tone="accent">En cours</Badge>;
}
