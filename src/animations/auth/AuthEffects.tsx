import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, X } from 'lucide-react';
import { useAnimation } from '../../hooks/useAnimation';
import { ShakeBox } from '../boxes/BoxEffects';

/* ── Float Label Input ── */
interface FloatLabelProps {
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  className?: string;
}

export function FloatLabelInput({ label, type = 'text', value, onChange, error, className = '' }: FloatLabelProps) {
  const [focused, setFocused] = useState(false);
  const { shouldAnimate } = useAnimation();
  const floated = focused || value.length > 0;

  return (
    <div className={`relative ${className}`}>
      <ShakeBox trigger={!!error}>
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className="w-full pt-5 pb-2 px-4 rounded-xl bg-white/5 text-slate-100 outline-none transition-all"
          style={{
            border: `1px solid ${error ? 'rgba(239,68,68,0.6)' : focused ? 'rgba(59,130,246,0.6)' : 'rgba(255,255,255,0.1)'}`,
            boxShadow: focused && !error ? '0 0 0 3px rgba(59,130,246,0.15)' : error ? '0 0 0 3px rgba(239,68,68,0.15)' : 'none',
          }}
        />
        <motion.label
          className="absolute left-4 pointer-events-none text-slate-400"
          animate={shouldAnimate ? {
            top: floated ? 8 : 16,
            fontSize: floated ? '11px' : '14px',
            color: error ? '#ef4444' : focused ? '#3b82f6' : '#94a3b8',
          } : {}}
          initial={false}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          style={{ top: 16, fontSize: 14 }}
        >
          {label}
        </motion.label>
      </ShakeBox>
      {error && (
        <motion.p
          className="mt-1 text-xs text-red-400 flex items-center gap-1"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <X size={10} />{error}
        </motion.p>
      )}
    </div>
  );
}

/* ── Password Strength Bar ── */
interface PasswordStrengthProps {
  password: string;
  className?: string;
}

function getStrength(pw: string): { score: number; label: string; color: string } {
  if (pw.length === 0) return { score: 0, label: '', color: '' };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (pw.length >= 12) score++;
  const levels = [
    { score: 1, label: 'Very Weak', color: '#ef4444' },
    { score: 2, label: 'Weak', color: '#f97316' },
    { score: 3, label: 'Fair', color: '#eab308' },
    { score: 4, label: 'Strong', color: '#22c55e' },
    { score: 5, label: 'Very Strong', color: '#10b981' },
  ];
  const level = levels[Math.min(score - 1, 4)] || levels[0];
  return { ...level, score };
}

export function PasswordStrengthBar({ password, className = '' }: PasswordStrengthProps) {
  const strength = getStrength(password);
  const pct = password.length > 0 ? (strength.score / 5) * 100 : 0;

  return (
    <div className={`space-y-1.5 ${className}`}>
      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: strength.color }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
        />
      </div>
      {password.length > 0 && (
        <motion.p
          className="text-xs"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          style={{ color: strength.color }}
        >
          {strength.label}
        </motion.p>
      )}
    </div>
  );
}

/* ── Auth Panel Slide In ── */
interface AuthPanelProps {
  children: React.ReactNode;
  visible: boolean;
  direction?: 'left' | 'right' | 'bottom';
  className?: string;
  style?: React.CSSProperties;
  onClose?: () => void;
}

export function AuthPanel({ children, visible, direction = 'right', onClose, className = '', style }: AuthPanelProps) {
  const { shouldAnimate } = useAnimation();
  const dirMap = {
    right: { x: '100%', y: 0 },
    left: { x: '-100%', y: 0 },
    bottom: { x: 0, y: '100%' },
  };

  return (
    <AnimatePresence>
      {visible && (
        <>
          <motion.div
            className="fixed inset-0 z-40"
            style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className={`fixed z-50 shadow-2xl ${className}`}
            style={style}
            initial={shouldAnimate ? dirMap[direction] : {}}
            animate={{ x: 0, y: 0 }}
            exit={shouldAnimate ? dirMap[direction] : {}}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {children}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

/* ── Flip Auth (Login / Register) ── */
interface FlipAuthProps {
  loginContent: React.ReactNode;
  registerContent: React.ReactNode;
  className?: string;
}

export function FlipAuthPanel({ loginContent, registerContent, className = '' }: FlipAuthProps) {
  const [isRegister, setIsRegister] = useState(false);
  const { shouldAnimate } = useAnimation();

  return (
    <div className={`relative ${className}`} style={{ perspective: 1200 }}>
      <motion.div
        style={{ transformStyle: 'preserve-3d' }}
        animate={shouldAnimate ? { rotateY: isRegister ? 180 : 0 } : {}}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full h-full"
      >
        <div className="absolute inset-0 rounded-2xl" style={{ backfaceVisibility: 'hidden' }}>
          {loginContent}
          <button
            onClick={() => setIsRegister(true)}
            className="mt-4 w-full text-center text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            Don't have an account? Register
          </button>
        </div>
        <div className="absolute inset-0 rounded-2xl" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
          {registerContent}
          <button
            onClick={() => setIsRegister(false)}
            className="mt-4 w-full text-center text-sm text-blue-400 hover:text-blue-300 transition-colors"
          >
            Already have an account? Login
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* ── Staggered Form ── */
interface StaggeredFormProps {
  children: React.ReactNode[];
  visible?: boolean;
  className?: string;
}

export function StaggeredForm({ children, visible = true, className = '' }: StaggeredFormProps) {
  const { shouldAnimate } = useAnimation();
  return (
    <div className={`space-y-4 ${className}`}>
      {React.Children.map(children, (child, i) => (
        <motion.div
          key={i}
          initial={shouldAnimate ? { opacity: 0, y: 20 } : {}}
          animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.35, delay: i * 0.07, ease: 'easeOut' }}
        >
          {child}
        </motion.div>
      ))}
    </div>
  );
}

/* ── Password Input with toggle ── */
interface PasswordInputProps {
  value: string;
  onChange: (v: string) => void;
  label?: string;
  error?: string;
  showStrength?: boolean;
  className?: string;
}

export function PasswordInput({ value, onChange, label = 'Password', error, showStrength = false, className = '' }: PasswordInputProps) {
  const [show, setShow] = useState(false);
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="relative">
        <FloatLabelInput label={label} type={show ? 'text' : 'password'} value={value} onChange={onChange} error={error} />
        <button
          type="button"
          className="absolute right-3 top-4 text-slate-400 hover:text-slate-200 transition-colors z-10"
          onClick={() => setShow(s => !s)}
        >
          {show ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
      {showStrength && <PasswordStrengthBar password={value} />}
    </div>
  );
}
