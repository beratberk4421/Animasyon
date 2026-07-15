import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { products } from '../data/mockData';

export function CartDrawer({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const { items, removeFromCart, updateQty, cartTotal, clearCart, wishlist } = useCart();

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-[150]" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
          />
          <motion.div
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 400, damping: 40 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm z-[160] glass flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b" style={{ borderColor: 'var(--border)' }}>
              <h3 className="font-bold text-lg flex items-center gap-2" style={{ color: 'var(--text)' }}>
                <ShoppingBag size={20} style={{ color: 'var(--primary)' }} /> Cart
              </h3>
              <button onClick={onClose} style={{ color: 'var(--text-muted)' }}><X size={20} /></button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-3" style={{ color: 'var(--text-muted)' }}>
                  <ShoppingBag size={40} className="opacity-30" />
                  <p>Your cart is empty</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  <AnimatePresence>
                    {items.map(item => (
                      <motion.div key={item.id} layout
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: 80 }}
                        className="flex items-center gap-3 glass rounded-2xl p-3">
                        <img src={item.image} alt={item.name} className="w-14 h-14 rounded-xl object-cover" loading="lazy" />
                        <div className="flex-1">
                          <p className="text-sm font-bold" style={{ color: 'var(--text)' }}>{item.name}</p>
                          <p className="text-xs" style={{ color: 'var(--text-muted)' }}>${item.price}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'var(--bg-elevated)' }}><Minus size={12} style={{ color: 'var(--text)' }} /></button>
                            <span className="text-sm font-bold" style={{ color: 'var(--text)' }}>{item.quantity}</span>
                            <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 rounded-lg flex items-center justify-center" style={{ background: 'var(--bg-elevated)' }}><Plus size={12} style={{ color: 'var(--text)' }} /></button>
                          </div>
                        </div>
                        <button onClick={() => removeFromCart(item.id)} className="p-1" style={{ color: 'var(--error)' }}><Trash2 size={16} /></button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}

              {/* Wishlist */}
              {wishlistProducts.length > 0 && (
                <div className="mt-6 pt-6 border-t" style={{ borderColor: 'var(--border)' }}>
                  <h4 className="text-sm font-bold mb-3 flex items-center gap-2" style={{ color: 'var(--text)' }}>
                    <Heart size={16} style={{ color: 'var(--error)' }} fill="var(--error)" /> Wishlist ({wishlistProducts.length})
                  </h4>
                  <div className="flex flex-col gap-2">
                    {wishlistProducts.map(p => (
                      <div key={p.id} className="flex items-center gap-3 glass rounded-xl p-2">
                        <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" loading="lazy" />
                        <span className="text-xs font-medium flex-1" style={{ color: 'var(--text)' }}>{p.name}</span>
                        <span className="text-xs font-bold" style={{ color: 'var(--primary)' }}>${p.price}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-4 border-t" style={{ borderColor: 'var(--border)' }}>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm" style={{ color: 'var(--text-muted)' }}>Total</span>
                  <span className="text-2xl font-black" style={{ color: 'var(--text)' }}>${cartTotal.toFixed(2)}</span>
                </div>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  className="w-full py-3 rounded-xl text-sm font-bold text-white"
                  style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
                  Checkout
                </motion.button>
                <button onClick={clearCart} className="w-full mt-2 py-2 text-xs font-semibold" style={{ color: 'var(--text-muted)' }}>Clear cart</button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
