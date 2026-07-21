export function TeamsPage() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-xl font-semibold">Team</h2>
      <p className="mt-1 text-sm text-slate-500">Collaborate with your project members.</p>
      <div className="mt-6 space-y-3">
        {['Ava', 'Noah', 'Mia'].map((name) => (
          <div key={name} className="flex items-center justify-between rounded-lg border border-slate-200 p-3">
            <span className="font-medium">{name}</span>
            <span className="text-sm text-slate-500">Product Designer</span>
          </div>
        ))}
      </div>
    </div>
  );
}
