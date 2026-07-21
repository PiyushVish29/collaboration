import { ReactNode } from 'react';

interface StatCardProps {
  title: string;
  value: string;
  hint: string;
  icon?: ReactNode;
}

export function StatCard({ title, value, hint, icon }: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_8px_30px_rgba(15,23,42,0.04)]">
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm font-medium text-slate-500">{title}</p>
        {icon ? <div className="rounded-full bg-blue-50 p-2 text-blue-600">{icon}</div> : null}
      </div>
      <p className="text-2xl font-semibold tracking-tight text-slate-900">{value}</p>
      <p className="mt-2 text-sm text-slate-500">{hint}</p>
    </div>
  );
}
