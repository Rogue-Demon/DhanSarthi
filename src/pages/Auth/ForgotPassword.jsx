import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MailCheck } from 'lucide-react';
import { AuthButton, AuthCard, AuthField } from '../../components/auth/AuthFormElements';

export const ForgotPassword = () => (
  <AuthCard>
    <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><MailCheck size={22} /></span>
    <p className="mt-6 text-xs font-bold uppercase tracking-[.18em] text-emerald-600">Password recovery</p>
    <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">Reset your password.</h2>
    <p className="mt-3 text-sm leading-6 text-slate-600">Enter the email connected to your account. We’ll send a secure reset link.</p>
    <form className="mt-7 space-y-5" onSubmit={(event) => event.preventDefault()}><AuthField id="reset-email" label="Email address" type="email" autoComplete="email" placeholder="you@example.com" required /><AuthButton type="submit">Send reset link <ArrowRight size={17} /></AuthButton></form>
    <Link to="/login" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-emerald-700"><ArrowLeft size={16} />Back to login</Link>
  </AuthCard>
);
