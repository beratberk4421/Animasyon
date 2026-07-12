import React, { useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useAnimation } from '../../hooks/useAnimation';

interface BaseProps {
  className?: string;
  disabled?: boolean;
}

/* ── Parallax Image ── */
interface ParallaxProps extends BaseProps {
  src: string;
  alt?: string;
  speed?: number;
  height?: number;
}

export function ParallaxImage({ src, alt = '', speed = 0.3, height = 300, className = '', disabled = false }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offsetY, setOffsetY] = useState(0);
  const { shouldAnimate } = useAnimation();

  const handleScroll = useCallback(() => {
    if (!ref.current || disabled || !shouldAnimate) return;
    const rect = ref.current.getBoundingClientRect();
    const center = rect.top + rect.height / 2 - window.innerHeight / 2;
    setOffsetY(center * speed);
  }, [speed, disabled, shouldAnimate]);

  React.useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  return (
    <div ref={ref} className={`overflow-hidden relative ${className}`} style={{ height }}>
      <img
        src={src} alt={alt}
        className="absolute inset-0 w-full object-cover"
        style={{
          height: `${100 + Math.abs(speed) * 100}%`,
          top: `-${Math.abs(speed) * 50}%`,
          transform: disabled || !shouldAnimate ? 'none' : `translateY(${offsetY}px)`,
          willChange: 'transform',
        }}
      />
    </div>
  );
}

/* ── Curtain Reveal Image ── */
interface CurtainProps extends BaseProps {
  src: string;
  alt?: string;
  trigger?: boolean;
  direction?: 'left' | 'right' | 'top' | 'bottom';
  duration?: number;
}

export function CurtainRevealImage({ src, alt = '', trigger = true, direction = 'left', duration = 800, className = '', disabled = false }: CurtainProps) {
  const { shouldAnimate, transition } = useAnimation();
  const clipMap = {
    left: { hidden: 'inset(0 100% 0 0)', visible: 'inset(0 0% 0 0)' },
    right: { hidden: 'inset(0 0 0 100%)', visible: 'inset(0 0 0 0%)' },
    top: { hidden: 'inset(100% 0 0 0)', visible: 'inset(0% 0 0 0)' },
    bottom: { hidden: 'inset(0 0 100% 0)', visible: 'inset(0 0 0% 0)' },
  };

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: clipMap[direction].hidden }}
      animate={trigger ? { clipPath: clipMap[direction].visible } : {}}
      transition={shouldAnimate && !disabled ? { ...transition(duration), ease: [0.22, 1, 0.36, 1] } : { duration: 0 }}
    >
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    </motion.div>
  );
}

/* ── 3D Tilt Image ── */
interface TiltProps extends BaseProps {
  src: string;
  alt?: string;
  intensity?: number;
}

export function TiltImage({ src, alt = '', intensity = 15, className = '', disabled = false }: TiltProps) {
  const { shouldAnimate } = useAnimation();
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [intensity, -intensity]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-intensity, intensity]), { stiffness: 300, damping: 30 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current || disabled || !shouldAnimate) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      ref={ref}
      className={`relative ${className}`}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{ perspective: 800, rotateX: disabled || !shouldAnimate ? 0 : rotateX, rotateY: disabled || !shouldAnimate ? 0 : rotateY, transformStyle: 'preserve-3d' }}
    >
      <img src={src} alt={alt} className="w-full h-full object-cover rounded-xl" />
      {shouldAnimate && !disabled && (
        <div className="absolute inset-0 rounded-xl pointer-events-none"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 60%)', mixBlendMode: 'overlay' }} />
      )}
    </motion.div>
  );
}

/* ── Blur to Sharp Entrance ── */
interface BlurProps extends BaseProps {
  src: string;
  alt?: string;
  trigger?: boolean;
  duration?: number;
}

export function BlurSharpImage({ src, alt = '', trigger = true, duration = 800, className = '', disabled = false }: BlurProps) {
  const { shouldAnimate, transition } = useAnimation();
  return (
    <motion.img
      src={src} alt={alt}
      className={`w-full h-full object-cover ${className}`}
      initial={{ filter: 'blur(20px)', opacity: 0, scale: 1.05 }}
      animate={trigger ? { filter: 'blur(0px)', opacity: 1, scale: 1 } : {}}
      transition={shouldAnimate && !disabled ? transition(duration) : { duration: 0 }}
    />
  );
}

/* ── Color Overlay Hover ── */
interface OverlayProps extends BaseProps {
  src: string;
  alt?: string;
  overlayColor?: string;
  overlayContent?: React.ReactNode;
}

export function ColorOverlayImage({ src, alt = '', overlayColor = 'rgba(59,130,246,0.7)', overlayContent, className = '', disabled = false }: OverlayProps) {
  const [hovered, setHovered] = useState(false);
  const { shouldAnimate } = useAnimation();

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <img src={src} alt={alt} className="w-full h-full object-cover" />
      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        style={{ background: overlayColor }}
        animate={{ opacity: hovered && shouldAnimate && !disabled ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        {overlayContent}
      </motion.div>
    </div>
  );
}

/* ── Zoom Pulse ── */
export function ZoomPulseImage({ src, alt = '', className = '' }: { src: string; alt?: string; className?: string }) {
  const { shouldAnimate } = useAnimation();
  return (
    <div className={`overflow-hidden ${className}`}>
      <img
        src={src} alt={alt}
        className="w-full h-full object-cover"
        style={{ animation: shouldAnimate ? 'zoom-pulse 3s ease-in-out infinite' : 'none', willChange: 'transform' }}
      />
    </div>
  );
}

/* ── Floating Image ── */
export function FloatingImage({ src, alt = '', className = '' }: { src: string; alt?: string; className?: string }) {
  const { shouldAnimate } = useAnimation();
  return (
    <img
      src={src} alt={alt}
      className={`${className}`}
      style={{ animation: shouldAnimate ? 'float 4s ease-in-out infinite' : 'none', willChange: 'transform' }}
    />
  );
}

/* ── Fade Scale Entrance ── */
interface FadeScaleProps extends BaseProps {
  src: string;
  alt?: string;
  trigger?: boolean;
  duration?: number;
  delay?: number;
}

export function FadeScaleImage({ src, alt = '', trigger = true, duration = 600, delay = 0, className = '', disabled = false }: FadeScaleProps) {
  const { shouldAnimate, transition } = useAnimation();
  return (
    <motion.img
      src={src} alt={alt}
      className={`w-full h-full object-cover ${className}`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={trigger ? { opacity: 1, scale: 1 } : {}}
      transition={shouldAnimate && !disabled ? { ...transition(duration, delay), ease: 'easeOut' } : { duration: 0 }}
    />
  );
}

/* ── Skeleton Image Loader ── */
interface SkeletonImageProps extends BaseProps {
  src: string;
  alt?: string;
}

export function SkeletonImage({ src, alt = '', className = '' }: SkeletonImageProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={`relative ${className}`}>
      {!loaded && <div className="absolute inset-0 skeleton rounded-xl" />}
      <img
        src={src} alt={alt}
        className="w-full h-full object-cover rounded-xl"
        style={{ opacity: loaded ? 1 : 0, transition: 'opacity 0.4s ease' }}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}

/* ── Distortion Wave Hover ── */
export function DistortionImage({ src, alt = '', className = '', disabled: _disabled = false }: { src: string; alt?: string } & BaseProps) {
  const [hovered, setHovered] = useState(false);
  const { shouldAnimate } = useAnimation();

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.img
        src={src} alt={alt}
        className="w-full h-full object-cover"
        animate={hovered && shouldAnimate ? { scale: 1.08, filter: 'brightness(1.1) saturate(1.3)' } : { scale: 1, filter: 'brightness(1) saturate(1)' }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
      />
    </motion.div>
  );
}
