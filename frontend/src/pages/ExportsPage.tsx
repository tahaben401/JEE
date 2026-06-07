import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Sheet, Download, type LucideIcon } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/components/ui/Toast';
import { downloadFile } from '@/lib/download';
import { extractErrorMessage } from '@/lib/api';

interface ExportTarget {
  key: string;
  icon: LucideIcon;
  title: string;
  description: string;
  url: string;
  filename: string;
  tint: string;
}

const TARGETS: ExportTarget[] = [
  {
    key: 'pdf',
    icon: FileText,
    title: 'Catalogue en PDF',
    description: 'Un document imprimable de l’ensemble du catalogue, idéal pour l’affichage ou l’archivage.',
    url: '/api/export/livres/pdf',
    filename: 'livres.pdf',
    tint: 'bg-danger-soft text-danger',
  },
  {
    key: 'excel',
    icon: Sheet,
    title: 'Catalogue en Excel',
    description: 'Un tableur exploitable pour le tri, les filtres et les analyses du fonds documentaire.',
    url: '/api/export/livres/excel',
    filename: 'livres.xlsx',
    tint: 'bg-success-soft text-success',
  },
];

export function ExportsPage() {
  const { toast } = useToast();
  const [pending, setPending] = useState<string | null>(null);

  async function handleDownload(target: ExportTarget) {
    setPending(target.key);
    try {
      await downloadFile(target.url, target.filename);
      toast(`Export ${target.key.toUpperCase()} téléchargé.`, 'success');
    } catch (err) {
      toast(extractErrorMessage(err, 'Échec de l’export.'), 'error');
    } finally {
      setPending(null);
    }
  }

  return (
    <div>
      <PageHeader
        eyebrow="Rapports"
        title="Exports"
        description="Générez et téléchargez le catalogue dans le format de votre choix."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {TARGETS.map((target, i) => {
          const Icon = target.icon;
          return (
            <motion.div
              key={target.key}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
            >
              <Card className="flex h-full flex-col">
                <CardBody className="flex h-full flex-col">
                  <span className={`grid h-12 w-12 place-items-center rounded-xl ${target.tint}`}>
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 font-serif text-lg font-semibold tracking-tight text-ink">
                    {target.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-[13.5px] leading-relaxed text-ink-soft">
                    {target.description}
                  </p>
                  <div className="mt-5">
                    <Button
                      onClick={() => handleDownload(target)}
                      loading={pending === target.key}
                      disabled={pending !== null && pending !== target.key}
                    >
                      <Download className="h-4 w-4" />
                      Télécharger
                    </Button>
                  </div>
                </CardBody>
              </Card>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
