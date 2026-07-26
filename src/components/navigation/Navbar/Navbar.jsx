import { NavLink } from 'react-router-dom';

export const Navbar = ({ dashboard = false }) => (
  <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
    <nav aria-label="Primary navigation" className="mx-auto flex min-h-[68px] max-w-[1440px] items-center justify-between px-4 sm:px-6">
      <NavLink className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-900" to={dashboard ? '/working-professional' : '/'}>
        <span className="grid h-8 w-8 place-items-center rounded-xl bg-emerald-500 text-xs text-white">ध</span>धन<span className="text-emerald-600">Sarthi</span>
      </NavLink>
      {dashboard ? (
        <NavLink className="rounded-xl px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900" to="/working-professional/profile">My profile</NavLink>
      ) : (
        <div className="flex items-center gap-4 text-sm text-slate-700"><NavLink to="/login">Login</NavLink><NavLink to="/register">Register</NavLink></div>
      )}
    </nav>
  </header>
);
