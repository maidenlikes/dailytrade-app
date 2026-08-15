import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '../../hooks/useAuth';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';

const schema = z.object({
  email: z.string().email('Email tidak valid'),
  password: z.string().min(6, 'Minimal 6 karakter'),
});

type FormValues = z.infer<typeof schema>;

export function SignupForm() {
  const { signUp } = useAuth();
  const [formError, setFormError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setFormError(null);
    try {
      await signUp(values.email, values.password);
      setDone(true);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Gagal daftar');
    }
  };

  if (done) {
    return (
      <p className="text-sm text-ink-muted">
        Cek email kamu untuk konfirmasi akun, lalu login setelah dikonfirmasi.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        label="Email"
        type="email"
        autoComplete="email"
        error={errors.email?.message}
        {...register('email')}
      />
      <Input
        label="Password"
        type="password"
        autoComplete="new-password"
        error={errors.password?.message}
        {...register('password')}
      />
      {formError && <p className="text-sm text-critical">{formError}</p>}
      <Button type="submit" loading={isSubmitting} className="w-full">
        Daftar
      </Button>
    </form>
  );
}
