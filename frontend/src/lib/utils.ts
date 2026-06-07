import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Fusionne des classes Tailwind sans conflit. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

const numberFr = new Intl.NumberFormat('fr-FR');

/** 1248 -> "1 248" */
export function formatNumber(value: number): string {
  return numberFr.format(value);
}

const dateFr = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});

/** "2026-06-07" -> "7 juin 2026" */
export function formatDate(iso: string | null | undefined): string {
  if (!iso) return '—';
  const value = iso.length === 10 ? `${iso}T12:00:00` : iso;
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? '—' : dateFr.format(d);
}

/** Initiales à partir d'un email ou d'un nom : "admin@x.ma" -> "AD" */
export function initialsFromEmail(email: string): string {
  const handle = email.split('@')[0] ?? email;
  const parts = handle.split(/[._-]/).filter(Boolean);
  if (parts.length >= 2) {
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }
  return handle.slice(0, 2).toUpperCase();
}

/** "ROLE_ADMIN" -> "Admin" */
export function prettyRole(role: string): string {
  const clean = role.replace(/^ROLE_/, '').toLowerCase();
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}
