import { useState, Component, ReactNode } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { Navbar } from './components/Navbar';
import { ScrollUtils } from './components/ScrollUtils';
import { CartDrawer } from './components/CartDrawer';
import { SettingsPanel } from './components/SettingsPanel';
import { Hero } from './components/sections/Hero';
import { Features } from './components/sections/Features';
import { Stats } from './components/sections/Stats';
import { Pricing } from './components/sections/Pricing';
import { Testimonials } from './components/sections/Testimonials';
import { FAQ } from './components/sections/FAQ';
import { Team } from './components/sections/Team';
import { Timeline } from './components/sections/Timeline';
import { Gallery } from './components/sections/Gallery';
import { Products } from './components/sections/Products';
import { Contact } from './components/sections/Contact';
import { Newsletter } from './components/sections/Newsletter';
import { Wizard } from './components/sections/Wizard';
import { Footer } from './components/sections/Footer';
import { Settings } from 'lucide-react';

class ErrorBoundary extends Component<{ children: ReactNode }, { hasError: boolean }> {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-screen gap-4" style={{ background: 'var(--bg)', color: 'var(--text)' }}>
          <AlertTriangle size={48} style={{ color: 'var(--error)' }} />
          <h2 className="text-xl font-bold">Something went wrong</h2>
          <button onClick={() => window.location.reload()} className="px-6 py-3 rounded-xl text-sm font-bold text-white" style={{ background: 'var(--primary)' }}>Reload</button>
        </div>
      );
    }
    return this.props.children;
  }
}

function AppContent() {
  const [cartOpen, setCartOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  return (
    <>
      <Navbar onCartClick={() => setCartOpen(true)} onSearch={() => {}} />
      <ScrollUtils />

      {/* Floating settings button */}
      <motion.button
        onClick={() => setSettingsOpen(true)}
        className="fixed bottom-6 left-6 w-11 h-11 rounded-full flex items-center justify-center z-[90] glass shadow-lg"
        whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }}
        aria-label="Settings"
      >
        <Settings size={20} style={{ color: 'var(--text)' }} />
      </motion.button>

      <main>
        <Hero />
        <Features />
        <Stats />
        <Pricing />
        <Testimonials />
        <Products />
        <Gallery />
        <Team />
        <Timeline />
        <FAQ />
        <Wizard />
        <Contact />
        <Newsletter />
      </main>

      <Footer />

      <CartDrawer isOpen={cartOpen} onClose={() => setCartOpen(false)} />
      <SettingsPanel isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <ToastProvider>
          <CartProvider>
            <AppContent />
          </CartProvider>
        </ToastProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
