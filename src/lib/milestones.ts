import type { Trade } from '../types/trade';
import { sortTradesByTime } from './equityCurve';
import { monthBucketKey, weekBucketKey } from './dateUtils';

export type MilestoneIcon = 'trophy' | 'flame' | 'star' | 'skull' | 'calendar';

export interface Milestone {
  id: string;
  date: string;
  title: string;
  description: string;
  icon: MilestoneIcon;
}

export interface JourneyStats {
  totalPnl: number;
  tradeCount: number;
  winRate: number;
  wins: number;
  losses: number;
  currentStreak: { type: 'win' | 'loss' | 'none'; length: number };
  longestWinStreak: number;
  longestLossStreak: number;
  biggestWin: Trade | null;
  biggestLoss: Trade | null;
}

const STREAK_THRESHOLDS = [3, 5, 10, 20, 50];
const EQUITY_MULTIPLES = [1.1, 1.25, 1.5, 2, 3, 5, 10];

function tradeTimeKey(trade: Trade) {
  return trade.exit_time ?? trade.entry_time;
}

export function computeStats(trades: Trade[]): JourneyStats {
  const closed = sortTradesByTime(trades.filter((t) => t.status === 'closed'));

  let totalPnl = 0;
  let wins = 0;
  let losses = 0;
  let biggestWin: Trade | null = null;
  let biggestLoss: Trade | null = null;
  let currentType: 'win' | 'loss' | 'none' = 'none';
  let currentLength = 0;
  let longestWinStreak = 0;
  let longestLossStreak = 0;

  for (const trade of closed) {
    totalPnl += trade.pnl;

    if (trade.pnl > 0) {
      wins += 1;
      if (!biggestWin || trade.pnl > biggestWin.pnl) biggestWin = trade;
      currentLength = currentType === 'win' ? currentLength + 1 : 1;
      currentType = 'win';
      longestWinStreak = Math.max(longestWinStreak, currentLength);
    } else if (trade.pnl < 0) {
      losses += 1;
      if (!biggestLoss || trade.pnl < biggestLoss.pnl) biggestLoss = trade;
      currentLength = currentType === 'loss' ? currentLength + 1 : 1;
      currentType = 'loss';
      longestLossStreak = Math.max(longestLossStreak, currentLength);
    } else {
      currentType = 'none';
      currentLength = 0;
    }
  }

  return {
    totalPnl,
    tradeCount: closed.length,
    winRate: closed.length ? (wins / closed.length) * 100 : 0,
    wins,
    losses,
    currentStreak: { type: currentType, length: currentLength },
    longestWinStreak,
    longestLossStreak,
    biggestWin,
    biggestLoss,
  };
}

function groupBestBucket(
  closed: Trade[],
  bucketKey: (trade: Trade) => string
): { key: string; pnl: number; date: string } | null {
  const buckets = new Map<string, { pnl: number; date: string }>();
  for (const trade of closed) {
    const key = bucketKey(trade);
    const existing = buckets.get(key);
    if (existing) {
      existing.pnl += trade.pnl;
    } else {
      buckets.set(key, { pnl: trade.pnl, date: tradeTimeKey(trade) });
    }
  }
  let best: { key: string; pnl: number; date: string } | null = null;
  for (const [key, value] of buckets) {
    if (!best || value.pnl > best.pnl) best = { key, ...value };
  }
  return best;
}

export function computeMilestones(trades: Trade[], startingBalance: number): Milestone[] {
  const closed = sortTradesByTime(trades.filter((t) => t.status === 'closed'));
  const milestones: Milestone[] = [];

  const firstProfit = closed.find((t) => t.pnl > 0);
  if (firstProfit) {
    milestones.push({
      id: `first-profit-${firstProfit.id}`,
      date: tradeTimeKey(firstProfit),
      title: 'First profit',
      description: `Profit pertama: ${firstProfit.instrument}`,
      icon: 'star',
    });
  }

  // Win streak threshold badges: recorded the first time each threshold is reached, in order.
  let currentWinStreak = 0;
  const reachedThresholds = new Set<number>();
  for (const trade of closed) {
    if (trade.pnl > 0) {
      currentWinStreak += 1;
      for (const threshold of STREAK_THRESHOLDS) {
        if (currentWinStreak === threshold && !reachedThresholds.has(threshold)) {
          reachedThresholds.add(threshold);
          milestones.push({
            id: `streak-${threshold}-${trade.id}`,
            date: tradeTimeKey(trade),
            title: `${threshold} winning streak`,
            description: `${threshold} trade profit berturut-turut`,
            icon: 'flame',
          });
        }
      }
    } else if (trade.pnl < 0) {
      currentWinStreak = 0;
    }
  }

  // Equity multiple milestones: first crossing of each configured multiple of starting balance.
  if (startingBalance > 0) {
    let running = startingBalance;
    const reachedMultiples = new Set<number>();
    for (const trade of closed) {
      running += trade.pnl;
      for (const multiple of EQUITY_MULTIPLES) {
        const target = startingBalance * multiple;
        if (running >= target && !reachedMultiples.has(multiple)) {
          reachedMultiples.add(multiple);
          milestones.push({
            id: `equity-${multiple}-${trade.id}`,
            date: tradeTimeKey(trade),
            title: `Balance mencapai ${multiple}x modal awal`,
            description: `Equity tumbuh dari titik awal menjadi ${multiple}x`,
            icon: 'trophy',
          });
        }
      }
    }
  }

  const stats = computeStats(trades);
  if (stats.biggestWin) {
    milestones.push({
      id: `biggest-win-${stats.biggestWin.id}`,
      date: tradeTimeKey(stats.biggestWin),
      title: 'Biggest win',
      description: `Trade terbaik sejauh ini: ${stats.biggestWin.instrument}`,
      icon: 'trophy',
    });
  }

  const bestWeek = groupBestBucket(closed, (t) => weekBucketKey(tradeTimeKey(t)));
  if (bestWeek && bestWeek.pnl > 0) {
    milestones.push({
      id: `best-week-${bestWeek.key}`,
      date: bestWeek.date,
      title: 'Best week',
      description: `Minggu paling profitable sejauh ini`,
      icon: 'calendar',
    });
  }

  const bestMonth = groupBestBucket(closed, (t) => monthBucketKey(tradeTimeKey(t)));
  if (bestMonth && bestMonth.pnl > 0) {
    milestones.push({
      id: `best-month-${bestMonth.key}`,
      date: bestMonth.date,
      title: 'Best month',
      description: `Bulan paling profitable sejauh ini`,
      icon: 'calendar',
    });
  }

  return milestones.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}
