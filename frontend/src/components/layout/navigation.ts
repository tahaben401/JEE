import type { LucideIcon } from 'lucide-react';
import {
  LayoutGrid,
  BookMarked,
  Tags,
  ArrowLeftRight,
  Users,
  Download,
  Settings,
} from 'lucide-react';

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
  end?: boolean;
  /** Rôles autorisés (sans préfixe ROLE_). Vide = tout le monde. */
  roles?: string[];
}

export const NAV_ITEMS: NavItem[] = [
  { to: '/', label: 'Tableau de bord', icon: LayoutGrid, end: true, roles: ['MANAGER', 'ADMIN'] },
  { to: '/livres', label: 'Livres', icon: BookMarked },
  { to: '/categories', label: 'Catégories', icon: Tags },
  { to: '/emprunts', label: 'Emprunts', icon: ArrowLeftRight, roles: ['MANAGER', 'ADMIN'] },
  { to: '/utilisateurs', label: 'Utilisateurs', icon: Users, roles: ['ADMIN'] },
  { to: '/exports', label: 'Exports', icon: Download, roles: ['MANAGER', 'ADMIN'] },
];

export const SECONDARY_NAV: NavItem[] = [
  { to: '/reglages', label: 'Réglages', icon: Settings },
];
