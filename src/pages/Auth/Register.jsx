import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BriefcaseBusiness, Building2, Check, CheckCircle2, GraduationCap, Pencil, UserRound } from 'lucide-react';
import { AuthButton, AuthCard, AuthField, fieldClass } from '../../components/auth/AuthFormElements';
import { useAuth } from '../../hooks/useAuth';

const profiles = [
  ['student', 'Student', 'Start strong with smarter money habits.', GraduationCap],
  ['working-professional', 'Working Professional', 'Make each salary and goal work harder.', BriefcaseBusiness],
  ['business', 'Business', 'Bring more calm to every growth decision.', Building2],
];

const profileFields = {
  student: [
    ['institution', 'School / college', 'text', 'Your institution name'],
    ['studyLevel', 'Currently studying', 'select', ['School', 'College']],
    ['educationDetail', 'Current grade / class', 'text', 'e.g. Class 12'],
    ['course', 'Course name', 'text', 'e.g. B.Com (Hons.)'],
    ['graduation', 'Expected graduation', 'month', '', true],
  ],
  'working-professional': [
    ['company', 'Company name', 'text', 'Where you work'], ['jobTitle', 'Job title', 'text', 'Your role'], ['industry', 'Industry', 'text', 'e.g. Technology'], ['experience', 'Years of experience', 'number', 'e.g. 4'], ['income', 'Monthly income', 'number', 'Optional', true],
  ],
  business: [
    ['businessName', 'Business name', 'text', 'Your business name'], ['businessType', 'Business type', 'text', 'e.g. Retail'], ['businessYears', 'Years in business', 'number', 'e.g. 3'], ['employees', 'Number of employees', 'number', 'Optional', true], ['gst', 'GST number', 'text', 'Optional', true], ['revenue', 'Annual revenue', 'number', 'Optional', true],
  ],
};

const stepTitles = ['Account', 'Profile', 'Details', 'Review'];
const titleFor = (profile) => profiles.find(([key]) => key === profile)?.[1] || 'Profile';
const passwordRule = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,20}$/;

const sanitizeAccountValue = (name, value) => {
  if (name === 'fullName') return value.replace(/[^A-Za-z ]/g, '').replace(/\s{2,}/g, ' ').slice(0, 50);
  if (name === 'phone') return value.replace(/\D/g, '').slice(0, 10);
  if (name === 'email') return value.trimStart().toLowerCase().slice(0, 254);
  if (name === 'password' || name === 'confirmPassword') return value.slice(0, 20);
  return value;
};

export const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState('');
  const [account, setAccount] = useState({ fullName: '', email: '', phone: '', password: '', confirmPassword: '' });
  const [details, setDetails] = useState({ studyLevel: 'School' });
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const fields = useMemo(() => profileFields[profile] || [], [profile]);
  const setAccountValue = (event) => {
    const { name, value } = event.target;
    setAccount((current) => ({ ...current, [name]: sanitizeAccountValue(name, value) }));
  };
  const setDetailValue = (event) => setDetails({ ...details, [event.target.name]: event.target.value });
  const next = () => setStep((value) => Math.min(value + 1, 4));
  const back = () => setStep((value) => Math.max(value - 1, 1));

  const submitAccount = (event) => {
    event.preventDefault();
    const phone = account.phone;
    if (!/^[A-Za-z ]{2,50}$/.test(account.fullName.trim())) return setFormError('Enter a full name using 2–50 letters and spaces only.');
    if (!/^\S+@\S+\.\S+$/.test(account.email.trim())) return setFormError('Enter a valid email address.');
    if (!/^\d{10}$/.test(phone)) return setFormError('Enter a valid 10-digit phone number.');
    if (!passwordRule.test(account.password)) return setFormError('Password must be 8–20 characters with uppercase, lowercase, a number, and a special character.');
    if (account.password !== account.confirmPassword) return setFormError('Password and confirmation do not match.');
    setFormError('');
    next();
  };
  const submitDetails = (event) => { event.preventDefault(); next(); };
  const submitRegistration = async () => {
    setFormError('');
    setIsSubmitting(true);
    try {
      const phone = account.phone;
      await register({ fullName: account.fullName.trim(), email: account.email.trim(), phone, password: account.password, role: profile });
      navigate('/login', { replace: true });
    } catch (error) {
      const validationMessages = error.errors?.map((item) => item.message).join(' ');
      setFormError(validationMessages || error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return <AuthCard wide>
    <div className="flex items-start justify-between gap-4"><div><p className="text-xs font-bold uppercase tracking-[.18em] text-emerald-600">Create your account</p><h2 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">A more confident financial start.</h2></div><span className="hidden rounded-xl bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700 sm:block">Step {step} of 4</span></div>
    <ol className="mt-7 grid grid-cols-4 gap-1" aria-label="Registration progress">{stepTitles.map((title, index) => { const number = index + 1; const current = step === number; const completed = step > number; return <li key={title} className="min-w-0"><div className="flex items-center gap-1.5"><span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-xs font-bold ${completed || current ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-slate-500'}`}>{completed ? <Check size={14} /> : number}</span>{number < 4 && <span className={`h-px w-full ${completed ? 'bg-emerald-400' : 'bg-slate-200'}`} />}</div><span className={`mt-2 block truncate text-[10px] font-semibold sm:text-xs ${current ? 'text-emerald-700' : 'text-slate-400'}`}>{title}</span></li>; })}</ol>
    {formError && <div role="alert" className="mt-5 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700">{formError}</div>}
    <AnimatePresence mode="wait">
      {step === 1 && <motion.form key="account" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: .25 }} onSubmit={submitAccount} className="mt-7 space-y-4">
        <AuthField id="full-name" name="fullName" label="Full name" value={account.fullName} onChange={setAccountValue} placeholder="Your full name" autoComplete="name" maxLength="50" pattern="[A-Za-z ]+" title="Use letters and spaces only." required />
        <div className="grid gap-4 sm:grid-cols-2"><AuthField id="register-email" name="email" label="Email address" value={account.email} onChange={setAccountValue} placeholder="you@example.com" type="email" autoComplete="email" maxLength="254" required /><AuthField id="phone" name="phone" label="Phone number" value={account.phone} onChange={setAccountValue} placeholder="9876543210" type="tel" inputMode="numeric" autoComplete="tel" maxLength="10" pattern="[0-9]{10}" title="Enter exactly 10 digits." required /></div>
        <div className="grid gap-4 sm:grid-cols-2"><AuthField id="new-password" name="password" label="Password" value={account.password} onChange={setAccountValue} placeholder="Create a password" type="password" autoComplete="new-password" minLength="8" maxLength="20" required /><AuthField id="confirm-password" name="confirmPassword" label="Confirm password" value={account.confirmPassword} onChange={setAccountValue} placeholder="Repeat your password" type="password" autoComplete="new-password" minLength="8" maxLength="20" required /></div>
        <div className="rounded-xl bg-slate-50 px-4 py-3 text-xs leading-5 text-slate-600"><p className="font-bold text-slate-700">Password requirements</p><p className="mt-1">8–20 characters, including an uppercase letter, lowercase letter, number, and special character.</p>{account.password && <p className={`mt-1.5 font-semibold ${passwordRule.test(account.password) ? 'text-emerald-600' : 'text-amber-700'}`}>{passwordRule.test(account.password) ? 'Password meets the security requirements.' : 'Password does not yet meet all requirements.'}</p>}</div>
        <AuthButton type="submit" className="mt-2">Continue <ArrowRight size={17} /></AuthButton>
      </motion.form>}
      {step === 2 && <motion.div key="profile" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: .25 }} className="mt-7"><h3 className="font-bold text-slate-900">Which best describes you?</h3><p className="mt-1 text-sm text-slate-600">This helps us shape a more useful starting point.</p><div className="mt-5 grid gap-3 sm:grid-cols-2">{profiles.map(([key, title, description, Icon]) => <motion.button type="button" key={key} whileHover={{ y: -4, scale: 1.01 }} whileTap={{ scale: .99 }} onClick={() => setProfile(key)} aria-pressed={profile === key} className={`relative rounded-2xl border p-4 text-left transition ${profile === key ? 'border-emerald-400 bg-emerald-50/60 shadow-lg shadow-emerald-900/5' : 'border-slate-200 bg-white hover:border-emerald-200 hover:shadow-lg hover:shadow-slate-200/60'}`}><span className={`grid h-10 w-10 place-items-center rounded-xl ${profile === key ? 'bg-emerald-500 text-white' : 'bg-slate-100 text-emerald-600'}`}><Icon size={20} /></span><h4 className="mt-4 text-sm font-bold text-slate-900">{title}</h4><p className="mt-1 text-xs leading-5 text-slate-600">{description}</p><AnimatePresence>{profile === key && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }} className="absolute right-3 top-3 grid h-6 w-6 place-items-center rounded-full bg-emerald-500 text-white"><Check size={14} /></motion.span>}</AnimatePresence></motion.button>)}</div><div className="mt-6 flex gap-3"><button type="button" onClick={back} className="inline-flex items-center gap-2 rounded-xl px-3 text-sm font-semibold text-slate-600 transition hover:text-emerald-700"><ArrowLeft size={16} />Back</button><AuthButton type="button" disabled={!profile} onClick={next}>Continue <ArrowRight size={17} /></AuthButton></div></motion.div>}
      {step === 3 && <motion.form key="details" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: .25 }} onSubmit={submitDetails} className="mt-7"><h3 className="font-bold text-slate-900">A little more about your journey.</h3><p className="mt-1 text-sm text-slate-600">Your <span className="font-semibold text-emerald-700">{titleFor(profile)}</span> profile helps us make your dashboard relevant.</p><div className="mt-5 grid gap-4 sm:grid-cols-2"><AnimatePresence mode="popLayout">{fields.map(([name, label, type, placeholder, optional]) => { const studentDetail = name === 'educationDetail'; const hidden = studentDetail && details.studyLevel === 'College'; const courseHidden = name === 'course' && details.studyLevel === 'School'; if (hidden || courseHidden) return null; const actualLabel = name === 'educationDetail' && details.studyLevel === 'College' ? 'Current year' : label; return <motion.div key={name} layout initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className={name === 'institution' || name === 'businessName' || name === 'company' ? 'sm:col-span-2' : ''}>{type === 'select' ? <label htmlFor={name} className="block text-sm font-semibold text-slate-700">{actualLabel}<select id={name} name={name} value={details[name] || ''} onChange={setDetailValue} className={fieldClass}>{placeholder.map((choice) => <option key={choice}>{choice}</option>)}</select></label> : <AuthField id={name} name={name} label={actualLabel} hint={optional ? '(optional)' : ''} type={type} value={details[name] || ''} onChange={setDetailValue} placeholder={placeholder} required={!optional} />}</motion.div>; })}</AnimatePresence></div><div className="mt-6 flex gap-3"><button type="button" onClick={back} className="inline-flex items-center gap-2 rounded-xl px-3 text-sm font-semibold text-slate-600 transition hover:text-emerald-700"><ArrowLeft size={16} />Back</button><AuthButton type="submit">Continue <ArrowRight size={17} /></AuthButton></div></motion.form>}
      {step === 4 && <motion.div key="review" initial={{ opacity: 0, x: 14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -14 }} transition={{ duration: .25 }} className="mt-7"><div className="rounded-2xl border border-emerald-100 bg-emerald-50/55 p-5"><div className="flex items-start justify-between gap-4"><div className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-500 text-white"><UserRound size={19} /></span><div><p className="font-bold text-slate-900">{account.fullName || 'Your account'}</p><p className="text-xs text-slate-600">{account.email || 'Email address'}</p></div></div><button type="button" onClick={() => setStep(1)} className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-600"><Pencil size={13} />Edit</button></div><div className="my-5 h-px bg-emerald-100" /><div className="flex items-center justify-between"><div><p className="text-xs font-bold uppercase tracking-wider text-emerald-700">Your profile</p><p className="mt-1 font-semibold text-slate-900">{titleFor(profile)}</p></div><button type="button" onClick={() => setStep(3)} className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 hover:text-emerald-600"><Pencil size={13} />Edit</button></div><dl className="mt-5 grid gap-x-5 gap-y-3 text-sm sm:grid-cols-2">{fields.filter(([name]) => details[name]).map(([name, label]) => <div key={name}><dt className="text-xs text-slate-500">{label}</dt><dd className="mt-0.5 font-semibold text-slate-800">{details[name]}</dd></div>)}</dl></div><p className="mt-5 text-xs leading-5 text-slate-500">By creating an account, you agree to receive guidance tailored to the profile details you’ve shared.</p><div className="mt-6 flex gap-3"><button type="button" onClick={back} className="inline-flex items-center gap-2 rounded-xl px-3 text-sm font-semibold text-slate-600 transition hover:text-emerald-700"><ArrowLeft size={16} />Back</button><AuthButton disabled={isSubmitting} type="button" onClick={submitRegistration}>{isSubmitting ? <><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />Creating account…</> : <><CheckCircle2 size={17} />Create account</>}</AuthButton></div></motion.div>}
    </AnimatePresence>
    {step < 4 && <p className="mt-6 text-center text-sm text-slate-600">Already have an account? <Link to="/login" className="font-bold text-emerald-700 transition hover:text-emerald-600 hover:underline">Log in</Link></p>}
  </AuthCard>;
};
