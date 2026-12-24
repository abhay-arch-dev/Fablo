import { useEffect, useState, type CSSProperties } from 'react';
import { content } from '@/content';
import { useVideo, useVideoTime } from '@/hooks/useVideo';
import { formatTime } from '@/lib/format';

const SCRUB_MAX = 1000;

/** Play/pause, seek bar, mute and chapter buttons for the background video. */
export function Player() {
  const { paused, muted, play, pause, toggleMute, seek } = useVideo();
  const { time, duration } = useVideoTime();
  const [scrubbing, setScrubbing] = useState(false);
  const [scrubValue, setScrubValue] = useState(0);
  const chapters = content.videoChapters;

  useEffect(() => {
    const stop = () => setScrubbing(false);
    window.addEventListener('pointerup', stop);
    return () => window.removeEventListener('pointerup', stop);
  }, []);

  const ready = duration > 0;
  const value = scrubbing ? scrubValue : ready ? (time / duration) * SCRUB_MAX : 0;
  const active = chapters.filter((c) => c.time <= time + 0.05).pop();

  return (
    <div className={`player${paused ? ' paused' : ''}${muted ? '' : ' unmuted'}`} role="group" aria-label="Background video controls">
      <div className="chapters">
        {chapters.map((c) => (
          <button
            key={`${c.time}-${c.label}`}
            type="button"
            className={c === active ? 'on' : undefined}
            aria-pressed={c === active}
            onClick={() => {
              seek(c.time);
              play();
            }}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="player-bar">
        <button className="icon-btn" type="button" aria-label={paused ? 'Play video' : 'Pause video'} onClick={paused ? play : pause}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path className="i-pause" d="M7 5h4v14H7zM13 5h4v14h-4z" />
            <path className="i-play" d="M8 5v14l11-7z" />
          </svg>
        </button>
        <input
          className="scrub"
          type="range"
          min={0}
          max={SCRUB_MAX}
          value={value}
          aria-label="Seek video"
          aria-valuetext={`${formatTime(ready ? (value / SCRUB_MAX) * duration : 0)} of ${formatTime(duration)}`}
          disabled={!ready}
          style={{ '--v': `${value / 10}%` } as CSSProperties}
          onPointerDown={() => setScrubbing(true)}
          onChange={(e) => {
            const v = Number(e.target.value);
            setScrubValue(v);
            seek((v / SCRUB_MAX) * duration);
          }}
        />
        <button className="icon-btn" type="button" aria-label={muted ? 'Turn sound on' : 'Turn sound off'} onClick={toggleMute}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9z" />
            <path className="i-waves" d="M15.500 8.500a5 5 0 0 1 0 7l-1-1a3.600 3.600 0 0 0 0-5zM17.800 6.200a8.200 8.200 0 0 1 0 11.600l-1-1a6.800 6.800 0 0 0 0-9.600z" />
            <path className="i-x" d="m15 9.700 1-1 2.300 2.300 2.300-2.300 1 1-2.300 2.300 2.300 2.300-1 1-2.300-2.300-2.300 2.300-1-1 2.300-2.300z" />
          </svg>
        </button>
      </div>
      <p className="player-hint">{content.hero.playerHint}</p>
    </div>
  );
}
