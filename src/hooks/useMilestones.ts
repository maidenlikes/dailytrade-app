import { useMemo } from 'react';
import { computeMilestones, computeStats } from '../lib/milestones';
import type { Trade } from '../types/trade';

export function useMilestones(trades: Trade[] | undefined, startingBalance: number) {
  const stats = useMemo(() => computeStats(trades ?? []), [trades]);
  const milestones = useMemo(
    () => computeMilestones(trades ?? [], startingBalance),
    [trades, startingBalance]
  );
  return { stats, milestones };
}
