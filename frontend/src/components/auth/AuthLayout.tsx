import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { Logo, LogoMark } from '@/components/brand/Logo';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

/**
 * Coquille des écrans d'authentification : volet éditorial à gauche (constant,
 * pour une transition login ↔ inscription fluide) et formulaire à droite.
 */
export function AuthLayout({ children }: { children: ReactNode }) {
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
          {children}
        </motion.div>
      </main>
    </div>
  );
}
