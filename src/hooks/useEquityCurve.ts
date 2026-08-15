import { useMemo } from 'react';
import { buildEquityCurve } from '../lib/equityCurve';
import type { Trade } from '../types/trade';

export function useEquityCurve(trades: Trade[] | undefined, startingBalance: number) {
  return useMemo(() => buildEquityCurve(trades ?? [], startingBalance), [trades, startingBalance]);
}
