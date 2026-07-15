import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Mail, Check, ArrowRight } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState('');
  const { show } = useToast();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) { setError('Email is required'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setError('Invalid email format'); return; }
    setError('');
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
      show('success', 'Subscribed successfully!');
      setEmail('');
      setTimeout(() => setDone(false), 3000);
    }, 1200);
  };

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto">
      <motion.div
        className="glass rounded-3xl p-8 md:p-12 text-center relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
      >
        <motion.div
          className="absolute inset-0 opacity-10"
          style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}
          animate={{ backgroundPosition: ['0% 0%', '100% 100%', '0% 0%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
        />
        <div className="relative z-10">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl mb-5"
            style={{ background: 'var(--primary)' + '20' }}>
            <Mail size={24} style={{ color: 'var(--primary)' }} />
          </div>
          <h2 className="text-3xl md:text-4xl font-black mb-3" style={{ color: 'var(--text)' }}>
            Stay in the <span className="gradient-text">loop</span>
          </h2>
          <p className="text-lg mb-6 max-w-md mx-auto" style={{ color: 'var(--text-muted)' }}>
            Subscribe to our newsletter for product updates, tips, and exclusive offers.
          </p>
          <form onSubmit={submit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="flex-1 relative">
              <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
              <input
                value={email} onChange={e => setEmail(e.target.value)}
                placeholder="Enter your email" type="email"
                className="w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none"
                style={{ background: 'var(--bg-elevated)', border: `1px solid ${error ? 'var(--error)' : 'var(--border)'}`, color: 'var(--text)' }}
              />
            </div>
            <motion.button
              type="submit" disabled={loading || done}
              whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white whitespace-nowrap"
              style={{ background: done ? 'var(--success)' : 'linear-gradient(135deg, var(--primary), var(--secondary))' }}
            >
              {done ? <><Check size={16} /> Done!</> : loading ? <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}><Mail size={16} /></motion.div> : <>Subscribe <ArrowRight size={16} /></>}
            </motion.button>
          </form>
          <AnimatePresence>
            {error && <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="text-xs mt-2" style={{ color: 'var(--error)' }}>{error}</motion.p>}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
