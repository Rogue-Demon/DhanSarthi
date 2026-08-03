import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Chrome } from 'lucide-react';
import { AuthButton, AuthCard, AuthField } from '../../components/auth/AuthFormElements';
import { useAuth } from '../../hooks/useAuth';
import { getDashboardPath } from '../../utils/dashboardPaths';

export const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const destination = location.state?.from?.pathname;

  const updateField = (event) => setCredentials((current) => ({ ...current, [event.target.name]: event.target.value }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    setFormError('');
    setIsSubmitting(true);

    try {
      const authenticatedUser = await login({ email: credentials.email.trim(), password: credentials.password });
      navigate(destination && destination !== '/dashboard' ? destination : getDashboardPath(authenticatedUser.role), { replace: true });
    } catch (error) {
      setFormError(error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return <AuthCard>
    <p className="text-xs font-bold uppercase tracking-[.18em] text-emerald-600">Welcome back</p>
    <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">Pick up where you left off.</h2>
    <p className="mt-3 text-sm leading-6 text-slate-600">Sign in to see your financial plan and your next clear step.</p>
    <form className="mt-7 space-y-5" onSubmit={handleSubmit} noValidate>
      {formError && <div role="alert" className="rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700">{formError}</div>}
      <AuthField id="login-email" name="email" label="Email address" type="email" value={credentials.email} onChange={updateField} autoComplete="email" placeholder="you@example.com" required />
      <div><AuthField id="login-password" name="password" label="Password" type="password" value={credentials.password} onChange={updateField} autoComplete="current-password" placeholder="Enter your password" required />
        <div className="mt-3 flex items-center justify-between gap-4"><label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600"><input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />Remember me</label><Link to="/forgot-password" className="text-sm font-semibold text-emerald-700 transition hover:text-emerald-600 hover:underline">Forgot password?</Link></div>
      </div>
      <AuthButton disabled={isSubmitting} type="submit">{isSubmitting ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Logging in…</> : <>Log in <ArrowRight size={17} /></>}</AuthButton>
    </form>
    <div className="my-7 flex items-center gap-3 text-xs font-medium text-slate-400"><span className="h-px flex-1 bg-slate-200" />or continue with<span className="h-px flex-1 bg-slate-200" /></div>
    <button type="button" className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-bold text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 focus:outline-none focus:ring-4 focus:ring-emerald-500/10"><Chrome size={18} />Continue with Google</button>
    <p className="mt-7 text-center text-sm text-slate-600">New to धनSarthi? <Link to="/register" className="font-bold text-emerald-700 transition hover:text-emerald-600 hover:underline">Create an account</Link></p>
  </AuthCard>;
};
