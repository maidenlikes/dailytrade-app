import { useState } from 'react';
import { Pencil } from 'lucide-react';
import { useProfile, useUpdateProfile } from '../hooks/useProfile';
import { useTrades } from '../hooks/useTrades';
import { useEquityCurve } from '../hooks/useEquityCurve';
import { useMilestones } from '../hooks/useMilestones';
import { AvatarUploader } from '../components/profile/AvatarUploader';
import { StatsGrid } from '../components/profile/StatsGrid';
import { StreakBadge } from '../components/profile/StreakBadge';
import { EquityCurveChart } from '../components/profile/EquityCurveChart';
import { MilestoneTimeline } from '../components/profile/MilestoneTimeline';
import { JournalFeed } from '../components/profile/JournalFeed';
import { ProfileEditForm } from '../components/profile/ProfileEditForm';
import type { ProfileEditFormValues } from '../components/profile/ProfileEditForm';
import { Modal } from '../components/ui/Modal';
import { Spinner } from '../components/ui/Spinner';
import { useToast } from '../components/ui/ToastProvider';
import { formatCurrency } from '../lib/currency';

export function ProfilePage() {
  const { data: profile, isLoading: profileLoading } = useProfile();
  const updateProfile = useUpdateProfile();
  const { data: trades } = useTrades();
  const { showToast } = useToast();
  const [editOpen, setEditOpen] = useState(false);

  const startingBalance = profile?.starting_balance ?? 0;
  const currency = profile?.currency ?? 'IDR';
  const equityCurve = useEquityCurve(trades, startingBalance);
  const { stats, milestones } = useMilestones(trades, startingBalance);

  const handleProfileSubmit = async (values: ProfileEditFormValues) => {
    try {
      await updateProfile.mutateAsync(values);
      showToast('Profil berhasil diperbarui');
      setEditOpen(false);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Gagal memperbarui profil', 'error');
    }
  };

  if (profileLoading || !profile) {
    return (
      <div className="flex justify-center py-12">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div
        className="relative overflow-hidden rounded-3xl p-6 text-white"
        style={{ background: 'var(--gradient-hero)' }}
      >
        <div className="flex items-center gap-4">
          <AvatarUploader avatarUrl={profile.avatar_url} />
          <div className="flex flex-1 flex-col gap-1">
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-bold">{profile.display_name || 'Trader'}</h1>
              <button
                onClick={() => setEditOpen(true)}
                className="rounded-full p-1.5 hover:bg-white/15"
                aria-label="Edit profile"
              >
                <Pencil size={14} />
              </button>
            </div>
            <p className="text-sm text-white/80">
              Modal awal: {formatCurrency(profile.starting_balance, profile.currency)}
            </p>
            {profile.bio && <p className="max-w-md text-sm text-white/70">{profile.bio}</p>}
            <div className="mt-1">
              <StreakBadge streak={stats.currentStreak} />
            </div>
          </div>
        </div>
      </div>

      <StatsGrid stats={stats} currency={currency} />
      <EquityCurveChart data={equityCurve} startingBalance={startingBalance} currency={currency} />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-3 text-sm font-semibold text-ink">Journey milestones</h2>
          <MilestoneTimeline milestones={milestones} />
        </div>
        <JournalFeed />
      </div>

      <Modal open={editOpen} onClose={() => setEditOpen(false)} title="Edit profil">
        <ProfileEditForm profile={profile} submitting={updateProfile.isPending} onSubmit={handleProfileSubmit} />
      </Modal>
    </div>
  );
}
