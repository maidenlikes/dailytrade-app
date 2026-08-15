import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import type { Direction } from '../../types/database.types';

export function DirectionBadge({ direction }: { direction: Direction }) {
  const isLong = direction === 'long';
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
        isLong ? 'bg-good-soft text-good' : 'bg-critical-soft text-critical'
      }`}
    >
      {isLong ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
      {isLong ? 'Long' : 'Short'}
    </span>
  );
}
