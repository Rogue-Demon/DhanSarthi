import { useAuth } from '../../hooks/useAuth';
import { getInitials, getRoleLabel } from '../../utils/dashboardPaths';

export const Profile = () => {
  const { user } = useAuth();

  return <section className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
    <div className="flex items-center gap-4">
      <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald-100 text-lg font-extrabold text-emerald-700">{getInitials(user?.fullName)}</span>
      <div><p className="text-xs font-bold uppercase tracking-wider text-emerald-600">Your profile</p><h1 className="mt-1 text-2xl font-bold text-slate-900">{user?.fullName || 'Account holder'}</h1><p className="mt-1 text-sm text-slate-500">{getRoleLabel(user?.role)}</p></div>
    </div>
    <dl className="mt-8 grid gap-5 sm:grid-cols-2">
      <div><dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Email</dt><dd className="mt-1 text-sm font-semibold text-slate-800">{user?.email || 'Not provided'}</dd></div>
      <div><dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Phone</dt><dd className="mt-1 text-sm font-semibold text-slate-800">{user?.phone || 'Not provided'}</dd></div>
      <div><dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Profile status</dt><dd className="mt-1 text-sm font-semibold text-slate-800">{user?.profileCompleted ? 'Complete' : 'In progress'}</dd></div>
      <div><dt className="text-xs font-bold uppercase tracking-wider text-slate-500">Verification</dt><dd className="mt-1 text-sm font-semibold text-slate-800">{user?.isVerified ? 'Verified' : 'Pending'}</dd></div>
    </dl>
  </section>;
};
