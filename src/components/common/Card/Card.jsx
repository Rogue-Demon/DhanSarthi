export const Card = ({ children, className = '' }) => (
  <section className={'rounded-lg border border-slate-200 p-4 ' + className}>{children}</section>
);
