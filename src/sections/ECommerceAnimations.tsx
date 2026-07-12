import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Heart, Star, Package, Plus, Minus, Trash2, Check, ShoppingBag } from 'lucide-react';
import { SectionHeader, DemoCard, type SectionMeta } from '../components/shared';

export const ecommerceMeta: SectionMeta = { id: 'ecommerce', label: 'E-Ticaret', Icon: ShoppingCart, color: '#f97316' };

/* ── Add to Cart ── */
function AddToCartDemo() {
  const [state, setState] = useState<'idle' | 'adding' | 'added'>('idle');
  const [count, setCount] = useState(0);
  const [flies, setFlies] = useState<{ id: number }[]>([]);

  const handleAdd = () => {
    if (state !== 'idle') return;
    setState('adding');
    const id = Date.now();
    setFlies(f => [...f, { id }]);
    setTimeout(() => {
      setFlies(f => f.filter(x => x.id !== id));
      setState('added');
      setCount(c => c + 1);
      setTimeout(() => setState('idle'), 1500);
    }, 700);
  };

  return (
    <div className="flex flex-col items-center gap-5 w-full">
      {/* Product */}
      <div className="w-full rounded-2xl overflow-hidden" style={{ background: '#0f0f1e', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div className="h-28 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #1e1030, #0f1a30)' }}>
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ShoppingBag size={48} className="text-orange-400 opacity-60" />
          </motion.div>
          <div className="absolute top-3 right-3 flex gap-1">
            {[1,2,3,4,5].map(i => <Star key={i} size={10} fill="#fbbf24" className="text-yellow-400" />)}
          </div>
        </div>
        <div className="p-4">
          <p className="text-white font-bold text-sm mb-1">Premium Ürün</p>
          <p className="text-orange-400 font-black text-lg">₺299</p>
        </div>
      </div>

      {/* Fly-to-cart particles */}
      <div className="relative">
        {flies.map(f => (
          <motion.div
            key={f.id}
            className="absolute rounded-full pointer-events-none z-50"
            style={{ width: 12, height: 12, background: '#f97316', left: 0, top: 0 }}
            initial={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            animate={{ opacity: 0, scale: 0.3, x: 80, y: -60 }}
            transition={{ duration: 0.7, ease: [0.4, 0, 0.6, 1] }}
          />
        ))}

        <motion.button
          onClick={handleAdd}
          className="flex items-center gap-3 px-6 py-3 rounded-2xl font-bold text-white text-sm relative overflow-hidden"
          style={{ background: state === 'added' ? 'linear-gradient(135deg, #10b981, #059669)' : 'linear-gradient(135deg, #f97316, #ef4444)' }}
          whileHover={{ scale: 1.04, boxShadow: state === 'added' ? '0 0 24px #10b98160' : '0 0 24px #f9731660' }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.3 }}
        >
          <AnimatePresence mode="wait">
            {state === 'idle' && (
              <motion.span key="idle" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="flex items-center gap-2">
                <ShoppingCart size={16} /> Sepete Ekle
              </motion.span>
            )}
            {state === 'adding' && (
              <motion.span key="adding" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.5, repeat: Infinity, ease: 'linear' }}>
                  <ShoppingCart size={16} />
                </motion.div>
                Ekleniyor…
              </motion.span>
            )}
            {state === 'added' && (
              <motion.span key="added" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
                <Check size={16} /> Sepete Eklendi!
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Cart badge */}
      <div className="relative inline-flex">
        <ShoppingCart size={28} className="text-slate-400" />
        <AnimatePresence>
          {count > 0 && (
            <motion.span
              key={count}
              initial={{ scale: 0, rotate: -20 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0 }}
              className="absolute -top-2 -right-2 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-black text-white"
              style={{ background: '#f97316' }}
            >
              {count}
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ── Favorite / Wishlist ── */
function FavoriteDemo() {
  const [liked, setLiked] = useState(false);
  const [burst, setBurst] = useState(false);

  const toggle = () => {
    if (!liked) {
      setBurst(true);
      setTimeout(() => setBurst(false), 600);
    }
    setLiked(l => !l);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        {burst && Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full pointer-events-none"
            style={{
              width: 6, height: 6,
              background: ['#f97316','#ef4444','#ec4899','#f59e0b','#f97316','#ef4444','#ec4899','#fbbf24'][i],
              left: '50%', top: '50%',
            }}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{
              x: Math.cos((i / 8) * Math.PI * 2) * 40,
              y: Math.sin((i / 8) * Math.PI * 2) * 40,
              opacity: 0, scale: 0
            }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
          />
        ))}
        <motion.button
          onClick={toggle}
          whileTap={{ scale: 0.8 }}
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{ background: liked ? '#ef444420' : '#ffffff08', border: `1px solid ${liked ? '#ef444440' : '#ffffff12'}` }}
        >
          <motion.div
            animate={liked ? { scale: [1, 1.4, 1], rotate: [0, -15, 15, 0] } : { scale: 1 }}
            transition={{ duration: 0.4 }}
          >
            <Heart
              size={28}
              fill={liked ? '#ef4444' : 'none'}
              className={liked ? 'text-red-500' : 'text-slate-500'}
            />
          </motion.div>
        </motion.button>
      </div>
      <p className="text-slate-500 text-xs">{liked ? 'Favorilere eklendi!' : 'Favorilere ekle'}</p>
    </div>
  );
}

/* ── Quantity Selector ── */
function QuantityDemo() {
  const [qty, setQty] = useState(1);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex items-center gap-3 rounded-2xl p-1" style={{ background: '#0f0f1e', border: '1px solid rgba(255,255,255,0.08)' }}>
        <motion.button
          onClick={() => setQty(q => Math.max(1, q - 1))}
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
          style={{ background: qty <= 1 ? '#1a1a2e' : '#1e293b' }}
          whileTap={{ scale: 0.88 }}
          disabled={qty <= 1}
        >
          <Minus size={14} />
        </motion.button>

        <AnimatePresence mode="wait">
          <motion.span
            key={qty}
            initial={{ opacity: 0, y: -12, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.8 }}
            transition={{ duration: 0.18 }}
            className="w-10 text-center font-black text-white text-lg"
          >
            {qty}
          </motion.span>
        </AnimatePresence>

        <motion.button
          onClick={() => setQty(q => Math.min(99, q + 1))}
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white"
          style={{ background: '#f97316' }}
          whileHover={{ background: '#ea6c0a' }}
          whileTap={{ scale: 0.88 }}
        >
          <Plus size={14} />
        </motion.button>
      </div>
      <p className="text-slate-500 text-xs">Toplam: <span className="text-orange-400 font-bold">₺{(299 * qty).toLocaleString('tr-TR')}</span></p>
    </div>
  );
}

/* ── Cart Item Remove ── */
function CartItemDemo() {
  const [items, setItems] = useState([
    { id: 1, name: 'Ürün A', price: 299 },
    { id: 2, name: 'Ürün B', price: 149 },
    { id: 3, name: 'Ürün C', price: 499 },
  ]);

  const remove = (id: number) => setItems(prev => prev.filter(i => i.id !== id));

  return (
    <div className="w-full flex flex-col gap-2">
      <AnimatePresence>
        {items.map(item => (
          <motion.div
            key={item.id}
            layout
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 80, height: 0, marginBottom: 0 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="flex items-center justify-between px-4 py-3 rounded-xl"
            style={{ background: '#0f0f1e', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: '#f9731620' }}>
                <Package size={14} className="text-orange-400" />
              </div>
              <span className="text-white text-sm font-medium">{item.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-orange-400 text-sm font-bold">₺{item.price}</span>
              <motion.button
                onClick={() => remove(item.id)}
                className="w-7 h-7 rounded-lg flex items-center justify-center"
                style={{ background: '#ef444415' }}
                whileHover={{ background: '#ef444430', scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Trash2 size={13} className="text-red-400" />
              </motion.button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
      {items.length === 0 && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-8 text-slate-600"
        >
          <ShoppingCart size={32} className="mx-auto mb-2 opacity-40" />
          <p className="text-sm">Sepet boş</p>
        </motion.div>
      )}
    </div>
  );
}

export default function ECommerceAnimations() {
  const cards = [
    { label: 'Sepete Ekle', node: <AddToCartDemo /> },
    { label: 'Favori / Beğen', node: <FavoriteDemo /> },
    { label: 'Adet Seçici', node: <QuantityDemo /> },
    { label: 'Sepet Öğesi Sil', node: <CartItemDemo /> },
  ];
  return (
    <section id="ecommerce" className="py-28 px-6 max-w-6xl mx-auto">
      <SectionHeader number="07" title="E-Ticaret Animasyonları" description="Alışveriş deneyimini zenginleştiren mikro etkileşimler" color="#f97316" Icon={ShoppingCart} />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {cards.map(c => <DemoCard key={c.label} label={c.label}>{c.node}</DemoCard>)}
      </div>
    </section>
  );
}
