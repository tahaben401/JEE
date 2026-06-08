import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AtSign, Eye, EyeOff, Lock, ArrowRight, TriangleAlert } from 'lucide-react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/features/auth/AuthContext';
import { extractErrorMessage } from '@/lib/api';

export function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (isAuthenticated) return <Navigate to={from} replace />;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await login({ email: email.trim(), password });
      navigate(from, { replace: true });
    } catch (err) {
      setError(extractErrorMessage(err, 'Connexion impossible.'));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
      <h1 className="font-serif text-[26px] font-semibold tracking-tight text-ink">Connexion</h1>
      <p className="mt-1.5 text-[14.5px] text-ink-soft">Accédez à votre espace de gestion.</p>

      {error && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-5 flex items-start gap-2.5 rounded-lg border border-danger/30 bg-danger-soft px-3.5 py-3 text-[13px] text-danger"
        >
          <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{error}</span>
        </motion.div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-[13px] font-medium text-ink">
            Adresse e-mail
          </label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="vous@bibliotheque.ma"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            leftIcon={<AtSign className="h-[18px] w-[18px]" />}
            required
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-1.5 block text-[13px] font-medium text-ink">
            Mot de passe
          </label>
          <Input
            id="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            leftIcon={<Lock className="h-[18px] w-[18px]" />}
            rightSlot={
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                aria-label={showPassword ? 'Masquer' : 'Afficher'}
                className="text-ink-faint transition-colors hover:text-ink-soft"
              >
                {showPassword ? (
                  <EyeOff className="h-[18px] w-[18px]" />
                ) : (
                  <Eye className="h-[18px] w-[18px]" />
                )}
              </button>
            }
            required
          />
        </div>

        <Button type="submit" size="lg" loading={loading} className="w-full">
          Se connecter
          {!loading && <ArrowRight className="h-4 w-4" />}
        </Button>
      </form>

      <p className="mt-6 text-center text-[14px] text-ink-soft">
        Pas encore de compte ?{' '}
        <Link to="/register" className="font-medium text-accent transition-colors hover:text-accent-hover">
          Créer un compte
        </Link>
      </p>

      <div className="mt-6 rounded-lg border border-dashed border-border-strong bg-surface-2/60 px-4 py-3 text-[12.5px] text-ink-soft">
        <span className="font-medium text-ink">Compte de démonstration</span>
        <div className="mt-1 font-tabular text-ink-faint">admin@bibliotheque.ma · password</div>
      </div>

      <p className="mt-8 text-center text-[12px] text-ink-faint">
        Bibliothèque ENSAM — {new Date().getFullYear()}
      </p>
    </AuthLayout>
  );
}
