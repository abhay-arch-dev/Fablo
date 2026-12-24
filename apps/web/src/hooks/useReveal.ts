import { useEffect, useState, type CSSProperties } from 'react';

interface RevealProps {
  className: string;
  style: CSSProperties;
}

/**
 * Returns a callback ref plus `className`/`style` props. Adds `reveal` / `in` classes as the element scrolls into view; `index` staggers siblings.
 */
export function useReveal<T extends HTMLElement>(index = 0): [(node: T | null) => void, RevealProps] {
  const [node, setNode] = useState<T | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!node) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [node]);

  return [
    setNode,
    { className: visible ? 'reveal in' : 'reveal', style: { '--d': `${Math.min(index, 3) * 0.1}s` } as CSSProperties },
  ];
}
