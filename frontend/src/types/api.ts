/** Enveloppe standard renvoyée par le backend : { success, message, data } */
export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  tokenType: string;
  userId: number;
  email: string;
  roles: string[];
}

export interface AuthUser {
  userId: number;
  email: string;
  roles: string[];
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  username: string;
  email: string;
  password: string;
}

export interface DashboardStats {
  totalLivres: number;
  totalUsers: number;
  empruntsEnCours: number;
  empruntsEnRetard: number;
  exemplairesDisponibles: number;
}

/** Sérialisation par défaut d'un Spring Data `Page<T>`. */
export interface Page<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
  numberOfElements: number;
  empty: boolean;
}

export interface Categorie {
  id: number;
  nom: string;
  description: string | null;
}

export interface CategorieInput {
  nom: string;
  description?: string | null;
}

export interface Livre {
  id: number;
  titre: string;
  auteur: string;
  isbn: string | null;
  anneePublication: number | null;
  nombreExemplaires: number;
  exemplairesDisponibles: number;
  categories: Categorie[];
  createdAt: string;
}

export interface LivreInput {
  titre: string;
  auteur: string;
  isbn?: string | null;
  anneePublication?: number | null;
  nombreExemplaires: number;
  categorieIds: number[];
}

export interface LivreQuery {
  page: number;
  size: number;
  search?: string;
  year?: number;
  available?: boolean;
}

export interface User {
  id: number;
  username: string;
  email: string;
  enabled: boolean;
  roles: string[];
  createdAt: string;
}

export type EmpruntStatus = 'EN_COURS' | 'RETOURNE' | 'EN_RETARD';

export interface Emprunt {
  id: number;
  livreId: number;
  livreTitre: string;
  userId: number;
  userUsername: string;
  dateEmprunt: string;
  dateRetourPrevue: string | null;
  dateRetourEffective: string | null;
  statut: EmpruntStatus;
  notes: string | null;
  etatAuRetour: string | null;
}

export interface EmpruntInput {
  livreId: number;
  userId: number;
  dateRetourPrevue?: string | null;
  notes?: string | null;
}
