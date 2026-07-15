import { useState, Component, ReactNode, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, BarChart3, ShoppingBag, DollarSign, Image, Users,
  Clock, MessageSquare, HelpCircle, FileText, Sparkles, Settings,
  Sun, Moon, Search, Bell, Menu, X, Zap,
  type LucideIcon,
} from 'lucide-react';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { ToastProvider, useToast } from './context/ToastContext';
import { CartProvider, useCart } from './context/CartContext';
import { OverviewModule } from './components/dashboard/OverviewModule';
import { AnalyticsModule } from './components/dashboard/AnalyticsModule';
import { SettingsPanel } from './components/SettingsPanel';
import { CartDrawer } from './components/CartDrawer';
import { Tooltip } from './components/ui/Tooltip';

interface ModuleDef { id: string; label: string; icon: LucideIcon; group: string; badge?: string; }

const MODULES: ModuleDef[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard, group: 'Dashboard' },
  { id: 'analytics', label: 'Analytics', icon: BarChart3, group: 'Dashboard' },
  { id: 'products', label: 'Products', icon: ShoppingBag, group: 'Commerce' },
  { id: 'pricing', label: 'Pricing', icon: DollarSign, group: 'Commerce' },
  { id: 'gallery', label: 'Gallery', icon: Image, group: 'Content' },
  { id: 'team', label: 'Team', icon: Users, group: 'Content' },
  { id: 'timeline', label: 'Timeline', icon: Clock, group: 'Content' },
  { id: 'testimonials', label: 'Testimonials', icon: MessageSquare, group: 'Content' },
  { id: 'faq', label: 'FAQ', icon: HelpCircle, group: 'Content' },
  { id: 'wizard', label: 'Setup Wizard', icon: FileText, group: 'Tools' },
  { id: 'contact', label: 'Contact', icon: MessageSquare, group: 'Tools' },
  { id: 'newsletter', label: 'Newsletter', icon: Bell, group: 'Tools' },
  { id: 'animations', label: 'Animations', icon: Sparkles, group: 'System', badge: '60fps' },
];

// Lazy load existing sections
const Products = lazy(() => import('./components/sections/Products').then(m => ({ default: m.Products })));
const Pricing = lazy(() => import('./components/sections/Pricing').then(m => ({ default: m.Pricing })));
const Gallery = lazy(() => import('./components/sections/Gallery').then(m => ({ default: m.Gallery })));
const Team = lazy(() => import('./components/sections/Team').then(m => ({ default: m.Team })));
const Timeline = lazy(() => import('./components/sections/Timeline').then(m => ({ default: m.Timeline })));
const Testimonials = lazy(() => import('./components/sections/Testimonials').then(m => ({ default: m.Testimonials })));
const FAQ = lazy(() => import('./components/sections/FAQ').then(m => ({ default: m.FAQ })));
const Wizard = lazy(() => import('./components/sections/Wizard').then(m => ({ default: m.Wizard })));
const Contact = lazy(() => import('./components/sections/Contact').then(m => ({ default: m.Contact })));
const Newsletter = lazy(() => import('./components/sections/Newsletter').then(m => ({ default: m.Newsletter })));
const Features = lazy(() => import('./components/sections/Features').then(m => ({ default: m.Features })));

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen gap-4" style={{ background: 'var(--bg)', color: 'var(--text)' }}>
          <Zap size={48} style={{ color: 'var(--error)' }} />
          <h2 className="text-xl font-bold">Something went wrong</h2>
          <button onClick={() => window.location.reload()} className="px-6 py-3 rounded-xl text-sm font-bold text-white" style={{ background: 'var(--primary)' }}>Reload</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function LoadingFallback() {
  return (
    <div className="flex items-center justify-center py-20">
      <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        className="w-8 h-8 rounded-full border-3 border-t-transparent"
        style={{ borderColor: 'var(--primary)', borderTopColor: 'transparent' }} />
    </div>
  );
}

function Sidebar({ active, onSelect, mobileOpen, setMobileOpen }: {
  active: string; onSelect: (id: string) => void; mobileOpen: boolean; setMobileOpen: (v: boolean) => void;
}) {
  const { theme, toggleTheme } = useTheme();
  const groups = [...new Set(MODULES.map(m => m.group))];

  return (
    <>
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-[60] lg:hidden" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }} />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ x: mobileOpen ? 0 : (typeof window !== 'undefined' && window.innerWidth >= 1024 ? 0 : -280) }}
        className="fixed top-0 left-0 bottom-0 w-64 z-[70] flex flex-col overflow-y-auto shrink-0"
        style={{ background: 'var(--bg-card)', borderRight: '1px solid var(--border)' }}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-4 shrink-0" style={{ borderBottom: '1px solid var(--border)' }}>
          <div className="flex items-center gap-2">
            <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}>
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>
                <Zap size={18} className="text-white" />
              </div>
            </motion.div>
            <div>
              <span className="text-sm font-black" style={{ color: 'var(--text)' }}>Nexus</span>
              <span className="text-[10px] block" style={{ color: 'var(--text-muted)' }}>v1.0 Unified</span>
            </div>
          </div>
          <button onClick={() => setMobileOpen(false)} className="lg:hidden" style={{ color: 'var(--text-muted)' }}>
            <X size={18} />
          </button>
        </div>

        {/* Nav groups */}
        <nav className="flex-1 px-3 py-4 flex flex-col gap-5">
          {groups.map(group => (
            <div key={group}>
              <p className="text-[10px] font-bold uppercase tracking-widest px-3 mb-2" style={{ color: 'var(--text-muted)' }}>{group}</p>
              <div className="flex flex-col gap-1">
                {MODULES.filter(m => m.group === group).map(mod => {
                  const isActive = active === mod.id;
                  return (
                    <button key={mod.id} onClick={() => { onSelect(mod.id); setMobileOpen(false); }}
                      className="relative flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all text-left"
                      style={{
                        background: isActive ? 'var(--primary)15' : 'transparent',
                        color: isActive ? 'var(--primary)' : 'var(--text-muted)',
                      }}>
                      {isActive && <motion.div layoutId="sidebar-active" className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 rounded-full" style={{ background: 'var(--primary)' }} />}
                      <mod.icon size={16} />
                      <span className="flex-1">{mod.label}</span>
                      {mod.badge && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded" style={{ background: 'var(--primary)20', color: 'var(--primary)' }}>{mod.badge}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom controls */}
        <div className="p-3 shrink-0" style={{ borderTop: '1px solid var(--border)' }}>
          <button onClick={toggleTheme} className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold transition-colors hover:bg-white/5"
            style={{ color: 'var(--text-muted)' }}>
            <span className="flex items-center gap-2">
              {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
              {theme === 'dark' ? 'Dark Mode' : 'Light Mode'}
            </span>
            <motion.div className="w-9 h-5 rounded-full" style={{ background: theme === 'dark' ? 'var(--primary)' : 'var(--bg-elevated)' }}>
              <motion.div layout transition={{ type: 'spring', stiffness: 500, damping: 30 }} className="w-3.5 h-3.5 rounded-full mt-[3px]"
                style={{ marginLeft: theme === 'dark' ? 'calc(100% - 18px)' : '3px', background: theme === 'dark' ? '#fff' : 'var(--text-muted)' }} />
            </motion.div>
          </button>
        </div>
      </motion.aside>
    </>
  );
}

function TopBar({ title, onMenuClick, onSearch, onCartClick, onSettingsClick }: {
  title: string; onMenuClick: () => void; onSearch: (q: string) => void; onCartClick: () => void; onSettingsClick: () => void;
}) {
  const { cartCount } = useCart();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);

  const notifications = [
    { id: 1, text: 'New user registered', time: '2m' },
    { id: 2, text: 'Server ca-central-1 went offline', time: '1h' },
    { id: 3, text: 'Monthly report is ready', time: '3h' },
  ];

  return (
    <header className="sticky top-0 z-[50] flex items-center justify-between px-4 py-3 glass" style={{ borderBottom: '1px solid var(--border)' }}>
      <div className="flex items-center gap-3">
        <button onClick={onMenuClick} className="lg:hidden p-2 rounded-xl hover:bg-white/5" style={{ color: 'var(--text)' }}>
          <Menu size={20} />
        </button>
        <h1 className="text-lg font-bold" style={{ color: 'var(--text)' }}>{title}</h1>
      </div>

      <div className="flex items-center gap-2">
        {/* Search */}
        <AnimatePresence mode="wait">
          {searchOpen ? (
            <motion.form key="search" initial={{ width: 0, opacity: 0 }} animate={{ width: 200, opacity: 1 }} exit={{ width: 0, opacity: 0 }}
              onSubmit={e => { e.preventDefault(); onSearch(query); setSearchOpen(false); }}>
              <input autoFocus value={query} onChange={e => setQuery(e.target.value)} placeholder="Search..."
                className="w-full px-3 py-2 rounded-xl text-sm glass outline-none" style={{ color: 'var(--text)' }} />
            </motion.form>
          ) : (
            <motion.button key="btn" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setSearchOpen(true)} className="p-2 rounded-xl hover:bg-white/5" style={{ color: 'var(--text-muted)' }}>
              <Search size={18} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Notifications */}
        <div className="relative">
          <button onClick={() => setNotifOpen(o => !o)} className="relative p-2 rounded-xl hover:bg-white/5" style={{ color: 'var(--text-muted)' }}>
            <Bell size={18} />
            <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background: 'var(--error)' }} />
          </button>
          <AnimatePresence>
            {notifOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setNotifOpen(false)} />
                <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                  className="absolute top-full right-0 mt-2 w-72 glass rounded-2xl p-3 z-20 shadow-xl">
                  <p className="text-xs font-bold uppercase tracking-widest mb-2 px-1" style={{ color: 'var(--text-muted)' }}>Notifications</p>
                  {notifications.map(n => (
                    <div key={n.id} className="flex items-start gap-3 px-2 py-2.5 rounded-xl hover:bg-white/5 cursor-pointer">
                      <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: 'var(--primary)' }} />
                      <div className="flex-1">
                        <p className="text-sm" style={{ color: 'var(--text)' }}>{n.text}</p>
                        <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{n.time} ago</p>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Cart */}
        <Tooltip content="Cart">
          <button onClick={onCartClick} className="relative p-2 rounded-xl hover:bg-white/5" style={{ color: 'var(--text-muted)' }}>
            <ShoppingBag size={18} />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span key={cartCount} initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold text-white"
                  style={{ background: 'var(--primary)' }}>{cartCount}</motion.span>
              )}
            </AnimatePresence>
          </button>
        </Tooltip>

        {/* Settings */}
        <Tooltip content="Settings">
          <button onClick={onSettingsClick} className="p-2 rounded-xl hover:bg-white/5" style={{ color: 'var(--text-muted)' }}>
            <Settings size={18} />
          </button>
        </Tooltip>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
          style={{ background: 'linear-gradient(135deg, var(--primary), var(--secondary))' }}>A</div>
      </div>
    </header>
  );
}

function ModuleRenderer({ moduleId }: { moduleId: string }) {
  switch (moduleId) {
    case 'overview': return <OverviewModule />;
    case 'analytics': return <AnalyticsModule />;
    case 'products': return <Products />;
    case 'pricing': return <Pricing />;
    case 'gallery': return <Gallery />;
    case 'team': return <Team />;
    case 'timeline': return <Timeline />;
    case 'testimonials': return <Testimonials />;
    case 'faq': return <FAQ />;
    case 'wizard': return <Wizard />;
    case 'contact': return <Contact />;
    case 'newsletter': return <Newsletter />;
    case 'animations': return <Features />;
    default: return <OverviewModule />;
  }
}

function DashboardContent() {
  const [activeModule, setActiveModule] = useState('overview');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { show } = useToast();

  const activeMod = MODULES.find(m => m.id === activeModule);
  const title = activeMod?.label || 'Dashboard';

  const handleSelect = (id: string) => {
    setActiveModule(id);
    show('info', `Switched to ${MODULES.find(m => m.id === id)?.label}`);
  };

  const handleSearch = (q: string) => {
    if (q) show('info', `Searching for "${q}"`);
  };

  return (
    <div className="flex min-h-screen" style={{ background: 'var(--bg)' }}>
      <Sidebar active={activeModule} onSelect={handleSelect} mobileOpen={mobileOpen} setMobileOpen={setMobileOpen} />

      <div className="flex-1 lg:ml-64 flex flex-col min-w-0">
        <TopBar title={title} onMenuClick={() => setMobileOpen(true)} onSearch={handleSearch}
          onCartClick={() => setCartOpen(true)} onSettingsClick={() => setSettingsOpen(true)} />

        <main className="flex-1 p-4 md:p-6 overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <Suspense fallback={<LoadingFallback />}>
                <ModuleRenderer moduleId={activeModule} />
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <SettingsPanel isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <CartProvider>
            <DashboardContent />
          </CartProvider>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
