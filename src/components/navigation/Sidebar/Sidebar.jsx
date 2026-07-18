import { LayoutDashboard, Settings, User } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const navigationItems = [
  { label: 'Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Profile', to: '/profile', icon: User },
  { label: 'Settings', to: '/settings', icon: Settings },
];

export const Sidebar = () => (
  <aside className="border-r border-slate-200 bg-white p-4 md:min-h-screen md:w-60">
    <nav aria-label="Dashboard navigation" className="flex gap-2 md:flex-col">
      {navigationItems.map(({ label, to, icon: Icon }) => (
        <NavLink className="flex items-center gap-2 rounded-md px-3 py-2 text-sm text-slate-700" key={to} to={to}>
          <Icon aria-hidden="true" size={18} />
          <span>{label}</span>
        </NavLink>
      ))}
    </nav>
  </aside>
);
