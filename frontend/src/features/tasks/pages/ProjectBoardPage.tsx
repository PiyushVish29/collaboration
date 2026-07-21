export function ProjectBoardPage() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Project Board</h2>
      <p className="mt-1 text-sm text-slate-500">Kanban layout ready for drag-and-drop work.</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {['Backlog', 'In Progress', 'Done'].map((column) => (
          <div key={column} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h3 className="font-medium">{column}</h3>
            <div className="mt-3 space-y-2">
              <div className="rounded-md bg-white p-3 shadow-sm">Task card example</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
