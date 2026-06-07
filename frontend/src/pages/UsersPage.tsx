import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Search, TriangleAlert, Users as UsersIcon } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardBody } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { Skeleton } from '@/components/ui/Skeleton';
import { useUsers } from '@/features/users/users.api';
import { useDebounce } from '@/hooks/useDebounce';
import { extractErrorMessage } from '@/lib/api';
import { cn, formatDate, initialsFromEmail, prettyRole } from '@/lib/utils';
import type { User } from '@/types/api';

function roleTone(role: string): 'accent' | 'warning' | 'neutral' {
  if (role === 'ROLE_ADMIN') return 'accent';
  if (role === 'ROLE_MANAGER') return 'warning';
  return 'neutral';
}

export function UsersPage() {
  const { data, isLoading, isError, error } = useUsers();
  const [search, setSearch] = useState('');
  const debounced = useDebounce(search, 250);

  const filtered = useMemo(() => {
    const term = debounced.trim().toLowerCase();
    return (data ?? []).filter(
      (u) =>
        !term ||
        u.username.toLowerCase().includes(term) ||
        u.email.toLowerCase().includes(term),
    );
  }, [data, debounced]);

  return (
    <div>
      <PageHeader
        eyebrow="Communauté"
        title="Utilisateurs"
        description="Les membres inscrits à la bibliothèque et leurs rôles."
      />

      <div className="mb-4 sm:max-w-xs">
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Rechercher un membre…"
          leftIcon={<Search className="h-[18px] w-[18px]" />}
        />
      </div>

      {isError ? (
        <Card>
          <CardBody className="flex flex-col items-center gap-4 py-16 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-danger-soft text-danger">
              <TriangleAlert className="h-6 w-6" />
            </span>
            <div className="max-w-sm">
              <h3 className="font-serif text-lg font-semibold text-ink">
                Impossible de charger les utilisateurs
              </h3>
              <p className="mt-1.5 text-[14px] text-ink-soft">{extractErrorMessage(error)}</p>
            </div>
          </CardBody>
        </Card>
      ) : isLoading ? (
        <Card className="overflow-hidden">
          <div className="divide-y divide-border">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 p-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-3 w-52" />
                </div>
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
            ))}
          </div>
        </Card>
      ) : filtered.length > 0 ? (
        <Card className="overflow-hidden">
          <div className="hidden md:block">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border text-left">
                  <Th className="pl-5">Membre</Th>
                  <Th>Rôles</Th>
                  <Th>Statut</Th>
                  <Th className="hidden lg:table-cell">Inscrit le</Th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((u, i) => (
                  <motion.tr
                    key={u.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.3) }}
                    className="border-b border-border/70 last:border-0 transition-colors hover:bg-surface-2/50"
                  >
                    <Td className="pl-5">
                      <UserCell user={u} />
                    </Td>
                    <Td>
                      <RoleBadges roles={u.roles} />
                    </Td>
                    <Td>
                      {u.enabled ? (
                        <Badge tone="success">Actif</Badge>
                      ) : (
                        <Badge tone="neutral">Désactivé</Badge>
                      )}
                    </Td>
                    <Td className="hidden font-tabular text-ink-soft lg:table-cell">
                      {formatDate(u.createdAt)}
                    </Td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="divide-y divide-border md:hidden">
            {filtered.map((u) => (
              <div key={u.id} className="flex items-start gap-3 p-4">
                <UserCell user={u} />
              </div>
            ))}
          </div>
        </Card>
      ) : (
        <Card>
          <CardBody className="flex flex-col items-center gap-4 py-16 text-center">
            <span className="grid h-14 w-14 place-items-center rounded-2xl border border-accent-line bg-accent-soft text-accent">
              <UsersIcon className="h-6 w-6" />
            </span>
            <div className="max-w-sm">
              <h3 className="font-serif text-lg font-semibold text-ink">Aucun membre</h3>
              <p className="mt-1.5 text-[14px] text-ink-soft">
                {debounced ? 'Aucun membre ne correspond à la recherche.' : 'Aucun utilisateur inscrit.'}
              </p>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}

function UserCell({ user }: { user: User }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-[12px] font-semibold text-accent-ink">
        {initialsFromEmail(user.email)}
      </span>
      <div className="min-w-0">
        <p className="font-medium text-ink">{user.username}</p>
        <p className="truncate text-[12.5px] text-ink-faint">{user.email}</p>
      </div>
    </div>
  );
}

function RoleBadges({ roles }: { roles: string[] }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {roles.map((r) => (
        <Badge key={r} tone={roleTone(r)}>
          {prettyRole(r)}
        </Badge>
      ))}
    </div>
  );
}

function Th({ children, className }: { children?: React.ReactNode; className?: string }) {
  return (
    <th
      className={cn(
        'px-3 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-ink-faint',
        className,
      )}
    >
      {children}
    </th>
  );
}

function Td({ children, className }: { children?: React.ReactNode; className?: string }) {
  return <td className={cn('px-3 py-3.5 align-middle text-[14px]', className)}>{children}</td>;
}
