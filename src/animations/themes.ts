// Theme system — 9 design aesthetics with background, primary, motion style

export type ThemeName =
  | 'bento' | 'brutalist' | 'darkEditorial' | 'organicWarm'
  | 'agentic' | 'antDesign' | 'roku' | 'bold' | 'matrix';

export interface ThemeConfig {
  name: ThemeName;
  label: string;
  bg: string;
  bgCard: string;
  primary: string;
  secondary: string;
  accent: string;
  text: string;
  textMuted: string;
  border: string;
  motionStyle: string;
  fontFamily: string;
}

export const themes: Record<ThemeName, ThemeConfig> = {
  bento: {
    name: 'bento', label: 'Bento',
    bg: '#0A0A0A', bgCard: '#141414',
    primary: '#6366F1', secondary: '#818CF8', accent: '#A5B4FC',
    text: '#E2E8F0', textMuted: '#64748B',
    border: 'rgba(255,255,255,0.08)',
    motionStyle: 'Staggered grid, smooth',
    fontFamily: "'Inter', system-ui, sans-serif",
  },
  brutalist: {
    name: 'brutalist', label: 'Brutalist',
    bg: '#FFFFFF', bgCard: '#F5F5F5',
    primary: '#000000', secondary: '#333333', accent: '#FF3300',
    text: '#000000', textMuted: '#666666',
    border: '#000000',
    motionStyle: 'Instant, no easing',
    fontFamily: "'Courier New', monospace",
  },
  darkEditorial: {
    name: 'darkEditorial', label: 'Dark Editorial',
    bg: '#0D0D0D', bgCard: '#1A1A1A',
    primary: '#C8A96E', secondary: '#A07F4A', accent: '#E0C896',
    text: '#E8E0D0', textMuted: '#8A7F6E',
    border: 'rgba(200,169,110,0.15)',
    motionStyle: 'Slow, cinematic',
    fontFamily: "'Georgia', serif",
  },
  organicWarm: {
    name: 'organicWarm', label: 'Organic Warm',
    bg: '#FDF6EC', bgCard: '#FFF8F0',
    primary: '#D97706', secondary: '#B45309', accent: '#F59E0B',
    text: '#451A03', textMuted: '#92400E',
    border: 'rgba(217,119,6,0.2)',
    motionStyle: 'Spring, overshoot',
    fontFamily: "'Inter', system-ui, sans-serif",
  },
  agentic: {
    name: 'agentic', label: 'Agentic',
    bg: '#050510', bgCard: '#0A0A1A',
    primary: '#00FF88', secondary: '#00CC6A', accent: '#33FFAA',
    text: '#00FF88', textMuted: '#00AA55',
    border: 'rgba(0,255,136,0.15)',
    motionStyle: 'Pulse, stream, glow',
    fontFamily: "'JetBrains Mono', 'Courier New', monospace",
  },
  antDesign: {
    name: 'antDesign', label: 'Ant Design',
    bg: '#0F1117', bgCard: '#1A1D28',
    primary: '#1668DC', secondary: '#4096FF', accent: '#69B1FF',
    text: '#E6E8EB', textMuted: '#8C8C8C',
    border: 'rgba(22,104,220,0.2)',
    motionStyle: 'Precise, professional',
    fontFamily: "'Inter', system-ui, sans-serif",
  },
  roku: {
    name: 'roku', label: 'Roku',
    bg: '#0C0E14', bgCard: '#141822',
    primary: '#6622CC', secondary: '#9944FF', accent: '#BB66FF',
    text: '#E8E8F0', textMuted: '#7A7A8A',
    border: 'rgba(102,34,204,0.25)',
    motionStyle: 'D-pad focus, 10-foot UI',
    fontFamily: "'Inter', system-ui, sans-serif",
  },
  bold: {
    name: 'bold', label: 'Bold',
    bg: '#0A0A0A', bgCard: '#1A0A1A',
    primary: '#FF0066', secondary: '#FF3388', accent: '#FF66AA',
    text: '#FFFFFF', textMuted: '#888888',
    border: 'rgba(255,0,102,0.2)',
    motionStyle: 'Oversized, impactful',
    fontFamily: "'Inter', system-ui, sans-serif",
  },
  matrix: {
    name: 'matrix', label: 'Matrix',
    bg: '#000000', bgCard: '#001100',
    primary: '#00FF41', secondary: '#00CC33', accent: '#33FF66',
    text: '#00FF41', textMuted: '#008822',
    border: 'rgba(0,255,65,0.2)',
    motionStyle: 'Glitch, rain, scan',
    fontFamily: "'Courier New', monospace",
  },
};

export const themeList = Object.values(themes);
