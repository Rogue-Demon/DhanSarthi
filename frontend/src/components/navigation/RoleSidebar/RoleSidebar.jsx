import { ChevronDown, LogOut } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../../../hooks/useAuth';

const studentItems = [
  { label: 'Dashboard', to: '/dashboard', icon: '📊' },
  { label: 'Profile', to: '/profile', icon: '👤' },
  { label: 'Pocket Money & Budget', to: '/student/money-management', icon: '💰' },
  { label: 'Education Finance', to: '/student/financial-goal', icon: '🎓' },
  { label: 'Goals', to: '/student/financial-goal', icon: '🎯' },
  { label: 'Settings', to: '/settings', icon: '⚙️' },
];

const professionalItems = [
  { label: 'Dashboard', to: '/dashboard', icon: '📊' },
  { label: 'Profile', to: '/profile', icon: '👤' },
  { label: 'Manage Finances', to: '/finances/income', icon: '💼' },
  { label: 'Investments', to: '/investments/sip', icon: '📈' },
  { label: 'Budget Planner', to: '/budget', icon: '💰' },
  { label: 'Reports', to: '/reports', icon: '📄' },
  { label: 'Notifications', to: '/notifications', icon: '🔔' },
  { label: 'Settings', to: '/settings', icon: '⚙️' },
];

const businessItems = [
  { label: 'Dashboard', to: '/dashboard', icon: '📊' },
  { label: 'Business Profile', to: '/profile', icon: '🏢' },
  { label: 'Revenue', to: '/business/revenue', icon: '💵' },
  { label: 'Expenses', to: '/business/expenses', icon: '💸' },
  { label: 'Cash Flow', to: '/business/cash-flow', icon: '🌊' },
  { label: 'GST', to: '/gst-management', icon: '📋' },
  { label: 'Invoices', to: '/business/invoices', icon: '🧾' },
  { label: 'Reports', to: '/reports', icon: '📄' },
  { label: 'Settings', to: '/settings', icon: '⚙️' },
];

const sidebarItemsByRole = {
  student: studentItems,
  'working-professional': professionalItems,
  business: businessItems,
};

export const RoleSidebar = () => {
  const { role, logout, user } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const items = sidebarItemsByRole[role] || professionalItems;

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  return (
    <aside className="border-b border-slate-200 bg-white md:min-h-screen md:w-72 md:shrink-0 md:border-b-0 md:border-r">
      <div className="p-4 md:p-5">
        <div className="flex items-center justify-between md:block">
          <div className="flex items-center gap-3">
            <div className="group relative">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-emerald-100 text-sm font-extrabold text-emerald-700 ring-2 ring-white shadow-sm">
                {user?.fullName?.split(' ').map((n) => n[0]).join('').toUpperCase() || 'U'}
              </span>
            </div>
            <div>
              <p className="text-sm font-bold text-slate-900">{user?.fullName || 'User'}</p>
              <span className="mt-1 inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-700">
                {role === 'working-professional' ? 'Working Professional' : role === 'student' ? 'Student' : 'Business'}
              </span>
            </div>
          </div>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
          >
            <ChevronDown size={19} className={`transition ${mobileOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>

        <div className={`${mobileOpen ? 'block' : 'hidden'} mt-4 md:mt-6 md:block`}>
          <nav aria-label="Main navigation" className="space-y-1">
            {items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <span className="text-lg">{item.icon}</span>
                <span>{item.label}</span>
              </NavLink>
            ))}
            <button
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
            >
              <LogOut size={17} />
              <span>Logout</span>
            </button>
          </nav>
        </div>
      </div>
    </aside>
  );
};
