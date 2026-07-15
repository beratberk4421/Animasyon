import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { themes, type ThemeName, type ThemeConfig } from './themes';

interface ThemeContextValue {
  currentTheme: ThemeName;
  theme: ThemeConfig;
  setTheme: (name: ThemeName) => void;
  reducedMotion: boolean;
  setReducedMotion: (v: boolean) => void;
  showCode: boolean;
  setShowCode: (v: boolean) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function AnimationThemeProvider({ children }: { children: React.ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<ThemeName>('bento');
  const [reducedMotion, setReducedMotion] = useState(false);
  const [showCode, setShowCode] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const setTheme = useCallback((name: ThemeName) => setCurrentTheme(name), []);

  return (
    <ThemeContext.Provider value={{
      currentTheme, theme: themes[currentTheme],
      setTheme, reducedMotion, setReducedMotion,
      showCode, setShowCode,
    }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within AnimationThemeProvider');
  return ctx;
}
