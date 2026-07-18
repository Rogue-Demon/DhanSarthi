import { Link } from 'react-router-dom';

export const AuthBrand = () => (
  <Link to="/" className="inline-flex w-fit items-center gap-2 text-xl font-extrabold tracking-tight text-slate-900" aria-label="धनSarthi home">
    <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-500 text-sm text-white shadow-lg shadow-emerald-500/20">ध</span>
    धन<span className="text-emerald-600">Sarthi</span>
  </Link>
);
