import axios, {
  AxiosError,
  type AxiosResponse,
  type InternalAxiosRequestConfig,
} from 'axios';
import type { ApiResponse, AuthResponse } from '@/types/api';

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

export const STORAGE = {
  access: 'bib.accessToken',
  refresh: 'bib.refreshToken',
  user: 'bib.user',
} as const;

export const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

/* --- Authorization header sur chaque requête --- */
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(STORAGE.access);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

/* --- Rafraîchissement automatique du token sur 401 --- */
type RetriableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

let refreshPromise: Promise<string | null> | null = null;

function clearSession(): void {
  localStorage.removeItem(STORAGE.access);
  localStorage.removeItem(STORAGE.refresh);
  localStorage.removeItem(STORAGE.user);
}

async function runRefresh(): Promise<string | null> {
  const refreshToken = localStorage.getItem(STORAGE.refresh);
  if (!refreshToken) return null;
  try {
    // Le backend attend refreshToken en query param (pas dans le body).
    const res = await axios.post<ApiResponse<AuthResponse>>(
      `${BASE_URL}/api/auth/refresh`,
      null,
      { params: { refreshToken } },
    );
    const data = res.data.data;
    localStorage.setItem(STORAGE.access, data.accessToken);
    localStorage.setItem(STORAGE.refresh, data.refreshToken);
    return data.accessToken;
  } catch {
    return null;
  }
}

api.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const original = error.config as RetriableConfig | undefined;
    const isAuthCall = original?.url?.includes('/api/auth/');

    if (error.response?.status === 401 && original && !original._retry && !isAuthCall) {
      original._retry = true;
      refreshPromise = refreshPromise ?? runRefresh();
      const newToken = await refreshPromise;
      refreshPromise = null;

      if (newToken) {
        original.headers.Authorization = `Bearer ${newToken}`;
        return api(original);
      }

      clearSession();
      if (window.location.pathname !== '/login') {
        window.location.assign('/login');
      }
    }

    return Promise.reject(error);
  },
);

/** Extrait un message d'erreur lisible (français) d'une erreur axios. */
export function extractErrorMessage(
  error: unknown,
  fallback = 'Une erreur est survenue.',
): string {
  if (axios.isAxiosError(error)) {
    if (error.code === 'ERR_NETWORK') {
      return 'Impossible de joindre le serveur. Le backend est-il démarré ?';
    }
    const data = error.response?.data as ApiResponse<unknown> | undefined;
    if (data?.message) return data.message;
    if (error.response?.status === 401 || error.response?.status === 403) {
      return 'Identifiants invalides ou accès refusé.';
    }
  }
  return fallback;
}
