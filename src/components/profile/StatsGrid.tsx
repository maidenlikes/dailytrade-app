import { TrendingUp, Target, Flame, Trophy, Skull, Award } from 'lucide-react';
import { formatSignedCurrency, formatPercent } from '../../lib/currency';
import type { JourneyStats } from '../../lib/milestones';

type Tone = 'good' | 'critical' | 'accent';

export function StatsGrid({ stats, currency }: { stats: JourneyStats; currency: string }) {
  const cards: Array<{ label: string; value: string; icon: typeof TrendingUp; tone: Tone }> = [
    {
      label: 'Total P/L',
      value: formatSignedCurrency(stats.totalPnl, currency),
      icon: TrendingUp,
      tone: stats.totalPnl >= 0 ? 'good' : 'critical',
    },
    { label: 'Win rate', value: formatPercent(stats.winRate), icon: Target, tone: 'accent' },
    {
      label: 'Streak saat ini',
      value: stats.currentStreak.length
        ? `${stats.currentStreak.length} ${stats.currentStreak.type === 'win' ? 'menang' : 'kalah'}`
        : '-',
      icon: Flame,
      tone: stats.currentStreak.type === 'win' ? 'good' : 'critical',
    },
    {
      label: 'Longest win streak',
      value: stats.longestWinStreak ? `${stats.longestWinStreak}x` : '-',
      icon: Award,
      tone: 'good',
    },
    {
      label: 'Biggest win',
      value: stats.biggestWin ? formatSignedCurrency(stats.biggestWin.pnl, currency) : '-',
      icon: Trophy,
      tone: 'good',
    },
    {
      label: 'Biggest loss',
      value: stats.biggestLoss ? formatSignedCurrency(stats.biggestLoss.pnl, currency) : '-',
      icon: Skull,
      tone: 'critical',
    },
  ];

  const toneClasses: Record<Tone, string> = {
    good: 'bg-good-soft text-good',
    critical: 'bg-critical-soft text-critical',
    accent: 'bg-accent-soft text-accent',
  };

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
      {cards.map(({ label, value, icon: Icon, tone }) => (
        <div key={label} className="rounded-2xl border border-border bg-surface p-4">
          <div className={`mb-3 flex h-8 w-8 items-center justify-center rounded-lg ${toneClasses[tone]}`}>
            <Icon size={16} />
          </div>
          <p className="text-xs text-ink-muted">{label}</p>
          <p className="text-lg font-semibold text-ink">{value}</p>
        </div>
      ))}
    </div>
  );
}
