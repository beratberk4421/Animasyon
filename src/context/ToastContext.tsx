import { createContext, useContext, useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';

type ToastType = 'success' | 'error' | 'warning' | 'info';
interface Toast { id: number; type: ToastType; message: string; }

interface ToastContextValue { show: (type: ToastType, message: string) => void; }

const ToastContext = createContext<ToastContextValue | null>(null);

const icons = { success: CheckCircle, error: XCircle, warning: AlertCircle, info: Info };
const colors: Record<ToastType, string> = {
  success: 'var(--success)', error: 'var(--error)', warning: 'var(--warning)', info: 'var(--primary)',
};

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const show = useCallback((type: ToastType, message: string) => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, type, message }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 4000);
  }, []);

  const dismiss = (id: number) => setToasts(t => t.filter(x => x.id !== id));

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-3">
        <AnimatePresence>
          {toasts.map(toast => {
            const Icon = icons[toast.type];
            return (
              <motion.div
                key={toast.id}
                initial={{ opacity: 0, x: 80, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 80, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                layout
                className="glass flex items-center gap-3 px-4 py-3 rounded-2xl shadow-lg max-w-sm"
                style={{ border: `1px solid ${colors[toast.type]}40` }}
              >
                <Icon size={18} style={{ color: colors[toast.type] }} className="shrink-0" />
                <span className="text-sm font-medium" style={{ color: 'var(--text)' }}>{toast.message}</span>
                <button onClick={() => dismiss(toast.id)} className="ml-auto shrink-0 opacity-50 hover:opacity-100 transition-opacity" style={{ color: 'var(--text-muted)' }}>
                  <X size={14} />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}
