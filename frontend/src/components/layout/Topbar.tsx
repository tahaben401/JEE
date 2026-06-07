import { Menu, Search } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const TODAY = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
}).format(new Date());

export function Topbar({ onOpenMenu }: { onOpenMenu: () => void }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-border bg-bg/80 px-4 backdrop-blur-md sm:px-6">
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Ouvrir le menu"
        className="grid h-9 w-9 place-items-center rounded-lg border border-border text-ink-soft lg:hidden"
      >
        <Menu className="h-[18px] w-[18px]" />
      </button>

      <div className="hidden flex-col leading-tight sm:flex">
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-faint">
          {TODAY}
        </span>
        <span className="font-serif text-[15px] font-semibold text-ink">Espace de gestion</span>
      </div>

      <div className="ml-auto flex items-center gap-2">
        <button
          type="button"
          className="hidden h-9 items-center gap-2 rounded-lg border border-border bg-surface px-3 text-[13px] text-ink-faint transition-colors hover:border-border-strong md:flex"
        >
          <Search className="h-4 w-4" />
          <span>Rechercher</span>
          <kbd className="ml-2 rounded border border-border bg-surface-2 px-1.5 py-0.5 font-sans text-[10px] font-medium text-ink-faint">
            ⌘K
          </kbd>
        </button>
        <ThemeToggle />
      </div>
    </header>
  );
}
