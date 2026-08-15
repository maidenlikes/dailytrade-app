import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Input, Textarea } from '../ui/Input';
import { Button } from '../ui/Button';
import type { Profile } from '../../types/profile';

const schema = z.object({
  display_name: z.string().min(1, 'Wajib diisi'),
  starting_balance: z
    .string()
    .min(1, 'Wajib diisi')
    .transform(Number)
    .refine((v) => !Number.isNaN(v) && v >= 0, 'Tidak boleh negatif'),
  currency: z.string().min(1, 'Wajib diisi'),
  bio: z.string().optional(),
});

type ProfileEditFormInput = z.input<typeof schema>;
export type ProfileEditFormValues = z.output<typeof schema>;

interface ProfileEditFormProps {
  profile: Profile;
  submitting?: boolean;
  onSubmit: (values: ProfileEditFormValues) => Promise<void>;
}

export function ProfileEditForm({ profile, submitting, onSubmit }: ProfileEditFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ProfileEditFormInput, unknown, ProfileEditFormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      display_name: profile.display_name ?? '',
      starting_balance: String(profile.starting_balance),
      currency: profile.currency,
      bio: profile.bio ?? '',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input label="Nama" error={errors.display_name?.message} {...register('display_name')} />
      <div className="grid grid-cols-2 gap-4">
        <Input
          label="Modal awal"
          type="number"
          step="any"
          error={errors.starting_balance?.message}
          {...register('starting_balance')}
        />
        <Input label="Mata uang" placeholder="IDR" error={errors.currency?.message} {...register('currency')} />
      </div>
      <Textarea label="Bio (opsional)" rows={3} {...register('bio')} />
      <Button type="submit" loading={submitting} className="w-full">
        Simpan profil
      </Button>
    </form>
  );
}
