import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useTrades } from '../hooks/useTrades';
import { useProfile } from '../hooks/useProfile';
import { TradeFilters } from '../components/trades/TradeFilters';
import { TradeTable } from '../components/trades/TradeTable';
import { TradeCard } from '../components/trades/TradeCard';
import { EmptyState } from '../components/ui/EmptyState';
import { Button } from '../components/ui/Button';
import { Spinner } from '../components/ui/Spinner';
import type { TradeFilters as TradeFiltersValue } from '../types/trade';

export function TradesListPage() {
  const [filters, setFilters] = useState<TradeFiltersValue>({});
  const { data: trades, isLoading } = useTrades(filters);
  const { data: profile } = useProfile();
  const currency = profile?.currency ?? 'IDR';

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-ink">Trades</h1>
        <Link to="/trades/new">
          <Button>
            <Plus size={16} />
            Tambah trade
          </Button>
        </Link>
      </div>

      <TradeFilters value={filters} onChange={setFilters} />

      {isLoading ? (
        <div className="flex justify-center py-12">
          <Spinner />
        </div>
      ) : !trades?.length ? (
        <EmptyState
          title="Belum ada trade"
          description="Mulai catat trade pertamamu untuk membangun journey trading kamu."
          action={
            <Link to="/trades/new">
              <Button>Tambah trade</Button>
            </Link>
          }
        />
      ) : (
        <>
          <TradeTable trades={trades} currency={currency} />
          <div className="flex flex-col gap-3 md:hidden">
            {trades.map((trade) => (
              <TradeCard key={trade.id} trade={trade} currency={currency} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
