import { useCallback, useEffect, useRef } from 'react';

type FaviconState = 'default' | 'loading' | 'success' | 'error' | 'notification';

const FAVICON_COLORS: Record<FaviconState, string> = {
  default: '#3b82f6',
  loading: '#f59e0b',
  success: '#22c55e',
  error: '#ef4444',
  notification: '#8b5cf6',
};

export function useFavicon() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const frameRef = useRef<number>(0);
  const stateRef = useRef<FaviconState>('default');

  const getCanvas = useCallback(() => {
    if (!canvasRef.current) {
      canvasRef.current = document.createElement('canvas');
      canvasRef.current.width = 32;
      canvasRef.current.height = 32;
    }
    return canvasRef.current;
  }, []);

  const setFavicon = useCallback((url: string) => {
    const link = document.getElementById('favicon-link') as HTMLLinkElement
      || document.querySelector("link[rel*='icon']") as HTMLLinkElement;
    if (link) link.href = url;
  }, []);

  const drawSpinner = useCallback((angle: number, color: string) => {
    const canvas = getCanvas();
    const ctx = canvas.getContext('2d')!;
    ctx.clearRect(0, 0, 32, 32);
    ctx.beginPath();
    ctx.arc(16, 16, 12, angle, angle + Math.PI * 1.5);
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    ctx.stroke();
    setFavicon(canvas.toDataURL());
  }, [getCanvas, setFavicon]);

  const setState = useCallback((state: FaviconState, badge?: number) => {
    stateRef.current = state;
    cancelAnimationFrame(frameRef.current);

    const color = FAVICON_COLORS[state];

    if (state === 'loading') {
      let angle = 0;
      const animate = () => {
        drawSpinner(angle, color);
        angle += 0.15;
        frameRef.current = requestAnimationFrame(animate);
      };
      animate();
    } else {
      const canvas = getCanvas();
      const ctx = canvas.getContext('2d')!;
      ctx.clearRect(0, 0, 32, 32);
      ctx.beginPath();
      ctx.arc(16, 16, 13, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();

      if (badge !== undefined && badge > 0) {
        ctx.beginPath();
        ctx.arc(24, 8, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#ef4444';
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 10px sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(String(Math.min(badge, 9)), 24, 8);
      }

      setFavicon(canvas.toDataURL());
    }
  }, [drawSpinner, getCanvas, setFavicon]);

  useEffect(() => {
    return () => cancelAnimationFrame(frameRef.current);
  }, []);

  return { setState };
}
