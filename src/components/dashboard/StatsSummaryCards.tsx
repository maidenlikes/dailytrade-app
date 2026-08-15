import { TrendingUp, Target, Flame, ListChecks } from 'lucide-react';
import { formatSignedCurrency, formatPercent } from '../../lib/currency';
import type { JourneyStats } from '../../lib/milestones';

export function StatsSummaryCards({ stats, currency }: { stats: JourneyStats; currency: string }) {
  const cards = [
    {
      label: 'Total P/L',
      value: formatSignedCurrency(stats.totalPnl, currency),
      icon: TrendingUp,
      tone: stats.totalPnl >= 0 ? 'good' : 'critical',
    },
    {
      label: 'Win rate',
      value: formatPercent(stats.winRate),
      icon: Target,
      tone: 'accent',
    },
    {
      label: 'Streak saat ini',
      value: stats.currentStreak.length
        ? `${stats.currentStreak.length} ${stats.currentStreak.type === 'win' ? 'menang' : 'kalah'}`
        : '-',
      icon: Flame,
      tone: stats.currentStreak.type === 'win' ? 'good' : 'critical',
    },
    {
      label: 'Total trade',
      value: String(stats.tradeCount),
      icon: ListChecks,
      tone: 'accent',
    },
  ] as const;

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {cards.map(({ label, value, icon: Icon, tone }) => (
        <div key={label} className="rounded-2xl border border-border bg-surface p-4">
          <div
            className={`mb-3 flex h-8 w-8 items-center justify-center rounded-lg ${
              tone === 'good'
                ? 'bg-good-soft text-good'
                : tone === 'critical'
                  ? 'bg-critical-soft text-critical'
                  : 'bg-accent-soft text-accent'
            }`}
          >
            <Icon size={16} />
          </div>
          <p className="text-xs text-ink-muted">{label}</p>
          <p className="text-lg font-semibold text-ink">{value}</p>
        </div>
      ))}
    </div>
  );
}
