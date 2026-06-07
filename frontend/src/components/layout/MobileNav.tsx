import { NavLink } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Logo } from '@/components/brand/Logo';
import { useAuth } from '@/features/auth/AuthContext';
import { NAV_ITEMS, SECONDARY_NAV, type NavItem } from './navigation';
import { cn } from '@/lib/utils';

export function MobileNav({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { hasRole } = useAuth();
  const items = [...NAV_ITEMS, ...SECONDARY_NAV].filter(
    (i: NavItem) => !i.roles || i.roles.length === 0 || hasRole(...i.roles),
  );

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-ink/30 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className="absolute inset-y-0 left-0 flex w-[280px] flex-col border-r border-border bg-bg p-4"
          >
            <div className="flex items-center justify-between px-1 py-2">
              <Logo />
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer le menu"
                className="grid h-9 w-9 place-items-center rounded-lg border border-border text-ink-soft"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <nav className="mt-4 flex flex-col gap-1">
              {items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={onClose}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                        isActive
                          ? 'border border-accent-line bg-accent-soft text-ink'
                          : 'text-ink-soft hover:bg-surface-2',
                      )
                    }
                  >
                    <Icon className="h-[18px] w-[18px]" />
                    {item.label}
                  </NavLink>
                );
              })}
            </nav>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
