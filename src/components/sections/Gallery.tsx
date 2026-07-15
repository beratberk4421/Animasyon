import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { galleryItems, galleryCategories } from '../../data/mockData';
import { Modal } from '../ui/Modal';

export function Gallery() {
  const [filter, setFilter] = useState('All');
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = filter === 'All' ? galleryItems : galleryItems.filter(item => item.category === filter);

  return (
    <section id="gallery" className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div className="text-center mb-14"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ color: 'var(--text)' }}>
          Our <span className="gradient-text">portfolio</span>
        </h2>
        <p className="text-lg max-w-lg mx-auto mb-8" style={{ color: 'var(--text-muted)' }}>
          A collection of our finest work across different categories.
        </p>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2">
          {galleryCategories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              style={{
                background: filter === cat ? 'var(--primary)' : 'var(--bg-elevated)',
                color: filter === cat ? '#fff' : 'var(--text-muted)',
                border: `1px solid ${filter === cat ? 'var(--primary)' : 'var(--border)'}`,
              }}>
              {cat}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div layout className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <AnimatePresence>
          {filtered.map(item => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              onClick={() => setLightbox(item.id)}
            >
              <img src={item.image} alt={item.title} className="w-full h-48 object-cover" loading="lazy" />
              <motion.div
                className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ background: 'rgba(0,0,0,0.6)' }}
              >
                <ZoomIn size={24} className="text-white mb-2" />
                <p className="text-white font-bold text-sm">{item.title}</p>
                <p className="text-white/60 text-xs">{item.category}</p>
              </motion.div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <Modal isOpen={lightbox !== null} onClose={() => setLightbox(null)} maxWidth="max-w-3xl">
        {lightbox !== null && (
          <div>
            <img src={galleryItems.find(i => i.id === lightbox)?.image} alt="" className="w-full rounded-2xl" />
            <div className="mt-4">
              <h3 className="font-bold text-lg" style={{ color: 'var(--text)' }}>
                {galleryItems.find(i => i.id === lightbox)?.title}
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-muted)' }}>
                {galleryItems.find(i => i.id === lightbox)?.category}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
