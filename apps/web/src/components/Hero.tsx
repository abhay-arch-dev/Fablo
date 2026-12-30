import { useEffect, useRef, type PointerEvent } from 'react';
import { content } from '@/content';
import { useVideo } from '@/hooks/useVideo';
import { Player } from './Player';
import { SmartLink, WhatsAppButton } from './SmartLink';
import { Sparks, type SparksHandle } from './Sparks';
import { VisuallyHidden } from './VisuallyHidden';

interface Drag {
  x: number;
  t: number;
  moved: boolean;
  wasPaused: boolean;
}

/** Hero: drag horizontally to scrub the background video, tap for a crunch burst. */
export function Hero() {
  const { hero } = content;
  const { videoRef, paused, play, pause, seek } = useVideo();
  const sectionRef = useRef<HTMLElement>(null);
  const sparksRef = useRef<SparksHandle>(null);
  const drag = useRef<Drag | null>(null);

  // Pause the background video while the hero is off-screen (WCAG 2.2.2), resume when it returns.
  useEffect(() => {
    const el = sectionRef.current;
    const video = videoRef.current;
    if (!el || !video) return;
    let autoPaused = false;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      if (!entry.isIntersecting && !video.paused) {
        autoPaused = true;
        pause();
      } else if (entry.isIntersecting && autoPaused) {
        autoPaused = false;
        play();
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [videoRef, play, pause]);

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if ((e.target as Element).closest('a,button,input') || e.button) return;
    drag.current = { x: e.clientX, t: videoRef.current?.currentTime ?? 0, moved: false, wasPaused: paused };
  };

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current;
    const el = sectionRef.current;
    const video = videoRef.current;
    if (!d || !el || !video) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 10) {
      d.moved = true;
      pause();
      el.classList.add('dragging');
      el.setPointerCapture(e.pointerId);
    }
    if (d.moved && !video.seeking) seek(d.t + (dx / el.clientWidth) * video.duration);
  };

  const endDrag = (e: PointerEvent<HTMLElement>) => {
    const d = drag.current;
    const el = sectionRef.current;
    if (!d || !el) return;
    if (d.moved) {
      el.classList.remove('dragging');
      if (!d.wasPaused) play();
    } else if (e.type === 'pointerup') {
      const r = el.getBoundingClientRect();
      sparksRef.current?.burst(e.clientX - r.left, e.clientY - r.top);
    }
    drag.current = null;
  };

  return (
    <section
      className="hero"
      id="home"
      ref={sectionRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
    >
      <Sparks ref={sparksRef} />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <div className="eyebrow">{hero.eyebrow}</div>
          <h1>
            <VisuallyHidden>{hero.h1Prefix}</VisuallyHidden>
            <span className="line"><span>{hero.titleLine1}</span></span>
            <span className="line"><span><em>{hero.titleLine2}</em></span></span>
          </h1>
          <p>{hero.text}</p>
          <ul className="hero-claims" aria-label="Why FABLO">
            {hero.claims.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
          <div className="actions">
            <WhatsAppButton link={hero.orderButton} />
            <SmartLink link={hero.primaryLink} className="text-link" />
          </div>
        </div>
        <Player />
      </div>
    </section>
  );
}
