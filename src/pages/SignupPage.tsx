import { Link } from 'react-router-dom';
import { SignupForm } from '../components/auth/SignupForm';

export function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg p-4">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-8 shadow-xl">
        <p className="mb-1 bg-gradient-to-r from-[color:var(--accent)] to-purple-500 bg-clip-text text-2xl font-bold text-transparent">
          DailyTrade
        </p>
        <p className="mb-6 text-sm text-ink-muted">Mulai catat & lihat progress trading kamu.</p>
        <SignupForm />
        <div className="mt-4 text-sm">
          <Link to="/login" className="text-accent hover:underline">
            Sudah punya akun? Masuk
          </Link>
        </div>
      </div>
    </div>
  );
}
