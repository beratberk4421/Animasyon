import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X, AlertTriangle, Info, Undo2 } from 'lucide-react';
import { useAnimation } from '../../hooks/useAnimation';

/* ── SVG Checkmark Draw ── */
interface CheckmarkProps {
  size?: number;
  color?: string;
  strokeWidth?: number;
  trigger?: boolean;
  className?: string;
}

export function CheckmarkDraw({ size = 60, color = '#22c55e', strokeWidth = 3, trigger = true, className = '' }: CheckmarkProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <motion.div
        className="absolute inset-0 rounded-full"
        style={{ background: `${color}22`, border: `2px solid ${color}` }}
        initial={{ scale: 0 }}
        animate={trigger ? { scale: 1 } : { scale: 0 }}
        transition={shouldAnimate ? { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] } : { duration: 0 }}
      />
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <motion.path
          d={`M${size * 0.25} ${size * 0.5} L${size * 0.45} ${size * 0.7} L${size * 0.75} ${size * 0.3}`}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={trigger ? { pathLength: 1 } : { pathLength: 0 }}
          transition={shouldAnimate ? { duration: 0.5, delay: 0.2, ease: 'easeOut' } : { duration: 0 }}
        />
      </svg>
    </div>
  );
}

/* ── Success Burst ── */
interface BurstProps {
  trigger?: boolean;
  color?: string;
  size?: number;
  className?: string;
}

export function SuccessBurst({ trigger = false, color = '#22c55e', size = 80, className = '' }: BurstProps) {
  return (
    <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
      <AnimatePresence>
        {trigger && (
          <>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
              <motion.div
                key={deg}
                className="absolute rounded-full"
                style={{ width: 8, height: 8, background: color, originX: '50%', originY: '50%' }}
                initial={{ scale: 0, opacity: 1, x: 0, y: 0 }}
                animate={{
                  scale: [0, 1, 0],
                  opacity: [1, 1, 0],
                  x: Math.cos((deg * Math.PI) / 180) * 35,
                  y: Math.sin((deg * Math.PI) / 180) * 35,
                }}
                exit={{}}
                transition={{ duration: 0.6, delay: i * 0.03, ease: 'easeOut' }}
              />
            ))}
            <motion.div
              className="absolute inset-0 rounded-full"
              style={{ border: `3px solid ${color}` }}
              initial={{ scale: 0, opacity: 1 }}
              animate={{ scale: 2, opacity: 0 }}
              exit={{}}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            />
          </>
        )}
      </AnimatePresence>
      <CheckmarkDraw size={size * 0.65} color={color} trigger={trigger} />
    </div>
  );
}

/* ── Error Shake ── */
interface ErrorShakeProps {
  children: React.ReactNode;
  trigger?: boolean;
  className?: string;
}

export function ErrorShake({ children, trigger = false, className = '' }: ErrorShakeProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <motion.div
      className={className}
      animate={trigger && shouldAnimate ? {
        x: [0, -8, 8, -8, 8, -5, 5, -2, 2, 0],
        borderColor: ['rgba(239,68,68,0)', 'rgba(239,68,68,0.6)', 'rgba(239,68,68,0)'],
      } : {}}
      transition={{ duration: 0.55 }}
    >
      {children}
    </motion.div>
  );
}

/* ── Toast Notification ── */
type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

const TOAST_ICONS: Record<ToastType, React.ReactNode> = {
  success: <Check size={16} />,
  error: <X size={16} />,
  warning: <AlertTriangle size={16} />,
  info: <Info size={16} />,
};

const TOAST_COLORS: Record<ToastType, { bg: string; border: string; icon: string }> = {
  success: { bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.3)', icon: '#22c55e' },
  error: { bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.3)', icon: '#ef4444' },
  warning: { bg: 'rgba(245,158,11,0.1)', border: 'rgba(245,158,11,0.3)', icon: '#f59e0b' },
  info: { bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.3)', icon: '#3b82f6' },
};

interface SingleToastProps extends ToastItem {
  onDismiss: (id: string) => void;
}

function SingleToast({ id, type, message, duration = 3000, onDismiss }: SingleToastProps) {
  const [progress, setProgress] = useState(100);
  const colors = TOAST_COLORS[type];

  useEffect(() => {
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      setProgress(Math.max(0, 100 - (elapsed / duration) * 100));
      if (elapsed < duration) requestAnimationFrame(animate);
      else onDismiss(id);
    };
    const raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [id, duration, onDismiss]);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 80, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 80, scale: 0.9 }}
      transition={{ duration: 0.3, ease: [0.34, 1.56, 0.64, 1] }}
      className="relative overflow-hidden rounded-xl shadow-2xl min-w-72 max-w-sm"
      style={{ background: colors.bg, border: `1px solid ${colors.border}`, backdropFilter: 'blur(12px)' }}
    >
      <div className="flex items-center gap-3 px-4 py-3">
        <span style={{ color: colors.icon }} className="shrink-0">{TOAST_ICONS[type]}</span>
        <p className="text-sm text-slate-200 flex-1">{message}</p>
        <button
          onClick={() => onDismiss(id)}
          className="text-slate-400 hover:text-white transition-colors shrink-0"
        >
          <X size={14} />
        </button>
      </div>
      <div
        className="absolute bottom-0 left-0 h-0.5"
        style={{ width: `${progress}%`, background: colors.icon, transition: 'width 0.1s linear' }}
      />
    </motion.div>
  );
}

interface ToastContainerProps {
  toasts: ToastItem[];
  onDismiss: (id: string) => void;
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left';
}

export function ToastContainer({ toasts, onDismiss, position = 'top-right' }: ToastContainerProps) {
  const posClass = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
  }[position];

  return (
    <div className={`fixed z-50 flex flex-col gap-2 ${posClass}`}>
      <AnimatePresence mode="popLayout">
        {toasts.map(t => (
          <SingleToast key={t.id} {...t} onDismiss={onDismiss} />
        ))}
      </AnimatePresence>
    </div>
  );
}

/* ── Bounce In Icon ── */
interface BounceIconProps {
  icon: React.ReactNode;
  trigger?: boolean;
  className?: string;
}

export function BounceInIcon({ icon, trigger = true, className = '' }: BounceIconProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <motion.div
      className={className}
      initial={{ scale: 0 }}
      animate={trigger ? { scale: 1 } : { scale: 0 }}
      transition={shouldAnimate ? { type: 'spring', stiffness: 400, damping: 15, delay: 0.1 } : { duration: 0 }}
    >
      {icon}
    </motion.div>
  );
}

/* ── Undo Snackbar ── */
interface UndoSnackbarProps {
  message: string;
  visible: boolean;
  onUndo: () => void;
  onDismiss: () => void;
  duration?: number;
}

export function UndoSnackbar({ message, visible, onUndo, onDismiss, duration = 5000 }: UndoSnackbarProps) {
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    if (!visible) return;
    setProgress(100);
    const start = performance.now();
    const animate = (now: number) => {
      const elapsed = now - start;
      setProgress(Math.max(0, 100 - (elapsed / duration) * 100));
      if (elapsed < duration) requestAnimationFrame(animate);
      else onDismiss();
    };
    const raf = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(raf);
  }, [visible, duration, onDismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-6 left-1/2 z-50 overflow-hidden rounded-xl shadow-2xl"
          style={{ background: '#1e1e36', border: '1px solid rgba(255,255,255,0.1)' }}
          initial={{ opacity: 0, y: 20, x: '-50%' }}
          animate={{ opacity: 1, y: 0, x: '-50%' }}
          exit={{ opacity: 0, y: 20, x: '-50%' }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          <div className="flex items-center gap-4 px-5 py-3">
            <span className="text-sm text-slate-300">{message}</span>
            <button onClick={onUndo} className="flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors">
              <Undo2 size={14} />Undo
            </button>
          </div>
          <div
            className="h-0.5 bg-blue-500"
            style={{ width: `${progress}%`, transition: 'width 0.1s linear' }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ── Status Badge ── */
type StatusType = 'success' | 'error' | 'warning' | 'info' | 'loading';

interface StatusBadgeProps {
  status: StatusType;
  label: string;
  className?: string;
}

export function StatusBadge({ status, label, className = '' }: StatusBadgeProps) {
  const colors: Record<StatusType, string> = {
    success: 'bg-green-500/15 text-green-400 border-green-500/30',
    error: 'bg-red-500/15 text-red-400 border-red-500/30',
    warning: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
    info: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
    loading: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
  };
  const pulseColors: Record<StatusType, string> = {
    success: 'bg-green-400',
    error: 'bg-red-400',
    warning: 'bg-amber-400',
    info: 'bg-blue-400',
    loading: 'bg-slate-400',
  };

  return (
    <motion.div
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${colors[status]} ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 20 }}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${pulseColors[status]}`}
        style={status === 'loading' ? { animation: 'pulse-ring 1.2s ease-out infinite' } : {}}
      />
      {label}
    </motion.div>
  );
}
