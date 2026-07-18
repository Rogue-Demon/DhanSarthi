export const ProgressBar = ({ value = 0, label = 'Progress' }) => (
  <div aria-label={label} className="h-2 overflow-hidden rounded-full bg-slate-200" role="progressbar">
    <div className="h-full bg-slate-700" style={{ width: String(Math.min(100, Math.max(0, value))) + '%' }} />
  </div>
);
