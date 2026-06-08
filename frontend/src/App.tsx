import { Routes, Route, Navigate } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ProtectedRoute } from '@/routes/ProtectedRoute';
import { useAuth } from '@/features/auth/AuthContext';
import { LoginPage } from '@/pages/LoginPage';
import { RegisterPage } from '@/pages/RegisterPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { LivresPage } from '@/pages/LivresPage';
import { CategoriesPage } from '@/pages/CategoriesPage';
import { EmpruntsPage } from '@/pages/EmpruntsPage';
import { UsersPage } from '@/pages/UsersPage';
import { ExportsPage } from '@/pages/ExportsPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

/** Le tableau de bord est réservé aux gestionnaires ; les autres atterrissent sur le catalogue. */
function HomeRoute() {
  const { hasRole } = useAuth();
  return hasRole('MANAGER', 'ADMIN') ? <DashboardPage /> : <Navigate to="/livres" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<HomeRoute />} />
        <Route path="livres" element={<LivresPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        <Route path="emprunts" element={<EmpruntsPage />} />
        <Route path="utilisateurs" element={<UsersPage />} />
        <Route path="exports" element={<ExportsPage />} />
        <Route path="reglages" element={<SettingsPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
