import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { STORAGE } from '@/lib/api';
import type { AuthResponse, AuthUser, LoginPayload, RegisterPayload } from '@/types/api';
import { loginRequest, registerRequest } from './auth.api';

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (payload: LoginPayload) => Promise<void>;
  register: (payload: RegisterPayload) => Promise<void>;
  logout: () => void;
  hasRole: (...roles: string[]) => boolean;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function readStoredUser(): AuthUser | null {
  try {
    const raw = localStorage.getItem(STORAGE.user);
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(readStoredUser);

  const persist = useCallback((res: AuthResponse) => {
    localStorage.setItem(STORAGE.access, res.accessToken);
    localStorage.setItem(STORAGE.refresh, res.refreshToken);
    const nextUser: AuthUser = {
      userId: res.userId,
      email: res.email,
      roles: res.roles,
    };
    localStorage.setItem(STORAGE.user, JSON.stringify(nextUser));
    setUser(nextUser);
  }, []);

  const login = useCallback(
    async (payload: LoginPayload) => {
      persist(await loginRequest(payload));
    },
    [persist],
  );

  const register = useCallback(
    async (payload: RegisterPayload) => {
      persist(await registerRequest(payload));
    },
    [persist],
  );

  const logout = useCallback(() => {
    localStorage.removeItem(STORAGE.access);
    localStorage.removeItem(STORAGE.refresh);
    localStorage.removeItem(STORAGE.user);
    setUser(null);
  }, []);

  const hasRole = useCallback(
    (...roles: string[]) => {
      if (!user) return false;
      const normalized = roles.map((r) => (r.startsWith('ROLE_') ? r : `ROLE_${r}`));
      return user.roles.some((r) => normalized.includes(r));
    },
    [user],
  );

  const value = useMemo<AuthContextValue>(
    () => ({ user, isAuthenticated: !!user, login, register, logout, hasRole }),
    [user, login, register, logout, hasRole],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth doit être utilisé dans <AuthProvider>.');
  return ctx;
}
