export const Loader = ({ label = 'Loading', fullPage = false }) => (
  <div aria-live="polite" className={`flex items-center justify-center gap-3 text-sm font-medium text-slate-500 ${fullPage ? 'min-h-screen bg-slate-50' : 'py-4'}`}>
    <span aria-hidden="true" className="h-5 w-5 animate-spin rounded-full border-2 border-slate-200 border-t-emerald-500" />
    <span>{label}…</span>
  </div>
);
