export function ProjectsPage() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Projects</h2>
          <p className="text-sm text-slate-500">Manage your product initiatives.</p>
        </div>
        <button className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white">New Project</button>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {['Platform Redesign', 'Mobile App', 'AI Assistant'].map((title) => (
          <div key={title} className="rounded-lg border border-slate-200 p-4">
            <h3 className="font-medium">{title}</h3>
            <p className="mt-1 text-sm text-slate-500">Shared workspace for cross-functional delivery.</p>
          </div>
        ))}
      </div>
    </div>
  );
}
