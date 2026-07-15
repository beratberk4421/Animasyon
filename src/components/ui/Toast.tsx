import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useCallback } from 'react';
import { CheckCircle, XCircle, AlertCircle, Info, X } from 'lucide-react';
import { toastSlideIn } from '../../animations/variants/special';
import { useTheme } from '../../animations/ThemeContext';

export type ToastType = 'success' | 'error' | 'warning' | 'info';
interface ToastItem { id: number; type: ToastType; message: string; }

const icons = {
  success: CheckCircle, error: XCircle, warning: AlertCircle, info: Info,
};

const colors: Record<ToastType, string> = {
  success: '#10B981', error: '#EF4444', warning: '#F59E0B', info: '#3B82F6',
};

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const { theme } = useTheme();

  const addToast = useCallback((type: ToastType, message: string) => {
    const id = Date.now() + Math.random();
    setToasts(t => [...t, { id, type, message }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 4000);
  }, []);

  useEffect(() => {
    (window as unknown as { __showToast?: (t: ToastType, m: string) => void }).__showToast = addToast;
    return () => { delete (window as unknown as { __showToast?: unknown }).__showToast; };
  }, [addToast]);

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
      <AnimatePresence>
        {toasts.map(toast => {
          const Icon = icons[toast.type];
          return (
            <motion.div
              key={toast.id}
              variants={toastSlideIn}
              initial="hidden"
              animate="visible"
              exit="exit"
              layout
              className="flex items-center gap-3 px-4 py-3 rounded-2xl shadow-lg max-w-sm"
              style={{ background: theme.bgCard, border: `1px solid ${colors[toast.type]}40` }}
            >
              <Icon size={18} style={{ color: colors[toast.type] }} className="shrink-0" />
              <span className="text-sm font-medium" style={{ color: theme.text }}>{toast.message}</span>
              <button
                onClick={() => setToasts(t => t.filter(x => x.id !== toast.id))}
                className="ml-auto shrink-0 opacity-50 hover:opacity-100 transition-opacity"
                style={{ color: theme.textMuted }}
              >
                <X size={14} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

export function showToast(type: ToastType, message: string) {
  const fn = (window as unknown as { __showToast?: (t: ToastType, m: string) => void }).__showToast;
  fn?.(type, message);
}
