import { Link } from 'react-router-dom';
import { TradeCard } from '../trades/TradeCard';
import { EmptyState } from '../ui/EmptyState';
import { Button } from '../ui/Button';
import type { Trade } from '../../types/trade';

export function RecentTradesWidget({ trades, currency }: { trades: Trade[]; currency: string }) {
  const recent = trades.slice(0, 5);

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-ink">Trade terbaru</h2>
        <Link to="/trades" className="text-xs text-accent hover:underline">
          Lihat semua
        </Link>
      </div>

      {recent.length === 0 ? (
        <EmptyState
          title="Belum ada trade"
          description="Tambahkan trade pertama kamu untuk mulai membangun journey."
          action={
            <Link to="/trades/new">
              <Button>Tambah trade</Button>
            </Link>
          }
        />
      ) : (
        <div className="flex flex-col gap-2">
          {recent.map((trade) => (
            <TradeCard key={trade.id} trade={trade} currency={currency} />
          ))}
        </div>
      )}
    </div>
  );
}
