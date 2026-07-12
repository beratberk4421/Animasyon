export type AnimationTheme = 'minimal' | 'playful' | 'corporate' | 'cyberpunk' | 'glassmorphism';
export type AnimationSpeed = 'slow' | 'normal' | 'fast' | 'custom';

export interface AnimationConfig {
  enabled: boolean;
  speed: AnimationSpeed;
  customSpeedMs: number;
  theme: AnimationTheme;
  reducedMotion: boolean;
}

export const defaultConfig: AnimationConfig = {
  enabled: true,
  speed: 'normal',
  customSpeedMs: 300,
  theme: 'playful',
  reducedMotion: false,
};

export const speedMultipliers: Record<AnimationSpeed, number> = {
  slow: 2.5,
  normal: 1,
  fast: 0.4,
  custom: 1,
};

export const themePresets: Record<AnimationTheme, {
  primary: string;
  secondary: string;
  accent: string;
  glow: string;
  bgCard: string;
  border: string;
}> = {
  minimal: {
    primary: '#e2e8f0',
    secondary: '#94a3b8',
    accent: '#64748b',
    glow: '#94a3b8',
    bgCard: '#1e1e2e',
    border: 'rgba(255,255,255,0.08)',
  },
  playful: {
    primary: '#f472b6',
    secondary: '#a78bfa',
    accent: '#34d399',
    glow: '#f472b6',
    bgCard: '#1a0a2e',
    border: 'rgba(244,114,182,0.2)',
  },
  corporate: {
    primary: '#3b82f6',
    secondary: '#6366f1',
    accent: '#0ea5e9',
    glow: '#3b82f6',
    bgCard: '#0f172a',
    border: 'rgba(59,130,246,0.15)',
  },
  cyberpunk: {
    primary: '#facc15',
    secondary: '#f97316',
    accent: '#06b6d4',
    glow: '#facc15',
    bgCard: '#0a0a0f',
    border: 'rgba(250,204,21,0.25)',
  },
  glassmorphism: {
    primary: '#a78bfa',
    secondary: '#60a5fa',
    accent: '#34d399',
    glow: '#a78bfa',
    bgCard: 'rgba(255,255,255,0.05)',
    border: 'rgba(255,255,255,0.12)',
  },
};

export const presets: Record<string, AnimationConfig> = {
  default: defaultConfig,
  accessibility: {
    ...defaultConfig,
    speed: 'slow',
    reducedMotion: true,
    theme: 'minimal',
  },
  performance: {
    ...defaultConfig,
    speed: 'fast',
    theme: 'corporate',
  },
  'full-effects': {
    ...defaultConfig,
    speed: 'normal',
    theme: 'cyberpunk',
  },
};
