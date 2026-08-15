import { Flame } from 'lucide-react';
import type { JourneyStats } from '../../lib/milestones';

export function StreakBadge({ streak }: { streak: JourneyStats['currentStreak'] }) {
  if (!streak.length) return null;

  const isWin = streak.type === 'win';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
        isWin ? 'bg-good-soft text-good-text' : 'bg-critical-soft text-critical'
      }`}
    >
      <Flame size={13} />
      {streak.length} {isWin ? 'trade profit berturut-turut' : 'trade rugi berturut-turut'}
    </span>
  );
}
