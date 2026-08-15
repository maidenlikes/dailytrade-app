import { NavLink } from 'react-router-dom';
import { LayoutDashboard, NotebookText, UserRound, LogOut } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/trades', label: 'Trades', icon: NotebookText, end: false },
  { to: '/profile', label: 'Profile & Journey', icon: UserRound, end: false },
];

export function Sidebar() {
  const { signOut } = useAuth();

  return (
    <aside className="hidden w-60 shrink-0 flex-col border-r border-border bg-surface p-4 md:flex">
      <div className="mb-8 px-2">
        <p className="bg-gradient-to-r from-[color:var(--accent)] to-purple-500 bg-clip-text text-lg font-bold text-transparent">
          DailyTrade
        </p>
        <p className="text-xs text-ink-muted">Journal & Journey</p>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {links.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition ${
                isActive ? 'bg-accent-soft text-accent' : 'text-ink-muted hover:bg-surface-2'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <button
        onClick={() => signOut()}
        className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-ink-muted hover:bg-surface-2"
      >
        <LogOut size={18} />
        Keluar
      </button>
    </aside>
  );
}
