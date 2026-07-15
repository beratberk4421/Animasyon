import { motion } from 'framer-motion';
import { useState } from 'react';
import { Check, Star } from 'lucide-react';
import { pricingPlans } from '../../data/mockData';
import { useToast } from '../../context/ToastContext';

export function Pricing() {
  const [yearly, setYearly] = useState(false);
  const { show } = useToast();

  return (
    <section id="pricing" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div className="text-center mb-14"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ color: 'var(--text)' }}>
          Simple, transparent <span className="gradient-text">pricing</span>
        </h2>
        <p className="text-lg max-w-lg mx-auto mb-8" style={{ color: 'var(--text-muted)' }}>
          Choose the plan that fits your needs. No hidden fees, cancel anytime.
        </p>

        {/* Toggle */}
        <div className="inline-flex items-center gap-3 p-1 rounded-2xl glass">
          <button onClick={() => setYearly(false)}
            className="px-5 py-2 rounded-xl text-sm font-bold transition-all"
            style={{ background: !yearly ? 'var(--primary)' : 'transparent', color: !yearly ? '#fff' : 'var(--text-muted)' }}>
            Monthly
          </button>
          <button onClick={() => setYearly(true)}
            className="px-5 py-2 rounded-xl text-sm font-bold transition-all"
            style={{ background: yearly ? 'var(--primary)' : 'transparent', color: yearly ? '#fff' : 'var(--text-muted)' }}>
            Yearly
            <span className="ml-1 text-xs" style={{ color: 'var(--success)' }}>-20%</span>
          </button>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {pricingPlans.map((plan, i) => (
          <motion.div
            key={plan.name}
            className={`relative glass rounded-3xl p-8 ${plan.recommended ? 'ring-2' : ''}`}
            style={{ '--tw-ring-color': 'var(--primary)' } as React.CSSProperties}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -8 }}
          >
            {plan.recommended && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold text-white flex items-center gap-1"
                style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
                <Star size={12} fill="white" /> Recommended
              </div>
            )}
            <plan.icon size={28} style={{ color: 'var(--primary)' }} />
            <h3 className="text-xl font-bold mt-4" style={{ color: 'var(--text)' }}>{plan.name}</h3>
            <div className="mt-4 mb-6">
              <span className="text-4xl font-black" style={{ color: 'var(--text)' }}>
                ${yearly ? plan.yearlyPrice : plan.price}
              </span>
              <span className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {yearly ? '/year' : '/month'}
              </span>
            </div>
            <ul className="space-y-3 mb-8">
              {plan.features.map(f => (
                <li key={f} className="flex items-center gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                  <Check size={16} style={{ color: 'var(--success)' }} />
                  {f}
                </li>
              ))}
            </ul>
            <motion.button
              onClick={() => show('success', `You selected the ${plan.name} plan!`)}
              className="w-full py-3 rounded-xl text-sm font-bold transition-all"
              style={{
                background: plan.recommended ? 'linear-gradient(135deg, var(--primary), var(--secondary))' : 'var(--bg-elevated)',
                color: plan.recommended ? '#fff' : 'var(--text)',
                border: plan.recommended ? 'none' : '1px solid var(--border)',
              }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
            >
              Choose {plan.name}
            </motion.button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
