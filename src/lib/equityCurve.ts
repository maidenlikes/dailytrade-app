import type { Trade } from '../types/trade';

export interface EquityPoint {
  date: string;
  balance: number;
  pnl: number;
  tradeId: string;
}

function tradeTimeKey(trade: Trade) {
  return trade.exit_time ?? trade.entry_time;
}

export function sortTradesByTime(trades: Trade[]) {
  return [...trades].sort(
    (a, b) => new Date(tradeTimeKey(a)).getTime() - new Date(tradeTimeKey(b)).getTime()
  );
}

export function buildEquityCurve(trades: Trade[], startingBalance: number): EquityPoint[] {
  const closed = sortTradesByTime(trades.filter((t) => t.status === 'closed'));
  let running = startingBalance;
  return closed.map((trade) => {
    running += trade.pnl;
    return {
      date: tradeTimeKey(trade),
      balance: running,
      pnl: trade.pnl,
      tradeId: trade.id,
    };
  });
}
