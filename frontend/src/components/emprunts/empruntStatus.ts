import type { Emprunt } from '@/types/api';

/** Un emprunt en cours dont la date de retour prévue est dépassée. */
export function isOverdue(emprunt: Emprunt): boolean {
  if (emprunt.statut === 'RETOURNE' || emprunt.dateRetourEffective) return false;
  if (emprunt.statut === 'EN_RETARD') return true;
  if (!emprunt.dateRetourPrevue) return false;
  const due = new Date(`${emprunt.dateRetourPrevue}T23:59:59`);
  return due.getTime() < Date.now();
}

export type EmpruntFilter = 'all' | 'en_cours' | 'en_retard' | 'retourne';

export function matchesFilter(emprunt: Emprunt, filter: EmpruntFilter): boolean {
  switch (filter) {
    case 'en_cours':
      return emprunt.statut !== 'RETOURNE' && !isOverdue(emprunt);
    case 'en_retard':
      return emprunt.statut !== 'RETOURNE' && isOverdue(emprunt);
    case 'retourne':
      return emprunt.statut === 'RETOURNE';
    default:
      return true;
  }
}
