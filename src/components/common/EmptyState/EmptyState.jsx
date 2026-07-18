export const EmptyState = ({ title, description = 'This area is ready for future content.' }) => (
  <section className="rounded-lg border border-dashed border-slate-300 p-6">
    <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
    <p className="mt-2 text-sm text-slate-600">{description}</p>
  </section>
);
