import { useState } from 'react';
import { content } from '@/content';

const REPEAT = 4; // repeated so the CSS loop is seamless

export function Ticker() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={`ticker${paused ? ' paused' : ''}`}>
      <div className="ticker-track" aria-hidden="true">
        {Array.from({ length: REPEAT }, (_, r) =>
          content.ticker.map((t, i) => (
            <span key={`${r}-${i}`}>
              {t} <i>✦</i>
            </span>
          )),
        )}
      </div>
      <button
        type="button"
        className="ticker-toggle"
        aria-pressed={paused}
        aria-label={paused ? 'Play scrolling text' : 'Pause scrolling text'}
        onClick={() => setPaused((p) => !p)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {paused ? <path d="M8 5v14l11-7z" /> : <path d="M7 5h4v14H7zM13 5h4v14h-4z" />}
        </svg>
      </button>
    </div>
  );
}
