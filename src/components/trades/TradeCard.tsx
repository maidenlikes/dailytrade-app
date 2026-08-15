import { Link } from 'react-router-dom';
import { DirectionBadge } from './DirectionBadge';
import { formatSignedCurrency } from '../../lib/currency';
import { formatDate } from '../../lib/dateUtils';
import type { Trade } from '../../types/trade';

export function TradeCard({ trade, currency }: { trade: Trade; currency: string }) {
  const isProfit = trade.pnl >= 0;

  return (
    <Link
      to={`/trades/${trade.id}/edit`}
      className="flex items-center justify-between rounded-xl border border-border bg-surface p-4 transition hover:border-accent"
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-ink">{trade.instrument}</span>
          <DirectionBadge direction={trade.direction} />
        </div>
        <span className="text-xs text-ink-muted">
          {formatDate(trade.entry_time)}
          {trade.strategy_tag ? ` · ${trade.strategy_tag}` : ''}
        </span>
      </div>
      <span className={`font-semibold ${isProfit ? 'text-good-text' : 'text-critical'}`}>
        {formatSignedCurrency(trade.pnl, currency)}
      </span>
    </Link>
  );
}
