import { motion } from 'framer-motion';

const float = (duration, distance = 8) => ({ y: [-distance, distance, -distance], transition: { duration, repeat: Infinity, ease: 'easeInOut' } });

const SvgDefs = ({ id }) => <defs>
  <filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="160%"><feDropShadow dx="0" dy="13" stdDeviation="13" floodColor="#0f172a" floodOpacity=".13" /></filter>
  <linearGradient id={`${id}-emerald`} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#10b981" stopOpacity=".28" /><stop offset="1" stopColor="#10b981" stopOpacity="0" /></linearGradient>
</defs>;

const SecurityIllustration = () => <svg viewBox="0 0 560 370" role="img" aria-label="Secure sign in protected by intelligent security" className="w-full overflow-visible">
  <SvgDefs id="login" />
  <motion.circle cx="83" cy="99" r="18" fill="#d1fae5" animate={float(5.2)} />
  <motion.circle cx="482" cy="103" r="10" fill="#bae6fd" animate={float(4.3, 6)} />
  <motion.path d="M38 286C92 238 114 315 169 271s80 30 133-11 88-53 178-8" fill="none" stroke="#a7f3d0" strokeWidth="2" strokeDasharray="5 10" animate={{ strokeDashoffset: [0, -30] }} transition={{ duration: 5, repeat: Infinity, ease: 'linear' }} />
  <g filter="url(#login-shadow)">
    <rect x="113" y="43" width="334" height="267" rx="28" fill="white" /><path d="M113 71a28 28 0 0 1 28-28h278a28 28 0 0 1 28 28v38H113Z" fill="#f8fafc" />
    <circle cx="145" cy="90" r="7" fill="#10b981" /><rect x="162" y="85" width="94" height="10" rx="5" fill="#cbd5e1" /><rect x="348" y="83" width="64" height="14" rx="7" fill="#d1fae5" />
    <circle cx="280" cy="170" r="62" fill="#ecfdf5" /><motion.path d="M280 122l38 16v34c0 31-22 52-38 59-16-7-38-28-38-59v-34Z" fill="#10b981" initial={{ scale: .92 }} animate={{ scale: [0.92, 1, .92] }} transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }} />
    <path d="m261 171 13 13 27-31" fill="none" stroke="white" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="191" y="250" width="178" height="11" rx="5.5" fill="#e2e8f0" /><rect x="225" y="271" width="110" height="8" rx="4" fill="#cbd5e1" />
  </g>
  <motion.g filter="url(#login-shadow)" animate={float(4.8, 6)}>
    <rect x="374" y="241" width="121" height="70" rx="18" fill="#0f172a" /><circle cx="405" cy="276" r="15" fill="#10b981" /><path d="M400 276h10m-5-5v10" stroke="white" strokeWidth="2" strokeLinecap="round" /><rect x="432" y="267" width="38" height="8" rx="4" fill="white" /><rect x="432" y="284" width="25" height="6" rx="3" fill="#94a3b8" />
  </motion.g>
  <motion.g filter="url(#login-shadow)" animate={float(5.5, 7)}>
    <rect x="42" y="252" width="128" height="75" rx="18" fill="white" /><circle cx="76" cy="289" r="17" fill="#d1fae5" /><path d="M76 278v22m-10-11h20" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" /><rect x="104" y="279" width="43" height="8" rx="4" fill="#0f172a" /><rect x="104" y="296" width="30" height="6" rx="3" fill="#cbd5e1" />
  </motion.g>
</svg>;

const OnboardingIllustration = () => <svg viewBox="0 0 560 370" role="img" aria-label="Personalized financial profile building toward growth" className="w-full overflow-visible">
  <SvgDefs id="register" />
  <motion.circle cx="74" cy="120" r="14" fill="#d1fae5" animate={float(5)} />
  <motion.circle cx="489" cy="85" r="11" fill="#bae6fd" animate={float(4.1, 6)} />
  <motion.path d="M46 308c48-30 77 17 115-17s74 4 111-22 89-59 183-24" fill="none" stroke="#a7f3d0" strokeWidth="2" strokeDasharray="5 9" animate={{ strokeDashoffset: [0, -28] }} transition={{ duration: 5, repeat: Infinity, ease: 'linear' }} />
  <g filter="url(#register-shadow)">
    <rect x="105" y="47" width="350" height="251" rx="27" fill="white" /><path d="M105 74a27 27 0 0 1 27-27h296a27 27 0 0 1 27 27v33H105Z" fill="#f8fafc" />
    <circle cx="137" cy="90" r="6" fill="#10b981" /><rect x="153" y="85" width="93" height="10" rx="5" fill="#cbd5e1" /><rect x="355" y="83" width="65" height="13" rx="6.5" fill="#d1fae5" />
    <rect x="135" y="126" width="114" height="140" rx="16" fill="#f0fdf4" /><circle cx="192" cy="166" r="25" fill="#d1fae5" /><circle cx="192" cy="158" r="9" fill="#059669" /><path d="M174 188c4-12 32-12 36 0" fill="#059669" /><rect x="158" y="211" width="68" height="8" rx="4" fill="#86efac" /><rect x="169" y="229" width="46" height="6" rx="3" fill="#bbf7d0" />
    <rect x="273" y="126" width="150" height="16" rx="8" fill="#e2e8f0" /><rect x="273" y="154" width="119" height="10" rx="5" fill="#cbd5e1" /><rect x="273" y="180" width="134" height="10" rx="5" fill="#e2e8f0" /><rect x="273" y="206" width="99" height="10" rx="5" fill="#e2e8f0" />
    {[0, 1, 2, 3].map((index) => <motion.circle key={index} cx={405} cy={159 + index * 26} r="7" fill="#10b981" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: .4 + index * .2, duration: .35 }} />)}
  </g>
  <motion.g filter="url(#register-shadow)" animate={float(5.2, 6)}>
    <rect x="367" y="242" width="134" height="78" rx="18" fill="#0f172a" /><path d="M393 296c9-18 17 0 25-13s17-10 28-28" fill="none" stroke="#86efac" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" /><path d="m439 253 8 2-3 8" fill="none" stroke="#86efac" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /><rect x="393" y="276" width="5" height="14" rx="2.5" fill="#475569" /><rect x="405" y="268" width="5" height="22" rx="2.5" fill="#64748b" /><rect x="417" y="259" width="5" height="31" rx="2.5" fill="#10b981" />
  </motion.g>
  <motion.g filter="url(#register-shadow)" animate={float(4.6, 7)}>
    <rect x="37" y="258" width="124" height="70" rx="18" fill="white" /><circle cx="70" cy="293" r="15" fill="#d1fae5" /><path d="m63 293 5 5 10-11" fill="none" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /><rect x="99" y="283" width="39" height="8" rx="4" fill="#0f172a" /><rect x="99" y="300" width="28" height="6" rx="3" fill="#cbd5e1" />
  </motion.g>
</svg>;

const RecoveryIllustration = () => <svg viewBox="0 0 560 370" role="img" aria-label="Secure password recovery" className="w-full overflow-visible">
  <SvgDefs id="recovery" />
  <motion.circle cx="77" cy="104" r="17" fill="#d1fae5" animate={float(5)} /><motion.circle cx="486" cy="103" r="10" fill="#bae6fd" animate={float(4, 6)} />
  <g filter="url(#recovery-shadow)"><rect x="112" y="50" width="336" height="245" rx="27" fill="white" /><path d="M112 77a27 27 0 0 1 27-27h282a27 27 0 0 1 27 27v33H112Z" fill="#f8fafc" /><circle cx="144" cy="93" r="6" fill="#10b981" /><rect x="160" y="88" width="85" height="10" rx="5" fill="#cbd5e1" />
    <motion.rect x="174" y="133" width="212" height="112" rx="18" fill="#f0fdf4" animate={{ y: [-2, 2, -2] }} transition={{ duration: 4, repeat: Infinity }} /><path d="M203 161h52m-52 17h105m-105 17h76" stroke="#86efac" strokeWidth="8" strokeLinecap="round" /><circle cx="344" cy="189" r="25" fill="#10b981" /><path d="m332 189 8 8 17-19" fill="none" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
  </g>
  <motion.g filter="url(#recovery-shadow)" animate={float(5.2, 7)}><rect x="372" y="249" width="126" height="73" rx="18" fill="#0f172a" /><path d="M405 285v-8a13 13 0 0 1 26 0v8" fill="none" stroke="#86efac" strokeWidth="3" strokeLinecap="round" /><rect x="400" y="284" width="36" height="23" rx="6" fill="#10b981" /></motion.g>
  <motion.g filter="url(#recovery-shadow)" animate={float(4.5, 6)}><rect x="43" y="255" width="123" height="70" rx="18" fill="white" /><circle cx="77" cy="290" r="16" fill="#d1fae5" /><path d="M70 290h14m-7-7v14" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" /><rect x="104" y="280" width="39" height="8" rx="4" fill="#0f172a" /><rect x="104" y="297" width="27" height="6" rx="3" fill="#cbd5e1" /></motion.g>
</svg>;

export const AuthIllustration = ({ page = 'login' }) => {
  if (page === 'register') return <OnboardingIllustration />;
  if (page === 'forgot-password') return <RecoveryIllustration />;
  return <SecurityIllustration />;
};
