import { NavLink } from 'react-router-dom';
import { useAuth } from '../../../hooks/useAuth';
import { getDashboardPath, getInitials, getRoleLabel } from '../../../utils/dashboardPaths';

export const Navbar = ({ dashboard = false }) => {
  const { user } = useAuth();
  const dashboardPath = getDashboardPath(user?.role);

  return <header className="shrink-0 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
    <nav aria-label="Primary navigation" className="mx-auto flex min-h-[68px] max-w-[1440px] items-center justify-between px-4 sm:px-6">
      <NavLink className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-900" to={dashboard ? dashboardPath : '/'}>
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-500 text-xs text-white">ध</span>धन<span className="text-emerald-600">Sarthi</span>
      </NavLink>
      {dashboard ? (
        <NavLink className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900" to="/profile">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-emerald-100 text-[10px] font-extrabold text-emerald-700">{getInitials(user?.fullName)}</span>
          <span className="hidden sm:block">{user?.fullName || 'My profile'}</span>
          <span className="hidden text-xs font-medium text-slate-400 lg:block">{getRoleLabel(user?.role)}</span>
        </NavLink>

      ) : (
        <div className="flex items-center gap-4 text-sm text-slate-700"><NavLink to="/login">Login</NavLink><NavLink to="/register">Register</NavLink></div>
      )}
    </nav>
  </header>;
};
