import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LogOut } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { useAuth } from '@/features/auth/AuthContext';
import { NAV_ITEMS, SECONDARY_NAV, type NavItem } from './navigation';
import { cn, initialsFromEmail, prettyRole } from '@/lib/utils';

function NavRow({ item }: { item: NavItem }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={({ isActive }) =>
        cn(
          'group relative flex items-center gap-3 rounded-lg px-3 py-2 text-[13.5px] font-medium transition-colors duration-150',
          isActive
            ? 'text-ink'
            : 'text-ink-soft hover:bg-surface-2 hover:text-ink',
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <motion.span
              layoutId="nav-active"
              className="absolute inset-0 -z-10 rounded-lg border border-accent-line bg-accent-soft"
              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
            />
          )}
          <Icon
            className={cn(
              'h-[18px] w-[18px] shrink-0 transition-colors',
              isActive ? 'text-accent' : 'text-ink-faint group-hover:text-ink-soft',
            )}
          />
          {item.label}
        </>
      )}
    </NavLink>
  );
}

export function Sidebar() {
  const { user, logout, hasRole } = useAuth();

  const visible = (items: NavItem[]) =>
    items.filter((i) => !i.roles || i.roles.length === 0 || hasRole(...i.roles));

  return (
    <aside className="hidden w-[260px] shrink-0 flex-col border-r border-border bg-bg-tint/60 lg:flex">
      <div className="px-5 py-5">
        <Logo />
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3">
        <p className="px-3 pb-1 pt-3 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-faint">
          Pilotage
        </p>
        {visible(NAV_ITEMS).map((item) => (
          <NavRow key={item.to} item={item} />
        ))}

        <div className="mt-auto" />

        <p className="px-3 pb-1 pt-3 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-ink-faint">
          Système
        </p>
        {visible(SECONDARY_NAV).map((item) => (
          <NavRow key={item.to} item={item} />
        ))}
      </nav>

      <div className="m-3 mt-4 rounded-xl border border-border bg-surface p-3">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-accent text-[12px] font-semibold text-accent-ink">
            {user ? initialsFromEmail(user.email) : '··'}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] font-medium text-ink">{user?.email}</p>
            <p className="truncate text-[11px] text-ink-faint">
              {user?.roles.map(prettyRole).join(' · ')}
            </p>
          </div>
          <button
            type="button"
            onClick={logout}
            aria-label="Se déconnecter"
            className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-ink-faint transition-colors hover:bg-danger-soft hover:text-danger"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
