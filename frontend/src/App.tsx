import { Routes, Route } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';
import { ProtectedRoute } from '@/routes/ProtectedRoute';
import { LoginPage } from '@/pages/LoginPage';
import { DashboardPage } from '@/pages/DashboardPage';
import { LivresPage } from '@/pages/LivresPage';
import { CategoriesPage } from '@/pages/CategoriesPage';
import { EmpruntsPage } from '@/pages/EmpruntsPage';
import { UsersPage } from '@/pages/UsersPage';
import { ExportsPage } from '@/pages/ExportsPage';
import { SettingsPage } from '@/pages/SettingsPage';
import { NotFoundPage } from '@/pages/NotFoundPage';

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />

      <Route
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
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
