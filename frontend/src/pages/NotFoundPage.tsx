import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/Button';
import { LogoMark } from '@/components/brand/Logo';

export function NotFoundPage() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
      <LogoMark className="h-12 w-12" />
      <p className="mt-8 font-serif text-[64px] font-semibold leading-none tracking-tight text-ink">
        404
      </p>
      <p className="mt-3 max-w-sm text-[15px] text-ink-soft">
        Cette page n'existe pas — ou a été déplacée dans un autre rayon.
      </p>
      <Link to="/" className="mt-7">
        <Button variant="primary">Retour à l'accueil</Button>
      </Link>
    </div>
  );
}
