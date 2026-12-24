import { useEffect, useState } from 'react';
import { hasFinePointer } from '@/lib/media';

type CallbackRef<T> = (node: T | null) => void;

function usePointerVars<T extends HTMLElement>(
  enabled: boolean,
  onMove: (el: T, e: PointerEvent) => void,
  vars: string[],
): CallbackRef<T> {
  const [node, setNode] = useState<T | null>(null);

  useEffect(() => {
    if (!node || !enabled || !hasFinePointer) return;
    const move = (e: PointerEvent) => onMove(node, e);
    const leave = () => vars.forEach((v) => node.style.removeProperty(v));
    node.addEventListener('pointermove', move);
    node.addEventListener('pointerleave', leave);
    return () => {
      node.removeEventListener('pointermove', move);
      node.removeEventListener('pointerleave', leave);
    };
    // onMove/vars are module-level constants below
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [node, enabled]);

  return setNode;
}

const tiltMove = (el: HTMLElement, e: PointerEvent) => {
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty('--ry', `${(x - 0.5) * 8}deg`);
  el.style.setProperty('--rx', `${(0.5 - y) * 6}deg`);
  el.style.setProperty('--gx', `${x * 100}%`);
  el.style.setProperty('--gy', `${y * 100}%`);
};
const TILT_VARS = ['--ry', '--rx'];

const magneticMove = (el: HTMLElement, e: PointerEvent) => {
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${(e.clientX - r.left - r.width / 2) * 0.12}px`);
  el.style.setProperty('--my', `${(e.clientY - r.top - r.height / 2) * 0.2}px`);
};
const MAGNETIC_VARS = ['--mx', '--my'];

/** 3D tilt + glare position following the pointer (desktop only). Returns a callback ref. */
export const useTilt = <T extends HTMLElement>(): CallbackRef<T> => usePointerVars<T>(true, tiltMove, TILT_VARS);

/** Element drifts slightly toward the pointer (desktop only). Returns a callback ref. */
export const useMagnetic = <T extends HTMLElement>(enabled = true): CallbackRef<T> =>
  usePointerVars<T>(enabled, magneticMove, MAGNETIC_VARS);
