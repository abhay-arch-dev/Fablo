import type { CSSProperties } from 'react';
import { content } from '@/content';
import { useTilt } from '@/hooks/usePointerEffects';
import { useReveal } from '@/hooks/useReveal';
import type { Highlight } from '@/types/content';

function HighlightItem({ item, index }: { item: Highlight; index: number }) {
  const [revealRef, reveal] = useReveal<HTMLLIElement>(index);
  const tilt = useTilt<HTMLLIElement>();
  return (
    <li
      ref={(el) => {
        revealRef(el);
        tilt(el);
      }}
      className={`hl ${reveal.className}`}
      style={{ ...reveal.style, '--i': index } as CSSProperties}
    >
      <span className="hl-icon" aria-hidden="true">
        <span className="hl-icon-inner">{item.icon}</span>
      </span>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
    </li>
  );
}

export function Highlights() {
  const { highlights } = content;
  const [headRef, head] = useReveal<HTMLDivElement>(0);
  const words = highlights.title.split(' ');

  return (
    <section id="goodness" className="highlights" aria-labelledby="goodness-title">
      <div className="hl-orb a" aria-hidden="true" />
      <div className="hl-orb b" aria-hidden="true" />
      <div className="wrap">
        <div ref={headRef} className={`hl-head ${head.className}`}>
          <div className="eyebrow">{highlights.eyebrow}</div>
          <h2 id="goodness-title" aria-label={highlights.title}>
            {words.map((w, i) => (
              <span key={i} className="hl-word" aria-hidden="true" style={{ '--w': i } as CSSProperties}>
                {w}
                {i < words.length - 1 && ' '}
              </span>
            ))}
          </h2>
        </div>
        <ul className="hl-grid">
          {highlights.items.map((item, i) => (
            <HighlightItem key={item.title} item={item} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
