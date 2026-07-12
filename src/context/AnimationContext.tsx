import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { AnimationConfig, defaultConfig, speedMultipliers, themePresets } from '../utils/animationConfig';

interface AnimationContextValue {
  config: AnimationConfig;
  updateConfig: (partial: Partial<AnimationConfig>) => void;
  getDuration: (baseDuration: number) => number;
  themeColors: typeof themePresets[keyof typeof themePresets];
  exportConfig: () => string;
  importConfig: (json: string) => void;
}

const AnimationContext = createContext<AnimationContextValue | null>(null);

export function AnimationProvider({ children }: { children: React.ReactNode }) {
  const [config, setConfig] = useState<AnimationConfig>(() => {
    try {
      const saved = localStorage.getItem('animation-config');
      return saved ? { ...defaultConfig, ...JSON.parse(saved) } : defaultConfig;
    } catch {
      return defaultConfig;
    }
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setConfig(c => ({ ...c, reducedMotion: true }));
    }
    const handler = (e: MediaQueryListEvent) => {
      setConfig(c => ({ ...c, reducedMotion: e.matches }));
    };
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  const updateConfig = useCallback((partial: Partial<AnimationConfig>) => {
    setConfig(c => {
      const next = { ...c, ...partial };
      localStorage.setItem('animation-config', JSON.stringify(next));
      return next;
    });
  }, []);

  const getDuration = useCallback((baseDuration: number): number => {
    if (!config.enabled || config.reducedMotion) return 0;
    const multiplier = config.speed === 'custom'
      ? config.customSpeedMs / 300
      : speedMultipliers[config.speed];
    return baseDuration * multiplier;
  }, [config]);

  const themeColors = themePresets[config.theme];

  const exportConfig = useCallback(() => JSON.stringify(config, null, 2), [config]);

  const importConfig = useCallback((json: string) => {
    try {
      const parsed = JSON.parse(json);
      updateConfig(parsed);
    } catch {
      console.error('Invalid config JSON');
    }
  }, [updateConfig]);

  return (
    <AnimationContext.Provider value={{ config, updateConfig, getDuration, themeColors, exportConfig, importConfig }}>
      {children}
    </AnimationContext.Provider>
  );
}

export function useAnimationContext() {
  const ctx = useContext(AnimationContext);
  if (!ctx) throw new Error('useAnimationContext must be used within AnimationProvider');
  return ctx;
}
