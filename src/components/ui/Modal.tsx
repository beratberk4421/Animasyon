import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { modalBackdrop, modalPanel } from '../../animations/variants/special';
import { useTheme } from '../../animations/ThemeContext';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
}

export function Modal({ isOpen, onClose, children, title }: Props) {
  const { theme } = useTheme();
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          variants={modalBackdrop}
          initial="hidden"
          animate="visible"
          exit="exit"
          style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }}
          onClick={onClose}
        >
          <motion.div
            variants={modalPanel}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={e => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl p-6 relative"
            style={{ background: theme.bgCard, border: `1px solid ${theme.border}` }}
          >
            {title && (
              <h3 className="text-lg font-bold mb-4" style={{ color: theme.text }}>{title}</h3>
            )}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 opacity-50 hover:opacity-100 transition-opacity"
              style={{ color: theme.textMuted }}
            >
              <X size={18} />
            </button>
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
