import { useState } from 'react';
import { Plus } from 'lucide-react';
import {
  useJournalEntries,
  useCreateJournalEntry,
  useUpdateJournalEntry,
  useDeleteJournalEntry,
} from '../../hooks/useJournalEntries';
import { JournalEntryCard } from './JournalEntryCard';
import { JournalEntryForm } from './JournalEntryForm';
import type { JournalEntryFormValues } from './JournalEntryForm';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { EmptyState } from '../ui/EmptyState';
import { Spinner } from '../ui/Spinner';
import { useToast } from '../ui/ToastProvider';
import type { JournalEntry } from '../../types/journal';

export function JournalFeed() {
  const { data: entries, isLoading } = useJournalEntries();
  const createEntry = useCreateJournalEntry();
  const updateEntry = useUpdateJournalEntry();
  const deleteEntry = useDeleteJournalEntry();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingEntry, setEditingEntry] = useState<JournalEntry | null>(null);

  const openCreate = () => {
    setEditingEntry(null);
    setModalOpen(true);
  };

  const openEdit = (entry: JournalEntry) => {
    setEditingEntry(entry);
    setModalOpen(true);
  };

  const handleSubmit = async (values: JournalEntryFormValues) => {
    try {
      if (editingEntry) {
        await updateEntry.mutateAsync({ id: editingEntry.id, updates: values });
        showToast('Jurnal diperbarui');
      } else {
        await createEntry.mutateAsync(values);
        showToast('Jurnal ditambahkan');
      }
      setModalOpen(false);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Gagal menyimpan jurnal', 'error');
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Hapus catatan jurnal ini?')) return;
    await deleteEntry.mutateAsync(id);
    showToast('Jurnal dihapus');
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-ink">Journal</h2>
        <Button variant="secondary" onClick={openCreate}>
          <Plus size={16} />
          Tulis jurnal
        </Button>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-8">
          <Spinner />
        </div>
      ) : !entries?.length ? (
        <EmptyState
          title="Belum ada catatan jurnal"
          description="Tulis refleksi harian tentang trading kamu — insight, pelajaran, atau mood hari ini."
          action={<Button onClick={openCreate}>Tulis jurnal pertama</Button>}
        />
      ) : (
        <div className="flex flex-col gap-3">
          {entries.map((entry) => (
            <JournalEntryCard
              key={entry.id}
              entry={entry}
              onEdit={() => openEdit(entry)}
              onDelete={() => handleDelete(entry.id)}
            />
          ))}
        </div>
      )}

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editingEntry ? 'Edit jurnal' : 'Tulis jurnal'}>
        <JournalEntryForm
          defaultValues={editingEntry ?? undefined}
          submitting={createEntry.isPending || updateEntry.isPending}
          onSubmit={handleSubmit}
        />
      </Modal>
    </div>
  );
}
