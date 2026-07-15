import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Search, ShoppingCart, ChevronDown, Sun, Moon, Zap } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { useCart } from '../context/CartContext';
import { navItems } from '../data/mockData';
import { Tooltip } from './ui/Tooltip';

interface NavbarProps {
  onCartClick: () => void;
  onSearch: (query: string) => void;
}

export function Navbar({ onCartClick, onSearch }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const { cartCount } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
    setSearchOpen(false);
  };

  return (
    <motion.nav
      className="fixed top-0 left-0 right-0 z-[100] transition-all duration-300"
      style={{
        background: scrolled ? 'color-mix(in srgb, var(--bg) 80%, transparent)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 shrink-0">
            <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.5 }}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
                <Zap size={18} className="text-white" />
              </div>
            </motion.div>
            <span className="text-lg font-black hidden sm:block" style={{ color: 'var(--text)' }}>Nexus</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map(item => (
              <div key={item.label} className="relative" onMouseEnter={() => item.children ? setOpenDropdown(item.label) : null} onMouseLeave={() => setOpenDropdown(null)}>
                <a
                  href={item.href}
                  className="px-3 py-2 text-sm font-medium rounded-lg transition-colors flex items-center gap-1"
                  style={{ color: 'var(--text-muted)' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--text)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                >
                  {item.label}
                  {item.children && <ChevronDown size={14} className={`transition-transform ${openDropdown === item.label ? 'rotate-180' : ''}`} />}
                </a>
                <AnimatePresence>
                  {item.children && openDropdown === item.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-1 w-56 glass rounded-2xl p-2 shadow-xl"
                    >
                      {item.children.map(child => (
                        <a key={child.label} href={child.href} className="flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-colors hover:bg-white/5"
                          style={{ color: 'var(--text-muted)' }}>
                          {child.icon && <child.icon size={15} />}
                          {child.label}
                        </a>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <AnimatePresence mode="wait">
              {searchOpen ? (
                <motion.form
                  key="search"
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 200, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  onSubmit={handleSearch}
                  className="hidden sm:block"
                >
                  <input
                    ref={searchRef}
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder="Search..."
                    className="w-full px-3 py-2 rounded-xl text-sm outline-none glass"
                    style={{ color: 'var(--text)' }}
                  />
                </motion.form>
              ) : (
                <motion.button
                  key="search-btn"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  onClick={() => setSearchOpen(true)}
                  className="p-2 rounded-xl transition-colors hover:bg-white/5"
                  style={{ color: 'var(--text-muted)' }}
                >
                  <Search size={18} />
                </motion.button>
              )}
            </AnimatePresence>

            {/* Theme toggle */}
            <Tooltip content={theme === 'dark' ? 'Light mode' : 'Dark mode'}>
              <motion.button
                onClick={toggleTheme}
                whileTap={{ scale: 0.9 }}
                whileHover={{ scale: 1.1 }}
                className="p-2 rounded-xl transition-colors hover:bg-white/5"
                style={{ color: 'var(--text-muted)' }}
              >
                <AnimatePresence mode="wait">
                  {theme === 'dark' ? (
                    <motion.div key="sun" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                      <Sun size={18} />
                    </motion.div>
                  ) : (
                    <motion.div key="moon" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                      <Moon size={18} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.button>
            </Tooltip>

            {/* Cart */}
            <button onClick={onCartClick} className="relative p-2 rounded-xl transition-colors hover:bg-white/5" style={{ color: 'var(--text-muted)' }}>
              <ShoppingCart size={18} />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                    style={{ background: 'var(--primary)' }}
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* CTA */}
            <a href="#pricing" className="hidden sm:block px-4 py-2 rounded-xl text-sm font-bold text-white transition-all"
              style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
              Get Started
            </a>

            {/* Mobile menu */}
            <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 rounded-xl transition-colors hover:bg-white/5" style={{ color: 'var(--text-muted)' }}>
              <Menu size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 z-[110] lg:hidden"
              style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 400, damping: 40 }}
              className="fixed top-0 right-0 bottom-0 w-72 z-[120] glass p-6 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-8">
                <span className="font-black text-lg" style={{ color: 'var(--text)' }}>Menu</span>
                <button onClick={() => setMobileOpen(false)} style={{ color: 'var(--text-muted)' }}>
                  <X size={20} />
                </button>
              </div>
              <div className="flex flex-col gap-1">
                {navItems.map(item => (
                  <div key={item.label}>
                    <a href={item.href} onClick={() => setMobileOpen(false)}
                      className="block px-4 py-3 rounded-xl text-sm font-medium transition-colors hover:bg-white/5"
                      style={{ color: 'var(--text-muted)' }}>
                      {item.label}
                    </a>
                    {item.children && (
                      <div className="ml-4 border-l pl-4 my-1" style={{ borderColor: 'var(--border)' }}>
                        {item.children.map(child => (
                          <a key={child.label} href={child.href} onClick={() => setMobileOpen(false)}
                            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-colors hover:bg-white/5"
                            style={{ color: 'var(--text-muted)' }}>
                            {child.icon && <child.icon size={14} />}
                            {child.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <a href="#pricing" onClick={() => setMobileOpen(false)}
                className="block mt-6 px-4 py-3 rounded-xl text-sm font-bold text-white text-center"
                style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
                Get Started
              </a>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
