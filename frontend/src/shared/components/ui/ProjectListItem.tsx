interface ProjectListItemProps {
  name: string;
  meta: string;
  status: string;
}

export function ProjectListItem({ name, meta, status }: ProjectListItemProps) {
  return (
    <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-3">
      <div>
        <p className="text-sm font-medium text-slate-900">{name}</p>
        <p className="text-sm text-slate-500">{meta}</p>
      </div>
      <span className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">{status}</span>
    </div>
  );
}
