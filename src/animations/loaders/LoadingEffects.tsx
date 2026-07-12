import { motion } from 'framer-motion';

interface BaseProps {
  className?: string;
  disabled?: boolean;
  color?: string;
}

/* ── Spinner Variants ── */
type SpinnerVariant = 'ring' | 'dots' | 'bars' | 'pulse' | 'morph';

interface SpinnerProps extends BaseProps {
  variant?: SpinnerVariant;
  size?: number;
}

export function Spinner({ variant = 'ring', size = 40, color = '#3b82f6', className = '', disabled = false }: SpinnerProps) {
  if (disabled) return null;

  if (variant === 'ring') {
    return (
      <div className={`inline-flex ${className}`}>
        <div
          className="rounded-full border-t-transparent"
          style={{
            width: size, height: size,
            border: `${size / 8}px solid rgba(255,255,255,0.15)`,
            borderTopColor: color,
            animation: 'spin 0.8s linear infinite',
          }}
        />
      </div>
    );
  }

  if (variant === 'dots') {
    return (
      <div className={`inline-flex items-center gap-1 ${className}`}>
        {[0, 1, 2].map(i => (
          <div
            key={i}
            className="rounded-full"
            style={{
              width: size / 4, height: size / 4,
              background: color,
              animation: `dots-bounce 1.4s ease-in-out ${i * 0.16}s infinite`,
            }}
          />
        ))}
      </div>
    );
  }

  if (variant === 'bars') {
    return (
      <div className={`inline-flex items-end gap-1 ${className}`} style={{ height: size }}>
        {[0, 1, 2, 3, 4].map(i => (
          <div
            key={i}
            style={{
              width: size / 7, height: size,
              background: color,
              animation: `bars-stretch 1.2s ease-in-out ${i * 0.12}s infinite`,
              transformOrigin: 'bottom',
            }}
          />
        ))}
      </div>
    );
  }

  if (variant === 'pulse') {
    return (
      <div className={`relative inline-flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
        <div
          className="absolute rounded-full"
          style={{
            width: size, height: size,
            background: color,
            opacity: 0.3,
            animation: 'pulse-ring 1.2s ease-out infinite',
          }}
        />
        <div className="rounded-full" style={{ width: size * 0.4, height: size * 0.4, background: color }} />
      </div>
    );
  }

  if (variant === 'morph') {
    return (
      <div
        className={`inline-block ${className}`}
        style={{
          width: size, height: size,
          background: color,
          animation: 'morph-shape 2s ease-in-out infinite',
        }}
      />
    );
  }

  return null;
}

/* ── Skeleton Loader ── */
interface SkeletonProps {
  lines?: number;
  className?: string;
  showAvatar?: boolean;
}

export function SkeletonLoader({ lines = 3, className = '', showAvatar = false }: SkeletonProps) {
  return (
    <div className={`space-y-3 ${className}`}>
      {showAvatar && (
        <div className="flex items-center gap-3">
          <div className="skeleton rounded-full shrink-0" style={{ width: 48, height: 48 }} />
          <div className="flex-1 space-y-2">
            <div className="skeleton rounded-lg h-4 w-1/2" />
            <div className="skeleton rounded-lg h-3 w-1/3" />
          </div>
        </div>
      )}
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className="skeleton rounded-lg h-4"
          style={{ width: i === lines - 1 ? '65%' : '100%' }}
        />
      ))}
    </div>
  );
}

/* ── Linear Progress ── */
interface ProgressProps extends BaseProps {
  value?: number;
  animated?: boolean;
  height?: number;
  showLabel?: boolean;
}

export function LinearProgress({ value = 0, animated = true, height = 6, color = '#3b82f6', className = '', showLabel = false }: ProgressProps) {
  return (
    <div className={`space-y-1 ${className}`}>
      {showLabel && (
        <div className="flex justify-between text-sm text-slate-400">
          <span>Progress</span><span>{Math.round(value)}%</span>
        </div>
      )}
      <div className="rounded-full overflow-hidden bg-white/10" style={{ height }}>
        <motion.div
          className="h-full rounded-full"
          style={{ background: color }}
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={animated ? { duration: 0.6, ease: 'easeOut' } : { duration: 0 }}
        />
      </div>
    </div>
  );
}

/* ── Circular Progress ── */
interface CircularProgressProps extends BaseProps {
  value?: number;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
}

export function CircularProgress({ value = 0, size = 80, strokeWidth = 6, color = '#3b82f6', showLabel = true, className = '' }: CircularProgressProps) {
  const r = (size - strokeWidth) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - value / 100);

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth={strokeWidth} />
        <motion.circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        />
      </svg>
      {showLabel && (
        <span className="absolute text-sm font-semibold tabular-nums">
          {Math.round(value)}%
        </span>
      )}
    </div>
  );
}

/* ── Full Screen Overlay Loader ── */
interface OverlayLoaderProps {
  visible: boolean;
  progress?: number;
  message?: string;
}

export function OverlayLoader({ visible, progress, message = 'Loading...' }: OverlayLoaderProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.3 }}
      style={{ background: 'rgba(8,8,15,0.95)', backdropFilter: 'blur(8px)', pointerEvents: visible ? 'all' : 'none' }}
    >
      <Spinner variant="morph" size={60} />
      <div className="text-center space-y-2">
        <p className="text-slate-200 font-medium">{message}</p>
        {progress !== undefined && (
          <div className="w-48">
            <LinearProgress value={progress} showLabel />
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* ── Shimmer Card Placeholder ── */
export function ShimmerCard({ className = '' }: { className?: string }) {
  return (
    <div className={`rounded-2xl p-5 space-y-3 ${className}`} style={{ background: 'var(--bg-card, #16162a)' }}>
      <div className="skeleton rounded-xl h-40 w-full" />
      <div className="skeleton rounded-lg h-5 w-3/4" />
      <div className="skeleton rounded-lg h-4 w-full" />
      <div className="skeleton rounded-lg h-4 w-4/5" />
      <div className="skeleton rounded-lg h-4 w-1/2" />
    </div>
  );
}

/* ── Text Dots Loader ── */
export function TextDotsLoader({ text = 'Loading', color = '#94a3b8', className = '' }: { text?: string; color?: string; className?: string }) {
  return (
    <span className={`font-medium ${className}`} style={{ color }}>
      {text}
      {[0, 1, 2].map(i => (
        <motion.span
          key={i}
          animate={{ opacity: [0, 1, 0] }}
          transition={{ duration: 1.2, delay: i * 0.2, repeat: Infinity, ease: 'easeInOut' }}
        >
          .
        </motion.span>
      ))}
    </span>
  );
}
