import { useState, type FormEvent } from 'react';
import { useLocation, useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AtSign, Eye, EyeOff, Lock, ArrowRight, TriangleAlert } from 'lucide-react';
import { Logo, LogoMark } from '@/components/brand/Logo';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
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
    <div className="grid min-h-dvh lg:grid-cols-[1.05fr_1fr]">
      {/* Volet éditorial */}
      <aside className="relative hidden overflow-hidden bg-bg-tint lg:flex lg:flex-col">
        <div className="paper-grain absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="absolute inset-x-0 top-0 h-72 accent-grid opacity-[0.5]"
          aria-hidden="true"
        />
        <div className="relative z-10 flex h-full flex-col p-12 xl:p-16">
          <Logo />

          <div className="my-auto max-w-md">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mb-5 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent"
            >
              Gestion documentaire
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-[42px] font-semibold leading-[1.08] tracking-tight text-ink xl:text-[48px]"
            >
              Le savoir, classé
              <br />
              avec <span className="text-accent">élégance.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-[15px] leading-relaxed text-ink-soft"
            >
              Catalogue, emprunts et membres réunis dans une interface claire,
              pensée pour le quotidien de la bibliothèque ENSAM.
            </motion.p>
          </div>

          <figure className="relative z-10 max-w-md border-l-2 border-accent-line pl-5">
            <blockquote className="font-serif text-[17px] italic leading-relaxed text-ink-soft">
              « Une bibliothèque est un acte de foi dans la continuité du savoir. »
            </blockquote>
            <figcaption className="mt-2 text-[12.5px] text-ink-faint">— Victor Hugo</figcaption>
          </figure>
        </div>
      </aside>

      {/* Volet formulaire */}
      <main className="relative flex items-center justify-center px-6 py-12 sm:px-10">
        <div className="absolute right-5 top-5">
          <ThemeToggle />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[400px]"
        >
          <div className="mb-8 lg:hidden">
            <LogoMark className="h-11 w-11" />
          </div>

          <h1 className="font-serif text-[26px] font-semibold tracking-tight text-ink">
            Connexion
          </h1>
          <p className="mt-1.5 text-[14.5px] text-ink-soft">
            Accédez à votre espace de gestion.
          </p>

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

          <div className="mt-6 rounded-lg border border-dashed border-border-strong bg-surface-2/60 px-4 py-3 text-[12.5px] text-ink-soft">
            <span className="font-medium text-ink">Compte de démonstration</span>
            <div className="mt-1 font-tabular text-ink-faint">
              admin@bibliotheque.ma · password
            </div>
          </div>

          <p className="mt-8 text-center text-[12px] text-ink-faint">
            Bibliothèque ENSAM — {new Date().getFullYear()}
          </p>
        </motion.div>
      </main>
    </div>
  );
}
