import { useEffect, useRef } from 'react';
import { useVideo } from '@/hooks/useVideo';
import { asset } from '@/lib/asset';
import { hasFinePointer, prefersReducedMotion } from '@/lib/media';

/** Full-screen background video with subtle pointer parallax. */
export function Film() {
  const { videoRef, videoEvents, play } = useVideo();
  const filmRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // React's server render omits the `muted` attribute and hydration doesn't patch it, so set
    // the property directly; browsers only allow autoplay for muted video.
    if (videoRef.current) videoRef.current.muted = true;
    if (!prefersReducedMotion) play();
  }, [videoRef, play]);

  useEffect(() => {
    const film = filmRef.current;
    if (!film || !hasFinePointer) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        film.style.setProperty('--px', `${(0.5 - e.clientX / window.innerWidth) * 18}px`);
        film.style.setProperty('--py', `${(0.5 - e.clientY / window.innerHeight) * 12}px`);
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="film" ref={filmRef} aria-hidden="true">
      <video
        ref={videoRef}
        src={asset('assets/video/fablo-background.mp4')}
        poster={asset('assets/images/video-poster.jpg')}
        muted
        suppressHydrationWarning
        loop
        playsInline
        preload="auto"
        {...videoEvents}
      />
      <div className="film-shade" />
    </div>
  );
}
