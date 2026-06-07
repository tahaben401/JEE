import {
  BookMarked,
  BookOpen,
  Library,
  TriangleAlert,
  Users,
  RefreshCw,
} from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { StatTile } from '@/components/dashboard/StatTile';
import { AvailabilityPanel } from '@/components/dashboard/AvailabilityPanel';
import { LoansPanel } from '@/components/dashboard/LoansPanel';
import { Card, CardBody } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { useDashboardStats } from '@/features/dashboard/dashboard.api';
import { useAuth } from '@/features/auth/AuthContext';
import { extractErrorMessage } from '@/lib/api';

function greeting(): string {
  const h = new Date().getHours();
  if (h < 12) return 'Bonjour';
  if (h < 18) return 'Bon après-midi';
  return 'Bonsoir';
}

export function DashboardPage() {
  const { user } = useAuth();
  const { data, isLoading, isError, error, refetch, isFetching } = useDashboardStats();
  const name = user?.email.split('@')[0] ?? '';

  return (
    <div>
      <PageHeader
        eyebrow="Tableau de bord"
        title={`${greeting()}, ${name}`}
        description="Une vue d'ensemble de l'activité de la bibliothèque, en temps réel."
        actions={
          <Button variant="secondary" size="sm" onClick={() => refetch()} loading={isFetching}>
            <RefreshCw className="h-4 w-4" />
            Actualiser
          </Button>
        }
      />

      {isError ? (
        <Card>
          <CardBody className="flex flex-col items-center gap-4 py-14 text-center">
            <span className="grid h-12 w-12 place-items-center rounded-full bg-danger-soft text-danger">
              <TriangleAlert className="h-6 w-6" />
            </span>
            <div>
              <p className="font-serif text-lg font-semibold text-ink">
                Impossible de charger les statistiques
              </p>
              <p className="mx-auto mt-1 max-w-sm text-[14px] text-ink-soft">
                {extractErrorMessage(error)}
              </p>
            </div>
            <Button variant="primary" size="sm" onClick={() => refetch()}>
              Réessayer
            </Button>
          </CardBody>
        </Card>
      ) : isLoading ? (
        <DashboardSkeleton />
      ) : data ? (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatTile
              label="Livres au catalogue"
              value={data.totalLivres}
              icon={BookMarked}
              hint="titres référencés"
              tone="accent"
              index={0}
            />
            <StatTile
              label="Exemplaires dispo."
              value={data.exemplairesDisponibles}
              icon={Library}
              hint="prêts à être empruntés"
              index={1}
            />
            <StatTile
              label="Emprunts en cours"
              value={data.empruntsEnCours}
              icon={BookOpen}
              hint="sorties actives"
              index={2}
            />
            <StatTile
              label="En retard"
              value={data.empruntsEnRetard}
              icon={TriangleAlert}
              hint="à relancer"
              tone={data.empruntsEnRetard > 0 ? 'danger' : 'default'}
              index={3}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <AvailabilityPanel
              disponibles={data.exemplairesDisponibles}
              empruntes={data.empruntsEnCours}
            />
            <LoansPanel enCours={data.empruntsEnCours} enRetard={data.empruntsEnRetard} />
          </div>

          <Card>
            <CardBody className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-lg bg-surface-2 text-ink-soft">
                  <Users className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-serif text-lg font-semibold text-ink font-tabular">
                    {data.totalUsers}
                  </p>
                  <p className="text-[13px] text-ink-soft">membres inscrits</p>
                </div>
              </div>
              <p className="max-w-md text-[13.5px] leading-relaxed text-ink-faint">
                Les chiffres se mettent à jour automatiquement à chaque emprunt, retour ou
                ajout au catalogue.
              </p>
            </CardBody>
          </Card>
        </div>
      ) : null}
    </div>
  );
}

function DashboardSkeleton() {
  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <Card key={i}>
            <CardBody>
              <div className="flex items-center justify-between">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-9 w-9 rounded-lg" />
              </div>
              <Skeleton className="mt-5 h-9 w-20" />
              <Skeleton className="mt-3 h-3 w-28" />
            </CardBody>
          </Card>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <Skeleton className="h-56 rounded-xl" />
        <Skeleton className="h-56 rounded-xl" />
      </div>
    </div>
  );
}
