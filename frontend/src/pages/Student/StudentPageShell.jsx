import { motion } from 'framer-motion';

export const StudentPageShell = ({ icon: Icon, title, description }) => (
  <motion.section
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.35, ease: 'easeOut' }}
    className="mx-auto max-w-7xl"
  >
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="border-b border-slate-100 bg-gradient-to-br from-emerald-50 via-white to-sky-50 px-5 py-8 sm:px-8">
        <div className="grid h-12 w-12 place-items-center rounded-xl bg-emerald-500 text-white shadow-lg shadow-emerald-500/20">
          <Icon size={23} aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">{description}</p>
      </div>
      <div className="p-5 sm:p-8">
        <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-5" aria-hidden="true">
          <div className="h-2 w-28 rounded-full bg-slate-200" />
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="h-20 rounded-xl bg-white shadow-sm" />
            <div className="h-20 rounded-xl bg-white shadow-sm" />
            <div className="h-20 rounded-xl bg-white shadow-sm" />
          </div>
        </div>
      </div>
    </div>
  </motion.section>
);
