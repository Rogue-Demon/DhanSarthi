import { NavLink } from 'react-router-dom';

export const Navbar = ({ dashboard = false }) => (
  <header className="border-b border-slate-200 bg-white">
    <nav aria-label="Primary navigation" className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-4">
      <NavLink className="text-lg font-semibold text-slate-900" to="/">
        धनSarthi
      </NavLink>
      {dashboard ? (
        <NavLink className="text-sm text-slate-700" to="/profile">
          Profile
        </NavLink>
      ) : (
        <div className="flex items-center gap-4 text-sm text-slate-700">
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
        </div>
      )}
    </nav>
  </header>
);
