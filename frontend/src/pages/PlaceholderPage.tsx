import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface PlaceholderPageProps {
  eyebrow: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export function PlaceholderPage({ eyebrow, title, description, icon: Icon }: PlaceholderPageProps) {
  return (
    <div>
      <PageHeader eyebrow={eyebrow} title={title} description={description} />
      <Card>
        <CardBody className="flex flex-col items-center gap-5 py-20 text-center">
          <motion.span
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid h-16 w-16 place-items-center rounded-2xl border border-accent-line bg-accent-soft text-accent"
          >
            <Icon className="h-7 w-7" />
          </motion.span>
          <div className="max-w-sm">
            <h3 className="font-serif text-xl font-semibold text-ink">Bientôt disponible</h3>
            <p className="mt-2 text-[14px] leading-relaxed text-ink-soft">
              Ce module fait partie des prochaines étapes. Les fondations, l'authentification
              et le tableau de bord sont déjà en place.
            </p>
          </div>
          <Badge tone="accent">En préparation</Badge>
        </CardBody>
      </Card>
    </div>
  );
}
