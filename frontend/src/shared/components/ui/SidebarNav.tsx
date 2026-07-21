import { LayoutDashboard, FolderKanban, Users, Settings } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const items = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/projects', label: 'Projects', icon: FolderKanban },
  { to: '/teams', label: 'Teams', icon: Users },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function SidebarNav() {
  const location = useLocation();

  return (
    <aside className="hidden w-72 border-r border-slate-200 bg-white p-5 lg:block">
      <div className="mb-8 px-2">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-600">Workspace</p>
        <h2 className="mt-2 text-xl font-semibold text-slate-900">CollabFlow</h2>
        <p className="mt-1 text-sm text-slate-500">Team operations hub</p>
      </div>

      <nav className="space-y-1">
        {items.map(({ to, label, icon: Icon }) => {
          const active = location.pathname.startsWith(to);
          return (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                active ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
