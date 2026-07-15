import { motion } from 'framer-motion';
import { timelineEvents } from '../../data/mockData';

export function Timeline() {
  return (
    <section className="py-24 px-6 max-w-4xl mx-auto">
      <motion.div className="text-center mb-14"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ color: 'var(--text)' }}>
          Our <span className="gradient-text">journey</span>
        </h2>
        <p className="text-lg max-w-lg mx-auto" style={{ color: 'var(--text-muted)' }}>
          From a simple idea to a global platform.
        </p>
      </motion.div>

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2" style={{ background: 'var(--border)' }} />

        <div className="flex flex-col gap-8">
          {timelineEvents.map((event, i) => (
            <motion.div
              key={event.year}
              className={`relative flex items-center gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-15% 0px' }}
              transition={{ duration: 0.5 }}
            >
              {/* Node */}
              <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">
                <motion.div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center"
                  style={{ background: 'var(--primary)', boxShadow: '0 0 20px var(--primary)' }}
                  whileHover={{ scale: 1.2, rotate: 15 }}
                >
                  <event.icon size={20} className="text-white" />
                </motion.div>
              </div>

              {/* Content */}
              <div className={`ml-16 md:ml-0 md:w-1/2 ${i % 2 === 0 ? 'md:pr-12 md:text-right' : 'md:pl-12'}`}>
                <motion.div className="glass rounded-2xl p-5" whileHover={{ scale: 1.03 }}>
                  <span className="text-2xl font-black" style={{ color: 'var(--primary)' }}>{event.year}</span>
                  <h3 className="font-bold text-lg mt-1" style={{ color: 'var(--text)' }}>{event.title}</h3>
                  <p className="text-sm mt-2" style={{ color: 'var(--text-muted)' }}>{event.description}</p>
                </motion.div>
              </div>
              <div className="hidden md:block md:w-1/2" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
