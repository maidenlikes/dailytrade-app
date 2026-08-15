import { Link } from 'react-router-dom';
import { LoginForm } from '../components/auth/LoginForm';

export function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-bg p-4">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-8 shadow-xl">
        <p className="mb-1 bg-gradient-to-r from-[color:var(--accent)] to-purple-500 bg-clip-text text-2xl font-bold text-transparent">
          DailyTrade
        </p>
        <p className="mb-6 text-sm text-ink-muted">Masuk untuk lanjutkan journey trading kamu.</p>
        <LoginForm />
        <div className="mt-4 flex justify-between text-sm">
          <Link to="/signup" className="text-accent hover:underline">
            Belum punya akun?
          </Link>
          <Link to="/forgot-password" className="text-ink-muted hover:underline">
            Lupa password?
          </Link>
        </div>
      </div>
    </div>
  );
}
