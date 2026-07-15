import { motion } from 'framer-motion';
import { useTilt } from '../../animations/hooks/useTilt';

interface Props {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  maxAngle?: number;
}

export function TiltCard({ children, className = '', style, maxAngle = 12 }: Props) {
  const { ref, rotateX, rotateY, handleMouseMove, handleMouseLeave } = useTilt(maxAngle);

  return (
    <motion.div
      ref={ref as React.Ref<HTMLDivElement>}
      style={{
        rotateX, rotateY,
        transformStyle: 'preserve-3d',
        transformPerspective: 800,
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative ${className}`}
    >
      {children}
    </motion.div>
  );
}
