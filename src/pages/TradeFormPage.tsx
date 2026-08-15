import { useNavigate, useParams } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import { useTrade, useCreateTrade, useUpdateTrade, useDeleteTrade } from '../hooks/useTrades';
import { TradeForm } from '../components/trades/TradeForm';
import type { TradeFormValues } from '../components/trades/TradeForm';
import { Button } from '../components/ui/Button';
import { Spinner } from '../components/ui/Spinner';
import { useToast } from '../components/ui/ToastProvider';

export function TradeFormPage() {
  const { id } = useParams<{ id: string }>();
  const isEditing = !!id;
  const navigate = useNavigate();
  const { showToast } = useToast();

  const { data: trade, isLoading } = useTrade(id);
  const createTrade = useCreateTrade();
  const updateTrade = useUpdateTrade();
  const deleteTrade = useDeleteTrade();

  const handleSubmit = async (values: TradeFormValues, screenshotPath: string | null) => {
    const payload = {
      instrument: values.instrument,
      direction: values.direction,
      entry_price: values.entry_price,
      exit_price: values.exit_price ?? null,
      position_size: values.position_size,
      pnl: values.pnl,
      status: values.status,
      entry_time: new Date(values.entry_time).toISOString(),
      exit_time: values.exit_time ? new Date(values.exit_time).toISOString() : null,
      strategy_tag: values.strategy_tag || null,
      notes: values.notes || null,
      screenshot_url: screenshotPath,
    };

    try {
      if (isEditing && id) {
        await updateTrade.mutateAsync({ id, updates: payload });
        showToast('Trade berhasil diperbarui');
      } else {
        await createTrade.mutateAsync(payload);
        showToast('Trade berhasil ditambahkan');
      }
      navigate('/trades');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Gagal menyimpan trade', 'error');
    }
  };

  const handleDelete = async () => {
    if (!id) return;
    if (!confirm('Hapus trade ini?')) return;
    await deleteTrade.mutateAsync(id);
    showToast('Trade dihapus');
    navigate('/trades');
  };

  if (isEditing && isLoading) {
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col gap-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold text-ink">
          {isEditing ? 'Edit trade' : 'Tambah trade'}
        </h1>
        {isEditing && (
          <Button variant="danger" onClick={handleDelete} loading={deleteTrade.isPending}>
            <Trash2 size={16} />
            Hapus
          </Button>
        )}
      </div>

      <TradeForm
        defaultValues={trade}
        submitting={createTrade.isPending || updateTrade.isPending}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
