import { LogOut, Monitor, Moon, Sun } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Segmented } from '@/components/ui/Segmented';
import { useAuth } from '@/features/auth/AuthContext';
import { useTheme } from '@/features/theme/ThemeContext';
import { initialsFromEmail, prettyRole } from '@/lib/utils';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080';

export function SettingsPage() {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();

  return (
    <div>
      <PageHeader
        eyebrow="Système"
        title="Réglages"
        description="Votre compte, l’apparence et les informations de l’application."
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Profil */}
        <Card className="lg:col-span-2">
          <CardBody>
            <SectionTitle label="Profil" />
            <div className="mt-4 flex items-center gap-4">
              <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-accent text-xl font-semibold text-accent-ink">
                {user ? initialsFromEmail(user.email) : '··'}
              </span>
              <div className="min-w-0">
                <p className="font-serif text-xl font-semibold tracking-tight text-ink">
                  {user?.email.split('@')[0]}
                </p>
                <p className="truncate text-[14px] text-ink-soft">{user?.email}</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {user?.roles.map((r) => (
                    <Badge key={r} tone="accent">
                      {prettyRole(r)}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-5 text-[14px] sm:grid-cols-3">
              <Detail label="Identifiant" value={`#${user?.userId ?? '—'}`} />
              <Detail label="Compte" value="Actif" />
              <Detail label="Authentification" value="JWT" />
            </dl>
          </CardBody>
        </Card>

        {/* Apparence */}
        <Card>
          <CardBody>
            <SectionTitle label="Apparence" />
            <p className="mt-1 text-[13px] text-ink-soft">Thème de l’interface.</p>
            <div className="mt-4">
              <Segmented
                value={theme}
                onChange={setTheme}
                options={[
                  { value: 'light', label: 'Clair' },
                  { value: 'dark', label: 'Sombre' },
                ]}
                className="w-full [&>button]:flex-1 [&>button]:justify-center"
              />
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-lg border border-border bg-surface-2/60 px-3 py-2.5 text-[12.5px] text-ink-soft">
              {theme === 'dark' ? (
                <Moon className="h-4 w-4 text-accent" />
              ) : (
                <Sun className="h-4 w-4 text-accent" />
              )}
              Thème {theme === 'dark' ? 'sombre' : 'clair'} actif
            </div>
          </CardBody>
        </Card>

        {/* À propos */}
        <Card className="lg:col-span-2">
          <CardBody>
            <SectionTitle label="À propos" />
            <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-4 text-[14px] sm:grid-cols-2">
              <Detail label="Application" value="Bibliothèque ENSAM" />
              <Detail label="Version" value="0.1.0" />
              <Detail label="Backend" value={API_URL} mono />
              <Detail label="Interface" value="React · Vite · Tailwind" />
            </dl>
          </CardBody>
        </Card>

        {/* Déconnexion */}
        <Card>
          <CardBody className="flex h-full flex-col">
            <SectionTitle label="Session" />
            <p className="mt-1 flex-1 text-[13px] leading-relaxed text-ink-soft">
              Déconnectez-vous de votre espace de gestion en toute sécurité.
            </p>
            <Button variant="outline" className="mt-4 w-full" onClick={logout}>
              <LogOut className="h-4 w-4" />
              Se déconnecter
            </Button>
          </CardBody>
        </Card>
      </div>

      <p className="mt-6 flex items-center justify-center gap-1.5 text-[12px] text-ink-faint">
        <Monitor className="h-3.5 w-3.5" />
        Bibliothèque ENSAM — {new Date().getFullYear()}
      </p>
    </div>
  );
}

function SectionTitle({ label }: { label: string }) {
  return (
    <h2 className="font-serif text-base font-semibold tracking-tight text-ink">{label}</h2>
  );
}

function Detail({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div>
      <dt className="text-[11px] font-semibold uppercase tracking-[0.1em] text-ink-faint">
        {label}
      </dt>
      <dd className={mono ? 'mt-1 break-all font-tabular text-ink' : 'mt-1 text-ink'}>{value}</dd>
    </div>
  );
}
