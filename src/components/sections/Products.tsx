import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Star, Heart, ShoppingCart, Search } from 'lucide-react';
import { products, productCategories } from '../../data/mockData';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { Pagination } from '../ui/Pagination';

export function Products() {
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [sortOpen, setSortOpen] = useState(false);
  const perPage = 6;

  const { addToCart, toggleWishlist, wishlist } = useCart();
  const { show } = useToast();

  let filtered = filter === 'All' ? products : products.filter(p => p.category === filter);
  if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));

  filtered = [...filtered].sort((a, b) => {
    switch (sort) {
      case 'price-low': return a.price - b.price;
      case 'price-high': return b.price - a.price;
      case 'rating': return b.rating - a.rating;
      default: return 0;
    }
  });

  const totalPages = Math.ceil(filtered.length / perPage);
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  const sortLabels: Record<string, string> = { featured: 'Featured', 'price-low': 'Price: Low to High', 'price-high': 'Price: High to Low', rating: 'Top Rated' };

  return (
    <section className="py-24 px-6 max-w-7xl mx-auto">
      <motion.div className="text-center mb-14"
        initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <h2 className="text-4xl md:text-5xl font-black mb-4" style={{ color: 'var(--text)' }}>
          Shop <span className="gradient-text">products</span>
        </h2>
      </motion.div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex flex-wrap gap-2">
          {productCategories.map(cat => (
            <button key={cat} onClick={() => { setFilter(cat); setPage(1); }}
              className="px-4 py-2 rounded-xl text-sm font-semibold transition-all"
              style={{ background: filter === cat ? 'var(--primary)' : 'var(--bg-elevated)', color: filter === cat ? '#fff' : 'var(--text-muted)', border: `1px solid ${filter === cat ? 'var(--primary)' : 'var(--border)'}` }}>
              {cat}
            </button>
          ))}
        </div>
        <div className="flex-1" />
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
          <input
            value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search products..."
            className="pl-10 pr-4 py-2 rounded-xl text-sm glass outline-none w-full md:w-48"
            style={{ color: 'var(--text)' }}
          />
        </div>
        <div className="relative">
          <button onClick={() => setSortOpen(o => !o)} className="px-4 py-2 rounded-xl text-sm font-semibold glass"
            style={{ color: 'var(--text)' }}>
            {sortLabels[sort]} ▾
          </button>
          <AnimatePresence>
            {sortOpen && (
              <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                className="absolute top-full right-0 mt-1 w-48 glass rounded-xl p-2 z-20">
                {Object.entries(sortLabels).map(([key, label]) => (
                  <button key={key} onClick={() => { setSort(key as typeof sort); setSortOpen(false); }}
                    className="block w-full text-left px-3 py-2 rounded-lg text-sm hover:opacity-80"
                    style={{ color: sort === key ? 'var(--primary)' : 'var(--text-muted)' }}>
                    {label}
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {paged.map(product => (
            <motion.div key={product.id} layout
              initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group glass rounded-3xl overflow-hidden" whileHover={{ y: -6 }}>
              <div className="relative h-48 overflow-hidden">
                <motion.img src={product.image} alt={product.name} className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }} transition={{ duration: 0.4 }} loading="lazy" />
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className="absolute top-3 right-3 w-9 h-9 rounded-xl flex items-center justify-center glass"
                >
                  <Heart size={16} fill={wishlist.includes(product.id) ? 'var(--error)' : 'none'}
                    style={{ color: wishlist.includes(product.id) ? 'var(--error)' : 'var(--text-muted)' }} />
                </button>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={12} fill={i < product.rating ? '#fbbf24' : 'none'} className={i < product.rating ? 'text-yellow-400' : 'text-gray-600'} />
                  ))}
                </div>
                <h3 className="font-bold mb-1" style={{ color: 'var(--text)' }}>{product.name}</h3>
                <p className="text-sm mb-4" style={{ color: 'var(--text-muted)' }}>{product.category}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-black" style={{ color: 'var(--text)' }}>${product.price}</span>
                  <motion.button
                    onClick={() => { addToCart(product); show('success', `${product.name} added to cart!`); }}
                    whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white"
                    style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
                    <ShoppingCart size={14} /> Add
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <div className="text-center py-20" style={{ color: 'var(--text-muted)' }}>
          <Search size={40} className="mx-auto mb-4 opacity-30" />
          <p>No products found.</p>
        </div>
      )}

      {totalPages > 1 && <Pagination page={page} totalPages={totalPages} onChange={setPage} />}
    </section>
  );
}
