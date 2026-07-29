import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BadgeCheck, Bot, ShieldCheck } from 'lucide-react';
import { AuthBrand } from '../components/auth/AuthBrand';
import { AuthIllustration } from '../components/auth/AuthIllustration';

const pageCopy = {
  '/login': ['A calmer way to stay ahead of your money.', 'Your financial picture, thoughtful AI guidance, and next best steps—kept together in one secure place.'],
  '/register': ['Build your financial future with clarity.', 'A few thoughtful details help your AI companion make guidance feel relevant from day one.'],
  '/forgot-password': ['Security that keeps you moving forward.', 'Regain access securely and get back to the plans that matter to you.'],
};

const trustPoints = [
  [ShieldCheck, 'Private by design'],
  [Bot, 'AI-guided clarity'],
  [BadgeCheck, 'Built for India'],
];

export const AuthLayout = () => {
  const { pathname } = useLocation();
  const [title, description] = pageCopy[pathname] || pageCopy['/login'];

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#f8fafc] text-slate-800 lg:grid lg:grid-cols-[3fr_2fr]">
      <div className="pointer-events-none absolute -left-32 top-1/4 h-80 w-80 rounded-full bg-sky-100/60 blur-3xl" />
      <section className="relative isolate hidden overflow-hidden border-r border-slate-200/80 px-8 py-8 lg:flex lg:min-h-screen lg:flex-col xl:px-14">
        <div className="absolute -right-28 -top-32 -z-10 h-[30rem] w-[30rem] rounded-full bg-emerald-100/75 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 -z-10 h-96 w-96 rounded-full bg-emerald-50 blur-3xl" />
        <AuthBrand />
        <motion.div key={pathname} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }} className="mt-auto pt-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3.5 py-2 text-xs font-bold text-emerald-700 shadow-sm"><Bot size={14} /> Your financial companion</span>
          <h1 className="mt-6 max-w-xl text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 xl:text-5xl">{title}</h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-slate-600 xl:text-lg">{description}</p>
        </motion.div>
        <motion.div key={`illustration-${pathname}`} initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .6, delay: .1 }} className="mx-auto w-full max-w-xl py-6 xl:py-8"><AuthIllustration page={pathname.slice(1)} /></motion.div>
        <div className="mt-auto grid max-w-xl grid-cols-3 gap-3 pb-1">
          {trustPoints.map(([Icon, label]) => <div key={label} className="flex items-center gap-2 text-xs font-semibold text-slate-600"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-white text-emerald-600 shadow-sm"><Icon size={16} /></span>{label}</div>)}
        </div>
      </section>
      <section className="relative flex min-h-screen items-start justify-center px-4 py-6 sm:px-6 sm:py-10 lg:items-center lg:px-8 xl:px-12">
        <div className="w-full max-w-md">
          <div className="mb-10 lg:hidden"><AuthBrand /></div>
          <Outlet />
        </div>
      </section>
    </main>
  );
};
