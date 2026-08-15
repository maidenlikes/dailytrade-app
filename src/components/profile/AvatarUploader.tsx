import { useRef } from 'react';
import { UserRound, Camera } from 'lucide-react';
import { useImageUpload } from '../../hooks/useImageUpload';
import { useUpdateProfile } from '../../hooks/useProfile';
import { Spinner } from '../ui/Spinner';

export function AvatarUploader({ avatarUrl }: { avatarUrl: string | null }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const upload = useImageUpload('avatars');
  const updateProfile = useUpdateProfile();

  const handleFile = async (file: File | undefined) => {
    if (!file) return;
    const url = await upload.mutateAsync(file);
    await updateProfile.mutateAsync({ avatar_url: url });
  };

  const busy = upload.isPending || updateProfile.isPending;

  return (
    <button
      type="button"
      onClick={() => inputRef.current?.click()}
      disabled={busy}
      className="group relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-2 border-white/30 bg-white/10 text-white shadow-lg disabled:opacity-70"
    >
      {avatarUrl ? (
        <img src={avatarUrl} alt="Avatar" className="h-full w-full object-cover" />
      ) : (
        <UserRound size={32} />
      )}
      <span className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition group-hover:opacity-100">
        {busy ? <Spinner size={18} /> : <Camera size={18} />}
      </span>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => handleFile(e.target.files?.[0])}
      />
    </button>
  );
}
