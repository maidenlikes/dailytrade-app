import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '../hooks/useAuth';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

const schema = z.object({ email: z.string().email('Email tidak valid') });
type FormValues = z.infer<typeof schema>;

export function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const [sent, setSent] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    setFormError(null);
    try {
      await resetPassword(values.email);
      setSent(true);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Gagal mengirim email reset');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-bg p-4">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-8 shadow-xl">
        <p className="mb-1 text-2xl font-bold text-ink">Reset Password</p>
        <p className="mb-6 text-sm text-ink-muted">
          Masukkan email kamu, kami akan kirim link untuk reset password.
        </p>
        {sent ? (
          <p className="text-sm text-good">Link reset password sudah dikirim ke email kamu.</p>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
            <Input label="Email" type="email" error={errors.email?.message} {...register('email')} />
            {formError && <p className="text-sm text-critical">{formError}</p>}
            <Button type="submit" loading={isSubmitting} className="w-full">
              Kirim link reset
            </Button>
          </form>
        )}
        <div className="mt-4 text-sm">
          <Link to="/login" className="text-accent hover:underline">
            Kembali ke login
          </Link>
        </div>
      </div>
    </div>
  );
}
