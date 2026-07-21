interface TaskItemProps {
  title: string;
  assignee: string;
  due: string;
}

export function TaskItem({ title, assignee, due }: TaskItemProps) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3 shadow-sm">
      <p className="text-sm font-medium text-slate-900">{title}</p>
      <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
        <span>{assignee}</span>
        <span>{due}</span>
      </div>
    </div>
  );
}
