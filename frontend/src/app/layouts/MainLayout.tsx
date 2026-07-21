import { Outlet } from 'react-router-dom';
import { SidebarNav } from '@/shared/components/ui/SidebarNav';
import { useAuthContext } from '@/app/context/AuthContext';
import { Button } from '@/shared/components/ui/Button';

export function MainLayout() {
  const { user, logout } = useAuthContext();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">
        <SidebarNav />

        <div className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mb-6 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Welcome back{user ? `, ${user.name}` : ''}</h2>
              <p className="text-sm text-slate-500">Your collaboration dashboard is ready.</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
              <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
                {user?.email}
              </span>
              <Button variant="secondary" onClick={logout} type="button">
                Log out
              </Button>
            </div>
          </div>

          <Outlet />
        </div>
      </div>
    </div>
  );
}
