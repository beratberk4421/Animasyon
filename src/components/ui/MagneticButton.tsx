import { motion } from 'framer-motion';
import { useMagneticEffect } from '../../animations/hooks/useMagneticEffect';

interface Props {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  strength?: number;
  onClick?: () => void;
}

export function MagneticButton({ children, className = '', style, strength = 0.35, onClick }: Props) {
  const { ref, x, y, handleMouseMove, handleMouseLeave } = useMagneticEffect(strength);

  return (
    <motion.button
      ref={ref as React.Ref<HTMLButtonElement>}
      style={{ x, y, ...style }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      whileTap={{ scale: 0.95 }}
      className={`relative font-semibold transition-colors ${className}`}
    >
      {children}
    </motion.button>
  );
}
