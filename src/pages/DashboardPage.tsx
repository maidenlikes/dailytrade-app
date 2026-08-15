import { useTrades } from '../hooks/useTrades';
import { useProfile } from '../hooks/useProfile';
import { useMilestones } from '../hooks/useMilestones';
import { StatsSummaryCards } from '../components/dashboard/StatsSummaryCards';
import { RecentTradesWidget } from '../components/dashboard/RecentTradesWidget';
import { Spinner } from '../components/ui/Spinner';

export function DashboardPage() {
  const { data: trades, isLoading } = useTrades();
  const { data: profile } = useProfile();
  const { stats } = useMilestones(trades, profile?.starting_balance ?? 0);
  const currency = profile?.currency ?? 'IDR';

  if (isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-xl font-semibold text-ink">
          Halo{profile?.display_name ? `, ${profile.display_name}` : ''}
        </h1>
        <p className="text-sm text-ink-muted">Ringkasan progress trading kamu.</p>
      </div>

      <StatsSummaryCards stats={stats} currency={currency} />
      <RecentTradesWidget trades={trades ?? []} currency={currency} />
    </div>
  );
}
