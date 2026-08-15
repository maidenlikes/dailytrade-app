import { Trophy, Flame, Star, Calendar } from 'lucide-react';
import { formatDate } from '../../lib/dateUtils';
import { EmptyState } from '../ui/EmptyState';
import type { Milestone, MilestoneIcon } from '../../lib/milestones';

const iconMap: Record<MilestoneIcon, typeof Trophy> = {
  trophy: Trophy,
  flame: Flame,
  star: Star,
  skull: Trophy,
  calendar: Calendar,
};

export function MilestoneTimeline({ milestones }: { milestones: Milestone[] }) {
  if (milestones.length === 0) {
    return (
      <EmptyState
        title="Belum ada milestone"
        description="Milestone akan muncul otomatis begitu kamu mulai mencatat trade profit."
      />
    );
  }

  return (
    <ol className="relative flex flex-col gap-6 border-l border-border pl-6">
      {milestones.map((milestone) => {
        const Icon = iconMap[milestone.icon];
        return (
          <li key={milestone.id} className="relative">
            <span className="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full bg-accent-soft text-accent ring-4 ring-bg">
              <Icon size={13} />
            </span>
            <p className="text-sm font-semibold text-ink">{milestone.title}</p>
            <p className="text-xs text-ink-muted">{milestone.description}</p>
            <p className="mt-0.5 text-[11px] text-ink-faint">{formatDate(milestone.date)}</p>
          </li>
        );
      })}
    </ol>
  );
}
