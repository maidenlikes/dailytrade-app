import { useState } from 'react';
import { Laugh, Smile, Meh, Frown, Angry, Pencil, Trash2 } from 'lucide-react';
import { formatDate } from '../../lib/dateUtils';
import type { JournalEntry } from '../../types/journal';
import type { Mood } from '../../types/database.types';

const moodConfig: Record<Mood, { icon: typeof Laugh; label: string; tone: string }> = {
  great: { icon: Laugh, label: 'Great', tone: 'text-good-text bg-good-soft' },
  good: { icon: Smile, label: 'Good', tone: 'text-good-text bg-good-soft' },
  neutral: { icon: Meh, label: 'Neutral', tone: 'text-ink-muted bg-surface-2' },
  bad: { icon: Frown, label: 'Bad', tone: 'text-critical bg-critical-soft' },
  terrible: { icon: Angry, label: 'Terrible', tone: 'text-critical bg-critical-soft' },
};

interface JournalEntryCardProps {
  entry: JournalEntry;
  onEdit: () => void;
  onDelete: () => void;
}

export function JournalEntryCard({ entry, onEdit, onDelete }: JournalEntryCardProps) {
  const [expanded, setExpanded] = useState(false);
  const mood = entry.mood ? moodConfig[entry.mood] : null;
  const isLong = entry.content.length > 220;
  const shown = expanded || !isLong ? entry.content : `${entry.content.slice(0, 220)}...`;

  return (
    <div className="rounded-2xl border border-border bg-surface p-4">
      <div className="mb-2 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2">
          {mood && (
            <span className={`flex h-7 w-7 items-center justify-center rounded-full ${mood.tone}`}>
              <mood.icon size={14} />
            </span>
          )}
          <div>
            <p className="text-sm font-semibold text-ink">{entry.title}</p>
            <p className="text-[11px] text-ink-faint">{formatDate(entry.entry_date)}</p>
          </div>
        </div>
        <div className="flex gap-1">
          <button onClick={onEdit} className="rounded-md p-1.5 text-ink-muted hover:bg-surface-2" aria-label="Edit">
            <Pencil size={14} />
          </button>
          <button onClick={onDelete} className="rounded-md p-1.5 text-ink-muted hover:bg-critical-soft hover:text-critical" aria-label="Delete">
            <Trash2 size={14} />
          </button>
        </div>
      </div>
      <p className="whitespace-pre-wrap text-sm text-ink-muted">{shown}</p>
      {isLong && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="mt-1 text-xs font-medium text-accent hover:underline"
        >
          {expanded ? 'Tampilkan lebih sedikit' : 'Baca selengkapnya'}
        </button>
      )}
    </div>
  );
}
