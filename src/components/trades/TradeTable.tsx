import { useNavigate } from 'react-router-dom';
import { DirectionBadge } from './DirectionBadge';
import { formatSignedCurrency } from '../../lib/currency';
import { formatDate } from '../../lib/dateUtils';
import type { Trade } from '../../types/trade';

export function TradeTable({ trades, currency }: { trades: Trade[]; currency: string }) {
  const navigate = useNavigate();

  return (
    <div className="hidden overflow-x-auto rounded-xl border border-border bg-surface md:block">
      <table className="w-full text-left text-sm">
        <thead className="border-b border-border text-xs uppercase text-ink-muted">
          <tr>
            <th className="px-4 py-3 font-medium">Tanggal</th>
            <th className="px-4 py-3 font-medium">Instrumen</th>
            <th className="px-4 py-3 font-medium">Arah</th>
            <th className="px-4 py-3 font-medium">Strategi</th>
            <th className="px-4 py-3 text-right font-medium">P/L</th>
          </tr>
        </thead>
        <tbody>
          {trades.map((trade) => (
            <tr
              key={trade.id}
              onClick={() => navigate(`/trades/${trade.id}/edit`)}
              className="cursor-pointer border-b border-border last:border-0 hover:bg-surface-2"
            >
              <td className="px-4 py-3 text-ink-muted">{formatDate(trade.entry_time)}</td>
              <td className="px-4 py-3 font-medium text-ink">{trade.instrument}</td>
              <td className="px-4 py-3">
                <DirectionBadge direction={trade.direction} />
              </td>
              <td className="px-4 py-3 text-ink-muted">{trade.strategy_tag ?? '-'}</td>
              <td
                className={`px-4 py-3 text-right font-semibold ${
                  trade.pnl >= 0 ? 'text-good-text' : 'text-critical'
                }`}
              >
                {formatSignedCurrency(trade.pnl, currency)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
