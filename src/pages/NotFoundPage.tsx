import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-bg text-center">
      <p className="text-4xl font-bold text-ink">404</p>
      <p className="text-ink-muted">Halaman tidak ditemukan.</p>
      <Link to="/" className="text-accent hover:underline">
        Kembali ke Dashboard
      </Link>
    </div>
  );
}
