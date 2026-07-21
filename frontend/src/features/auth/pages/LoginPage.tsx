export function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 p-6">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
        <h2 className="mb-2 text-2xl font-semibold">Sign in</h2>
        <p className="mb-6 text-sm text-slate-500">Access your collaboration workspace.</p>
        <div className="space-y-3">
          <div className="rounded-lg border border-slate-200 p-3">Email</div>
          <div className="rounded-lg border border-slate-200 p-3">Password</div>
          <button className="w-full rounded-lg bg-slate-900 px-4 py-2 text-white">Continue</button>
        </div>
      </div>
    </div>
  );
}
