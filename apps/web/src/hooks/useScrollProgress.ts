import { useCallback, useEffect, useRef, useState } from 'react';
import { clamp } from '@/lib/math';

/**
 * Drives the progress bar and the `--hero` CSS variable directly (no re-render per frame).
 * Returns a callback ref for the bar and whether the header should be stuck.
 */
export function useScrollProgress<T extends HTMLElement>(): [(node: T | null) => void, boolean] {
  const bar = useRef<T | null>(null);
  const setBar = useCallback((node: T | null) => {
    bar.current = node;
  }, []);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const max = root.scrollHeight - window.innerHeight;
      setPastHero(y > window.innerHeight * 0.7);
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      root.style.setProperty('--hero', clamp(y / window.innerHeight, 0, 1).toFixed(3));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return [setBar, pastHero];
}
