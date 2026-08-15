import { LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

export function TopBar() {
  const { signOut } = useAuth();

  return (
    <header className="flex items-center justify-between border-b border-border bg-surface px-4 py-3 md:hidden">
      <p className="bg-gradient-to-r from-[color:var(--accent)] to-purple-500 bg-clip-text font-bold text-transparent">
        DailyTrade
      </p>
      <button
        onClick={() => signOut()}
        className="rounded-full p-2 text-ink-muted hover:bg-surface-2"
        aria-label="Sign out"
      >
        <LogOut size={18} />
      </button>
    </header>
  );
}
