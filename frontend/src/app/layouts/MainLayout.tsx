import { Outlet } from 'react-router-dom';
import { SidebarNav } from '@/shared/components/ui/SidebarNav';

export function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">
        <SidebarNav />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
