import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Lock, Eye, EyeOff, Check, AlertCircle, LogIn, UserPlus, Shield } from 'lucide-react';
import { SectionHeader, DemoCard, type SectionMeta } from '../components/shared';

export const authMeta: SectionMeta = { id: 'auth', label: 'Auth', Icon: Shield, color: '#06b6d4' };

/* ── Register Form ── */
function RegisterDemo() {
  const [step, setStep] = useState<'form' | 'loading' | 'success'>('form');
  const [showPass, setShowPass] = useState(false);
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [focused, setFocused] = useState<string | null>(null);

  const strength = pass.length === 0 ? 0 : pass.length < 6 ? 1 : pass.length < 10 ? 2 : 3;
  const strengthColors = ['transparent', '#ef4444', '#f59e0b', '#10b981'];
  const strengthLabels = ['', 'Zayıf', 'Orta', 'Güçlü'];

  const submit = () => {
    if (!email || !pass) return;
    setStep('loading');
    setTimeout(() => setStep('success'), 1800);
  };

  if (step === 'success') {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-4"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.1 }}
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: '#10b98125', border: '2px solid #10b981' }}
        >
          <Check size={28} className="text-emerald-400" />
        </motion.div>
        <p className="text-white font-bold">Hesap oluşturuldu!</p>
        <p className="text-slate-500 text-xs">Hoş geldiniz</p>
        <motion.button
          onClick={() => { setStep('form'); setEmail(''); setPass(''); }}
          className="px-4 py-2 rounded-xl text-xs font-semibold text-cyan-400"
          style={{ background: '#06b6d415', border: '1px solid #06b6d430' }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Tekrar Dene
        </motion.button>
      </motion.div>
    );
  }

  return (
    <div className="w-full flex flex-col gap-3">
      {/* Email */}
      <div className="relative">
        <motion.div
          className="absolute left-3 top-1/2 -translate-y-1/2"
          animate={{ color: focused === 'email' ? '#06b6d4' : '#475569' }}
        >
          <Mail size={15} />
        </motion.div>
        <input
          value={email}
          onChange={e => setEmail(e.target.value)}
          onFocus={() => setFocused('email')}
          onBlur={() => setFocused(null)}
          placeholder="E-posta"
          className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm text-white outline-none transition-all"
          style={{
            background: '#0f0f1e',
            border: `1px solid ${focused === 'email' ? '#06b6d4' : 'rgba(255,255,255,0.08)'}`,
            boxShadow: focused === 'email' ? '0 0 0 3px #06b6d415' : 'none',
          }}
        />
      </div>

      {/* Password */}
      <div className="relative">
        <motion.div
          className="absolute left-3 top-1/2 -translate-y-1/2"
          animate={{ color: focused === 'pass' ? '#06b6d4' : '#475569' }}
        >
          <Lock size={15} />
        </motion.div>
        <input
          type={showPass ? 'text' : 'password'}
          value={pass}
          onChange={e => setPass(e.target.value)}
          onFocus={() => setFocused('pass')}
          onBlur={() => setFocused(null)}
          placeholder="Şifre"
          className="w-full pl-9 pr-10 py-2.5 rounded-xl text-sm text-white outline-none"
          style={{
            background: '#0f0f1e',
            border: `1px solid ${focused === 'pass' ? '#06b6d4' : 'rgba(255,255,255,0.08)'}`,
            boxShadow: focused === 'pass' ? '0 0 0 3px #06b6d415' : 'none',
            transition: 'all 0.2s',
          }}
        />
        <button
          type="button"
          onClick={() => setShowPass(s => !s)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
        >
          {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
        </button>
      </div>

      {/* Password strength */}
      <AnimatePresence>
        {pass.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="flex gap-1 mb-1">
              {[1, 2, 3].map(i => (
                <motion.div
                  key={i}
                  className="h-1 flex-1 rounded-full"
                  animate={{ background: i <= strength ? strengthColors[strength] : '#1e293b' }}
                  transition={{ duration: 0.3 }}
                />
              ))}
            </div>
            <p className="text-xs" style={{ color: strengthColors[strength] }}>{strengthLabels[strength]}</p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Submit */}
      <motion.button
        onClick={submit}
        className="w-full py-3 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2"
        style={{ background: 'linear-gradient(135deg, #06b6d4, #6366f1)' }}
        whileHover={{ scale: 1.02, boxShadow: '0 0 24px #06b6d440' }}
        whileTap={{ scale: 0.97 }}
      >
        {step === 'loading' ? (
          <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}>
            <UserPlus size={16} />
          </motion.div>
        ) : (
          <><UserPlus size={16} /> Kayıt Ol</>
        )}
      </motion.button>
    </div>
  );
}

/* ── Error Login ── */
function ErrorLoginDemo() {
  const [attempt, setAttempt] = useState(0);
  const [shaking, setShaking] = useState(false);
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');

  const tryLogin = () => {
    if (!user || !pass) return;
    setShaking(true);
    setAttempt(a => a + 1);
    setTimeout(() => setShaking(false), 600);
  };

  return (
    <div className="w-full flex flex-col gap-3">
      <AnimatePresence>
        {attempt > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="flex items-center gap-2 px-3 py-2.5 rounded-xl overflow-hidden"
            style={{ background: '#ef444415', border: '1px solid #ef444430' }}
          >
            <AlertCircle size={14} className="text-red-400 shrink-0" />
            <p className="text-red-400 text-xs font-medium">
              {attempt === 1 && 'Hatalı e-posta veya şifre.'}
              {attempt === 2 && 'Tekrar yanlış! 3 deneme hakkınız var.'}
              {attempt >= 3 && 'Hesabınız geçici olarak kilitlendi.'}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        animate={shaking ? { x: [-8, 8, -6, 6, -3, 3, 0] } : { x: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex flex-col gap-2"
      >
        <div className="relative">
          <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            value={user}
            onChange={e => setUser(e.target.value)}
            placeholder="Kullanıcı adı"
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm text-white outline-none"
            style={{
              background: '#0f0f1e',
              border: `1px solid ${attempt > 0 ? '#ef444440' : 'rgba(255,255,255,0.08)'}`,
              transition: 'border-color 0.3s',
            }}
          />
        </div>
        <div className="relative">
          <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="password"
            value={pass}
            onChange={e => setPass(e.target.value)}
            placeholder="Şifre"
            className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm text-white outline-none"
            style={{
              background: '#0f0f1e',
              border: `1px solid ${attempt > 0 ? '#ef444440' : 'rgba(255,255,255,0.08)'}`,
              transition: 'border-color 0.3s',
            }}
          />
        </div>
      </motion.div>

      <motion.button
        onClick={tryLogin}
        disabled={attempt >= 3}
        className="w-full py-3 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2"
        style={{
          background: attempt >= 3 ? '#374151' : 'linear-gradient(135deg, #ef4444, #dc2626)',
          opacity: attempt >= 3 ? 0.6 : 1,
        }}
        whileHover={attempt < 3 ? { scale: 1.02 } : {}}
        whileTap={attempt < 3 ? { scale: 0.97 } : {}}
      >
        <LogIn size={16} /> Giriş Yap
      </motion.button>

      {attempt >= 3 && (
        <motion.button
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          onClick={() => { setAttempt(0); setUser(''); setPass(''); }}
          className="text-xs text-cyan-400 underline text-center"
        >
          Sıfırla
        </motion.button>
      )}
    </div>
  );
}

/* ── Email Verification ── */
function EmailVerifyDemo() {
  const [sent, setSent] = useState(false);
  const [verified, setVerified] = useState(false);

  if (verified) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-3"
      >
        <motion.div
          initial={{ scale: 0, rotate: -45 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 300 }}
          className="w-14 h-14 rounded-full flex items-center justify-center"
          style={{ background: '#10b98120', border: '2px solid #10b981' }}
        >
          <Check size={24} className="text-emerald-400" />
        </motion.div>
        <p className="text-white font-bold text-sm">E-posta doğrulandı!</p>
        <motion.button
          onClick={() => { setSent(false); setVerified(false); }}
          className="text-xs text-cyan-400"
          whileHover={{ scale: 1.05 }}
        >
          Tekrar Dene
        </motion.button>
      </motion.div>
    );
  }

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-4 text-center"
      >
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [0, 5, -5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="w-14 h-14 rounded-full flex items-center justify-center"
          style={{ background: '#06b6d415', border: '1px solid #06b6d430' }}
        >
          <Mail size={24} className="text-cyan-400" />
        </motion.div>
        <div>
          <p className="text-white font-bold text-sm mb-1">Posta kutunuzu kontrol edin</p>
          <p className="text-slate-500 text-xs">ornek@email.com adresine link gönderildi</p>
        </div>
        {/* OTP boxes */}
        <div className="flex gap-2">
          {[0,1,2,3,4,5].map(i => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="w-9 h-11 rounded-xl flex items-center justify-center font-black text-lg"
              style={{ background: '#0f0f1e', border: '1px solid rgba(255,255,255,0.1)', color: '#06b6d4' }}
            >
              {['3','7','_','_','_','_'][i]}
            </motion.div>
          ))}
        </div>
        <motion.button
          onClick={() => setVerified(true)}
          className="px-6 py-2.5 rounded-xl font-bold text-white text-sm"
          style={{ background: 'linear-gradient(135deg, #06b6d4, #6366f1)' }}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
        >
          Doğrula
        </motion.button>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 w-full">
      <div className="relative w-full">
        <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          placeholder="E-posta adresiniz"
          className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm text-white outline-none"
          style={{ background: '#0f0f1e', border: '1px solid rgba(255,255,255,0.08)' }}
        />
      </div>
      <motion.button
        onClick={() => setSent(true)}
        className="w-full py-3 rounded-xl font-bold text-white text-sm flex items-center justify-center gap-2"
        style={{ background: 'linear-gradient(135deg, #06b6d4, #6366f1)' }}
        whileHover={{ scale: 1.02, boxShadow: '0 0 24px #06b6d440' }}
        whileTap={{ scale: 0.97 }}
      >
        <Mail size={16} /> Doğrulama Gönder
      </motion.button>
    </div>
  );
}

export default function AuthAnimations() {
  const cards = [
    { label: 'Kayıt Ol', node: <RegisterDemo /> },
    { label: 'Hatalı Giriş', node: <ErrorLoginDemo /> },
    { label: 'E-posta Doğrulama', node: <EmailVerifyDemo /> },
  ];
  return (
    <section id="auth" className="py-28 px-6 max-w-6xl mx-auto">
      <SectionHeader number="08" title="Kimlik Doğrulama" description="Kayıt, giriş ve e-posta doğrulama animasyonları" color="#06b6d4" Icon={Shield} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cards.map(c => <DemoCard key={c.label} label={c.label}>{c.node}</DemoCard>)}
      </div>
    </section>
  );
}
