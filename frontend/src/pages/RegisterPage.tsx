import { useState, type FormEvent } from 'react';
import { useNavigate, Navigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User as UserIcon,
  AtSign,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  TriangleAlert,
  Check,
} from 'lucide-react';
import { AuthLayout } from '@/components/auth/AuthLayout';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useAuth } from '@/features/auth/AuthContext';
import { extractErrorMessage } from '@/lib/api';
import { cn } from '@/lib/utils';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Traduit les messages d'erreur connus du backend. */
function translate(message: string): string {
  if (/email already exists/i.test(message)) return 'Cet e-mail est déjà utilisé.';
  if (/username already exists/i.test(message)) return 'Ce nom d’utilisateur est déjà pris.';
  return message;
}

export function RegisterPage() {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (isAuthenticated) return <Navigate to="/" replace />;

  const pwLongEnough = password.length >= 6;
  const pwMatch = confirm.length > 0 && confirm === password;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);

    if (!username.trim()) {
      setError('Le nom d’utilisateur est obligatoire.');
      return;
    }
    if (!EMAIL_RE.test(email.trim())) {
      setError('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    if (!pwLongEnough) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }
    if (password !== confirm) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    setLoading(true);
    try {
      await register({ username: username.trim(), email: email.trim(), password });
      navigate('/', { replace: true });
    } catch (err) {
      setError(translate(extractErrorMessage(err, 'Inscription impossible.')));
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout>
      <h1 className="font-serif text-[26px] font-semibold tracking-tight text-ink">
        Créer un compte
      </h1>
      <p className="mt-1.5 text-[14.5px] text-ink-soft">
        Rejoignez la bibliothèque ENSAM en quelques secondes.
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
          <label htmlFor="username" className="mb-1.5 block text-[13px] font-medium text-ink">
            Nom d’utilisateur
          </label>
          <Input
            id="username"
            autoComplete="username"
            placeholder="jdupont"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            leftIcon={<UserIcon className="h-[18px] w-[18px]" />}
            required
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-[13px] font-medium text-ink">
            Adresse e-mail
          </label>
          <Input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="vous@exemple.com"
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
            autoComplete="new-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            invalid={password.length > 0 && !pwLongEnough}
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
          <p
            className={cn(
              'mt-1.5 flex items-center gap-1.5 text-[12px] transition-colors',
              pwLongEnough ? 'text-success' : 'text-ink-faint',
            )}
          >
            <Check className={cn('h-3.5 w-3.5', !pwLongEnough && 'opacity-40')} />
            Au moins 6 caractères
          </p>
        </div>

        <div>
          <label htmlFor="confirm" className="mb-1.5 block text-[13px] font-medium text-ink">
            Confirmer le mot de passe
          </label>
          <Input
            id="confirm"
            type={showPassword ? 'text' : 'password'}
            autoComplete="new-password"
            placeholder="••••••••"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            invalid={confirm.length > 0 && !pwMatch}
            leftIcon={<Lock className="h-[18px] w-[18px]" />}
            rightSlot={
              pwMatch ? <Check className="h-[18px] w-[18px] text-success" /> : undefined
            }
            required
          />
        </div>

        <Button type="submit" size="lg" loading={loading} className="w-full">
          Créer mon compte
          {!loading && <ArrowRight className="h-4 w-4" />}
        </Button>
      </form>

      <p className="mt-6 text-center text-[14px] text-ink-soft">
        Déjà inscrit ?{' '}
        <Link to="/login" className="font-medium text-accent transition-colors hover:text-accent-hover">
          Se connecter
        </Link>
      </p>

      <p className="mt-8 text-center text-[12px] text-ink-faint">
        Bibliothèque ENSAM — {new Date().getFullYear()}
      </p>
    </AuthLayout>
  );
}
