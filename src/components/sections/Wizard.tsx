import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Check, ChevronRight, User, Mail, CreditCard, CheckCircle } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

const steps = [
  { id: 1, label: 'Account', icon: User },
  { id: 2, label: 'Profile', icon: Mail },
  { id: 3, label: 'Payment', icon: CreditCard },
  { id: 4, label: 'Confirm', icon: CheckCircle },
];

export function Wizard() {
  const [step, setStep] = useState(1);
  const [data, setData] = useState({ username: '', email: '', bio: '', card: '' });
  const { show } = useToast();

  const next = () => step < 4 && setStep(s => s + 1);
  const prev = () => step > 1 && setStep(s => s - 1);
  const finish = () => { show('success', 'Setup complete!'); setStep(1); setData({ username: '', email: '', bio: '', card: '' }); };

  return (
    <section className="py-24 px-6 max-w-2xl mx-auto">
      <motion.div className="text-center mb-14"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ color: 'var(--text)' }}>
          Setup <span className="gradient-text">wizard</span>
        </h2>
        <p className="text-lg" style={{ color: 'var(--text-muted)' }}>Complete your account setup in 4 easy steps.</p>
      </motion.div>

      <div className="glass rounded-3xl p-8">
        {/* Stepper */}
        <div className="flex items-center justify-between mb-8 relative">
          <div className="absolute left-0 right-0 top-1/2 h-0.5 -translate-y-1/2" style={{ background: 'var(--border)' }} />
          <motion.div
            className="absolute left-0 top-1/2 h-0.5 -translate-y-1/2 origin-left"
            style={{ background: 'var(--primary)' }}
            animate={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
          {steps.map(s => (
            <div key={s.id} className="relative z-10 flex flex-col items-center gap-2">
              <motion.div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm"
                animate={{
                  background: step >= s.id ? 'var(--primary)' : 'var(--bg-elevated)',
                  color: step >= s.id ? '#fff' : 'var(--text-muted)',
                  scale: step === s.id ? 1.15 : 1,
                }}
              >
                {step > s.id ? <Check size={16} /> : <s.icon size={16} />}
              </motion.div>
              <span className="text-[10px] font-semibold" style={{ color: step >= s.id ? 'var(--text)' : 'var(--text-muted)' }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Step content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.3 }}
            className="min-h-[160px] flex flex-col gap-4"
          >
            {step === 1 && (
              <>
                <h3 className="font-bold text-lg" style={{ color: 'var(--text)' }}>Create your account</h3>
                <input value={data.username} onChange={e => setData({ ...data, username: e.target.value })} placeholder="Username"
                  className="px-4 py-3 rounded-xl text-sm outline-none" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text)' }} />
                <input value={data.email} onChange={e => setData({ ...data, email: e.target.value })} placeholder="Email" type="email"
                  className="px-4 py-3 rounded-xl text-sm outline-none" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text)' }} />
              </>
            )}
            {step === 2 && (
              <>
                <h3 className="font-bold text-lg" style={{ color: 'var(--text)' }}>Tell us about you</h3>
                <textarea value={data.bio} onChange={e => setData({ ...data, bio: e.target.value })} placeholder="Short bio..." rows={4}
                  className="px-4 py-3 rounded-xl text-sm outline-none resize-none" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text)' }} />
              </>
            )}
            {step === 3 && (
              <>
                <h3 className="font-bold text-lg" style={{ color: 'var(--text)' }}>Payment details</h3>
                <input value={data.card} onChange={e => setData({ ...data, card: e.target.value })} placeholder="Card number"
                  className="px-4 py-3 rounded-xl text-sm outline-none" style={{ background: 'var(--bg-elevated)', border: '1px solid var(--border)', color: 'var(--text)' }} />
              </>
            )}
            {step === 4 && (
              <>
                <h3 className="font-bold text-lg" style={{ color: 'var(--text)' }}>Review & confirm</h3>
                <div className="flex flex-col gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                  <p>Username: <span style={{ color: 'var(--text)' }}>{data.username || 'N/A'}</span></p>
                  <p>Email: <span style={{ color: 'var(--text)' }}>{data.email || 'N/A'}</span></p>
                  <p>Bio: <span style={{ color: 'var(--text)' }}>{data.bio || 'N/A'}</span></p>
                  <p>Card: <span style={{ color: 'var(--text)' }}>{data.card ? `****${data.card.slice(-4)}` : 'N/A'}</span></p>
                </div>
              </>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div className="flex justify-between mt-6">
          <motion.button onClick={prev} disabled={step === 1}
            whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
            className="px-5 py-2.5 rounded-xl text-sm font-bold glass disabled:opacity-30"
            style={{ color: 'var(--text)' }}>
            ← Back
          </motion.button>
          {step < 4 ? (
            <motion.button onClick={next}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1 px-5 py-2.5 rounded-xl text-sm font-bold text-white"
              style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
              Next <ChevronRight size={16} />
            </motion.button>
          ) : (
            <motion.button onClick={finish}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="flex items-center gap-1 px-5 py-2.5 rounded-xl text-sm font-bold text-white"
              style={{ background: 'var(--success)' }}>
              <Check size={16} /> Complete
            </motion.button>
          )}
        </div>
      </div>
    </section>
  );
}
