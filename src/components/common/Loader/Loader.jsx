export const Loader = ({ label = 'Loading' }) => (
  <div aria-live="polite" className="py-4 text-sm text-slate-500">
    {label}…
  </div>
);
