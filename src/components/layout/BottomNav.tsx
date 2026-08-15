import { NavLink } from 'react-router-dom';
import { LayoutDashboard, NotebookText, Plus, UserRound } from 'lucide-react';

const links = [
  { to: '/', label: 'Home', icon: LayoutDashboard, end: true },
  { to: '/trades', label: 'Trades', icon: NotebookText, end: false },
  { to: '/trades/new', label: 'Add', icon: Plus, end: false, primary: true },
  { to: '/profile', label: 'Profile', icon: UserRound, end: false },
];

export function BottomNav() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-around border-t border-border bg-surface px-2 py-2 md:hidden">
      {links.map(({ to, label, icon: Icon, end, primary }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 rounded-lg px-3 py-1.5 text-[11px] font-medium ${
              primary
                ? 'bg-accent text-white'
                : isActive
                  ? 'text-accent'
                  : 'text-ink-muted'
            }`
          }
        >
          <Icon size={primary ? 20 : 18} />
          {!primary && label}
        </NavLink>
      ))}
    </nav>
  );
}
