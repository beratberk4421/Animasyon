import { motion } from 'framer-motion';
import { useState } from 'react';
import { Bell } from 'lucide-react';
import { CategoryHeader } from '../ui/CategoryHeader';
import { ShowcaseCard } from '../ui/ShowcaseCard';
import { CodeBlock } from '../ui/CodeBlock';
import { useTheme } from '../../animations/ThemeContext';
import { Modal } from '../ui/Modal';
import { showToast } from '../ui/Toast';
import {
  checkmarkDraw, errorShake, warningPulse, confettiBurst,
} from '../../animations/variants/special';

const meta = { id: 'feedback', label: 'Feedback', Icon: Bell, number: '07' };

function ToastDemo() {
  return (
    <div className="flex flex-col gap-2 w-full">
      <button onClick={() => showToast('success', 'Operation successful!')}
        className="px-4 py-2.5 rounded-xl text-xs font-bold"
        style={{ background: '#10B98120', color: '#10B981', border: '1px solid #10B98140' }}>
        Success Toast
      </button>
      <button onClick={() => showToast('error', 'Something went wrong')}
        className="px-4 py-2.5 rounded-xl text-xs font-bold"
        style={{ background: '#EF444420', color: '#EF4444', border: '1px solid #EF444440' }}>
        Error Toast
      </button>
      <button onClick={() => showToast('warning', 'Please review your input')}
        className="px-4 py-2.5 rounded-xl text-xs font-bold"
        style={{ background: '#F59E0B20', color: '#F59E0B', border: '1px solid #F59E0B40' }}>
        Warning Toast
      </button>
      <button onClick={() => showToast('info', 'New update available')}
        className="px-4 py-2.5 rounded-xl text-xs font-bold"
        style={{ background: '#3B82F620', color: '#3B82F6', border: '1px solid #3B82F640' }}>
        Info Toast
      </button>
    </div>
  );
}

function CheckmarkDemo() {
  const [key, setKey] = useState(0);
  const { theme } = useTheme();
  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div key={key} className="w-16 h-16 rounded-full flex items-center justify-center"
        style={{ background: '#10B98120', border: `2px solid #10B981` }}>
        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
          <motion.path
            d="M8 16 L14 22 L24 10"
            stroke="#10B981" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
            variants={checkmarkDraw} initial="hidden" animate="visible" />
        </svg>
      </motion.div>
      <button onClick={() => setKey(k => k + 1)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        ↺ Replay
      </button>
    </div>
  );
}

function ErrorShakeDemo() {
  const [key, setKey] = useState(0);
  const { theme } = useTheme();
  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div key={key} variants={errorShake} animate="animate"
        className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black"
        style={{ background: '#EF444420', border: `2px solid #EF4444`, color: '#EF4444' }}>
        ✕
      </motion.div>
      <button onClick={() => setKey(k => k + 1)} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        ↺ Shake
      </button>
    </div>
  );
}

function WarningPulseDemo() {
  const { theme } = useTheme();
  return (
    <div className="flex flex-col items-center gap-3">
      <motion.div variants={warningPulse} initial="animate" animate="animate"
        className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-black"
        style={{ background: '#F59E0B20', border: `2px solid #F59E0B`, color: '#F59E0B' }}>
        !
      </motion.div>
      <span className="text-[10px]" style={{ color: theme.textMuted }}>Continuous pulse</span>
    </div>
  );
}

function ConfettiDemo() {
  const [bursts, setBursts] = useState<{ id: number }[]>([]);
  const { theme } = useTheme();
  const colors = ['#f97316', '#ef4444', '#ec4899', '#fbbf24', '#10b981', '#6366f1'];

  const fire = () => {
    const id = Date.now();
    setBursts(b => [...b, { id }]);
    setTimeout(() => setBursts(b => b.filter(x => x.id !== id)), 1200);
  };

  return (
    <div className="flex flex-col items-center gap-3 relative">
      <div className="relative w-full h-24 flex items-center justify-center">
        {bursts.map(burst => (
          <div key={burst.id} className="absolute inset-0 flex items-center justify-center">
            {Array.from({ length: 24 }).map((_, i) => (
              <motion.div key={i} custom={i} variants={confettiBurst} initial="initial" animate="animate"
                className="absolute w-2 h-2 rounded-sm"
                style={{ background: colors[i % colors.length] }} />
            ))}
          </div>
        ))}
      </div>
      <button onClick={fire} className="text-[10px] font-semibold px-3 py-1.5 rounded-lg"
        style={{ background: `${theme.primary}15`, color: theme.primary, border: `1px solid ${theme.primary}30` }}>
        🎉 Confetti
      </button>
    </div>
  );
}

function ModalDemo() {
  const [open, setOpen] = useState(false);
  const { theme } = useTheme();
  return (
    <div className="flex flex-col items-center gap-3">
      <button onClick={() => setOpen(true)} className="px-4 py-2.5 rounded-xl text-xs font-bold"
        style={{ background: theme.primary, color: theme.bg }}>
        Open Modal
      </button>
      <Modal isOpen={open} onClose={() => setOpen(false)} title="Modal Title">
        <p className="text-sm" style={{ color: theme.textMuted }}>
          This modal opens with backdrop blur and spring physics. Click outside or the X to close.
        </p>
      </Modal>
    </div>
  );
}

export default function FeedbackShowcase() {
  const demos = [
    { label: 'Toast Notifications', node: <ToastDemo /> },
    { label: 'Success Checkmark', node: <CheckmarkDemo /> },
    { label: 'Error Shake', node: <ErrorShakeDemo /> },
    { label: 'Warning Pulse', node: <WarningPulseDemo /> },
    { label: 'Confetti Burst', node: <ConfettiDemo /> },
    { label: 'Modal + Backdrop Blur', node: <ModalDemo /> },
  ];

  return (
    <section id="feedback" className="py-24 px-6 max-w-7xl mx-auto">
      <CategoryHeader number={meta.number} title="Notification & Feedback Animations" description="Toasts, checkmark draws, error shakes, warning pulses, confetti, and modals" Icon={meta.Icon} />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {demos.map(d => <ShowcaseCard key={d.label} label={d.label}>{d.node}</ShowcaseCard>)}
      </div>
      <CodeBlock title="SVG checkmark draw" code={`<motion.path
  d="M8 16 L14 22 L24 10"
  variants={checkmarkDraw}
  initial="hidden"
  animate="visible"
  stroke="#10B981" strokeWidth="3"
  strokeLinecap="round" strokeLinejoin="round"
/>`} />
    </section>
  );
}
