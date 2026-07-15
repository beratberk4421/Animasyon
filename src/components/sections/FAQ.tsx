import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import { faqItems } from '../../data/mockData';

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 px-6 max-w-3xl mx-auto">
      <motion.div className="text-center mb-14"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest mb-5 glass"
          style={{ color: 'var(--primary)' }}>
          <HelpCircle size={13} /> FAQ
        </div>
        <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ color: 'var(--text)' }}>
          Frequently asked <span className="gradient-text">questions</span>
        </h2>
      </motion.div>

      <div className="flex flex-col gap-3">
        {faqItems.map((item, i) => (
          <motion.div
            key={i}
            className="glass rounded-2xl overflow-hidden"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
          >
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between px-6 py-4 text-left"
            >
              <span className="font-bold text-sm md:text-base" style={{ color: 'var(--text)' }}>{item.question}</span>
              <motion.div animate={{ rotate: open === i ? 180 : 0 }} transition={{ duration: 0.2 }}>
                <div className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'var(--bg-elevated)' }}>
                  {open === i ? <Minus size={14} style={{ color: 'var(--primary)' }} /> : <Plus size={14} style={{ color: 'var(--primary)' }} />}
                </div>
              </motion.div>
            </button>
            <AnimatePresence initial={false}>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-4 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
