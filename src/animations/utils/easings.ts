// Custom cubic-bezier easing curves for Framer Motion
// SwiftUI equivalents noted in comments for design tool mapping

export const easings = {
  smooth: [0.22, 1, 0.36, 1] as const,          // Vercel-style smooth
  snappy: [0.4, 0, 0.2, 1] as const,             // Material standard
  brutal: [1, 0, 0, 1] as const,                 // Brutalist: instant snap
  organic: [0.34, 1.56, 0.64, 1] as const,       // Overshoot spring feel
  cinematic: [0.76, 0, 0.24, 1] as const,       // Dark Editorial: dramatic
  matrix: [0, 0.9, 0.1, 1] as const,             // Matrix: digital glide
  apple: [0.25, 0.46, 0.45, 0.94] as const,      // Apple HIG default
  linear: [0, 0, 1, 1] as const,                 // Linear
  expo: [0.19, 1, 0.22, 1] as const,             // Expo out
  back: [0.34, 1.56, 0.64, 1] as const,         // Back with overshoot
  anticipate: [0.5, -0.2, 0.4, 1.2] as const,    // Anticipate
  bounce: [0.215, 0.61, 0.355, 1] as const,     // Bounce out
};

export type EasingName = keyof typeof easings;
