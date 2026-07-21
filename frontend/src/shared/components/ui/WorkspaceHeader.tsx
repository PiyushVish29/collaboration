import { Bell, Search } from 'lucide-react';
import { Button } from '@/shared/components/ui/Button';

interface WorkspaceHeaderProps {
  title: string;
  subtitle?: string;
}

export function WorkspaceHeader({ title, subtitle }: WorkspaceHeaderProps) {
  return (
    <header className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-[0_8px_30px_rgba(15,23,42,0.04)] sm:px-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">{title}</h1>
          {subtitle ? <p className="mt-1 text-sm text-slate-500">{subtitle}</p> : null}
        </div>

        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-500">
            <Search className="h-4 w-4" />
            <input
              className="w-full bg-transparent outline-none sm:w-44"
              placeholder="Search"
              aria-label="Search"
            />
          </label>
          <button className="rounded-xl border border-slate-200 bg-white p-2.5 text-slate-600">
            <Bell className="h-4 w-4" />
          </button>
          <Button variant="primary">New</Button>
        </div>
      </div>
    </header>
  );
}
