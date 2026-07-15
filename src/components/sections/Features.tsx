import { motion } from 'framer-motion';
import { features } from '../../data/mockData';

export function Features() {
  return (
    <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div
        className="text-center mb-14"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10% 0px' }} transition={{ duration: 0.5 }}
      >
        <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ color: 'var(--text)' }}>
          Everything you need to <span className="gradient-text">ship faster</span>
        </h2>
        <p className="text-lg max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>
          Powerful features designed to accelerate your development workflow from idea to production.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {features.map((feature, i) => (
          <motion.div
            key={feature.title}
            className="group glass rounded-2xl p-6 relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ delay: i * 0.06, duration: 0.5 }}
            whileHover={{ y: -6, scale: 1.02 }}
          >
            <motion.div
              className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
              style={{ background: `${feature.color}20`, border: `1px solid ${feature.color}30` }}
              whileHover={{ rotate: 12, scale: 1.1 }}
            >
              <feature.icon size={24} style={{ color: feature.color }} />
            </motion.div>
            <h3 className="text-lg font-bold mb-2" style={{ color: 'var(--text)' }}>{feature.title}</h3>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{feature.description}</p>
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-1 origin-left"
              style={{ background: feature.color }}
              initial={{ scaleX: 0 }}
              whileHover={{ scaleX: 1 }}
              transition={{ duration: 0.3 }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
