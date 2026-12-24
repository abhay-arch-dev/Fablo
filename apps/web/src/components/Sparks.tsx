import { useEffect, useImperativeHandle, useRef, type Ref } from 'react';
import { clamp } from '@/lib/math';
import { prefersReducedMotion } from '@/lib/media';

interface Bit {
  x: number; y: number; vx: number; vy: number;
  s: number; c: string; spin: number; vs: number; life: number;
}

export interface SparksHandle {
  burst: (x: number, y: number) => void;
}

const COLORS = ['#fff5dc', '#f6c9b8', '#e9a9b6', '#ffffff', '#2a2320'] as const;

/** Canvas confetti layered over the hero; call `burst` via the ref. */
export function Sparks({ ref }: { ref: Ref<SparksHandle> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bits = useRef<Bit[]>([]);
  const raf = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !parent || !ctx) return;
    const size = () => {
      const r = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * r;
      canvas.height = parent.clientHeight * r;
      ctx.setTransform(r, 0, 0, r, 0, 0);
    };
    size();
    window.addEventListener('resize', size);
    return () => {
      window.removeEventListener('resize', size);
      cancelAnimationFrame(raf.current);
    };
  }, []);

  useImperativeHandle(ref, () => {
    const tick = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      bits.current = bits.current.filter((b) => b.life > 0);
      for (const b of bits.current) {
        b.vy += 0.16; b.x += b.vx; b.y += b.vy; b.spin += b.vs; b.life -= 0.016;
        ctx.save();
        ctx.globalAlpha = clamp(b.life * 2, 0, 1);
        ctx.translate(b.x, b.y);
        ctx.rotate(b.spin);
        ctx.fillStyle = b.c;
        ctx.beginPath();
        ctx.ellipse(0, 0, b.s, b.s * 0.72, 0, 0, 7);
        ctx.fill();
        ctx.restore();
      }
      raf.current = bits.current.length ? requestAnimationFrame(tick) : 0;
    };
    return {
      burst(x, y) {
        if (prefersReducedMotion) return;
        for (let i = 0; i < 34; i++) {
          const a = Math.random() * 6.28;
          const v = 2 + Math.random() * 6;
          bits.current.push({
            x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 2.5,
            s: 2 + Math.random() * 6, c: COLORS[i % COLORS.length]!, spin: a,
            vs: Math.random() * 0.3 - 0.15, life: 0.8 + Math.random() * 0.6,
          });
        }
        if (!raf.current) raf.current = requestAnimationFrame(tick);
      },
    };
  }, []);

  return <canvas className="sparks" ref={canvasRef} aria-hidden="true" />;
}
