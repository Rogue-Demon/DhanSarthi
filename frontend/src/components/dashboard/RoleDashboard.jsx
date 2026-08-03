import { ArrowRight, BarChart3, CheckCircle2, Target, WalletCards } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { dashboardData } from '../../data/dashboardData';
import { getRoleLabel } from '../../utils/dashboardPaths';

const actionPaths = {
  'working-professional': ['/working-professional/budget', '/working-professional/investments/sip', '/working-professional/reports'],
  student: ['/student/money-management', '/student/financial-goal', '/financial-literacy'],
  business: ['/business/cash-flow', '/business/tax-management', '/business/profit-analysis'],
};

const actionIcons = [WalletCards, Target, BarChart3];

export const RoleDashboard = ({ role }) => {
  const { user } = useAuth();
  const data = dashboardData[role];
  const paths = actionPaths[role];
  const firstName = user?.fullName?.trim().split(/\s+/)[0] || getRoleLabel(role);

  return (
    <div className="mx-auto max-w-7xl">
      <div className="mb-7 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.16em] text-emerald-600">{data.eyebrow}</p>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">Good morning, {firstName}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{data.title} {data.text}</p>
        </div>
        <span className="inline-flex w-fit items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600">
          <CheckCircle2 size={15} className="text-emerald-600" />
          {getRoleLabel(role)}
        </span>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {data.metrics.map(([label, value, description]) => (
          <section className="rounded-2xl border border-slate-200 bg-white p-5" key={label}>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</p>
            <p className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">{value}</p>
            <p className="mt-2 text-xs leading-5 text-slate-500">{description}</p>
          </section>
        ))}
      </div>

      <section className="mt-8">
        <div className="mb-4">
          <h2 className="text-lg font-bold text-slate-900">Your next steps</h2>
          <p className="mt-1 text-sm text-slate-500">Keep your financial plan moving forward.</p>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          {data.actions.map((label, index) => {
            const Icon = actionIcons[index];
            return <Link className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-900/5" key={label} to={paths[index]}>
              <Icon size={20} className="text-emerald-600" />
              <p className="mt-5 text-sm font-bold text-slate-900">{label}</p>
              <ArrowRight size={15} className="mt-4 text-emerald-600 transition group-hover:translate-x-1" />
            </Link>;
          })}
        </div>
      </section>
    </div>
  );
};
