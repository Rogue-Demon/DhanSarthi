import { Link, useLocation } from 'react-router-dom';

export const Breadcrumb = () => {
  const { pathname } = useLocation();
  const segments = pathname.split('/').filter(Boolean);

  return (
    <nav aria-label="Breadcrumb" className="mb-4 text-sm text-slate-500">
      <Link to="/dashboard">Dashboard</Link>
      {segments.slice(1).map((segment) => (
        <span key={segment}> / {segment.replaceAll('-', ' ')}</span>
      ))}
    </nav>
  );
};
