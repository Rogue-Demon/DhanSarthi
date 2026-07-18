import { Eye, EyeOff } from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

export const fieldClass = 'mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-500/10';

export const AuthField = ({ label, type = 'text', id, hint, className = '', ...props }) => {
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';
  return <motion.div layout className={className}>
    <label htmlFor={id} className="block text-sm font-semibold text-slate-700">{label}{hint && <span className="ml-1 font-normal text-slate-400">{hint}</span>}</label>
    <div className="relative"><input id={id} type={isPassword && visible ? 'text' : type} className={`${fieldClass} ${isPassword ? 'pr-11' : ''}`} {...props} />
      {isPassword && <button type="button" onClick={() => setVisible(!visible)} className="absolute inset-y-0 right-0 grid w-11 place-items-center text-slate-400 transition hover:text-emerald-600" aria-label={visible ? 'Hide password' : 'Show password'}>{visible ? <EyeOff size={18} /> : <Eye size={18} />}</button>}
    </div>
  </motion.div>;
};

export const AuthButton = ({ children, className = '', ...props }) => <motion.button whileHover={{ y: -2 }} whileTap={{ scale: .98 }} className={`inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-3.5 text-sm font-bold text-white shadow-lg shadow-slate-900/15 transition hover:bg-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 disabled:cursor-not-allowed disabled:opacity-60 ${className}`} {...props}>{children}</motion.button>;

export const AuthCard = ({ children, wide = false }) => <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }} whileHover={{ y: -2 }} className={`rounded-2xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/[.07] sm:p-8 ${wide ? 'max-w-xl' : ''}`}>{children}</motion.div>;
