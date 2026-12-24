const query = (q: string): boolean => typeof window !== 'undefined' && window.matchMedia(q).matches;

export const prefersReducedMotion: boolean = query('(prefers-reduced-motion: reduce)');
export const hasFinePointer: boolean = query('(hover: hover) and (pointer: fine)') && !prefersReducedMotion;
