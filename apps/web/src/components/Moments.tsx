import { useState, type CSSProperties } from 'react';
import { content } from '@/content';
import { useTilt } from '@/hooks/usePointerEffects';
import { useReveal } from '@/hooks/useReveal';
import type { Highlight, Moment } from '@/types/content';
import { SectionTop } from './SectionTop';
import { WhatsAppButton } from './SmartLink';

const { moments } = content;

function BenefitCard({ item, index }: { item: Highlight; index: number }) {
  const [revealRef, reveal] = useReveal<HTMLLIElement>(index);
  const tilt = useTilt<HTMLLIElement>();
  return (
    <li
      ref={(el) => {
        revealRef(el);
        tilt(el);
      }}
      className={`benefit ${reveal.className}`}
      style={{ ...reveal.style, '--i': index } as CSSProperties}
    >
      <span className="benefit-num" aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <span className="hl-icon benefit-icon" aria-hidden="true">
        {item.icon}
      </span>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
    </li>
  );
}

/** Flip card: the front shows the moment, the back suggests a flavour and an order link. */
function MomentCard({ item, index }: { item: Moment; index: number }) {
  const [revealRef, reveal] = useReveal<HTMLLIElement>(index % 3);
  const tilt = useTilt<HTMLDivElement>();
  const [flipped, setFlipped] = useState(false);
  const backId = `moment-back-${index}`;

  return (
    <li ref={revealRef} className={`moment-slot ${reveal.className}`} style={reveal.style}>
      <div ref={tilt} className={`moment${flipped ? ' flipped' : ''}${index % 2 ? ' alt' : ''}`}>
        <div className="moment-face moment-front" inert={flipped}>
          <span className="moment-icon" aria-hidden="true">
            {item.icon}
          </span>
          <small>For {item.for}</small>
          <h4>{item.title}</h4>
          <p>{item.text}</p>
          <button
            type="button"
            className="moment-flip"
            aria-expanded={flipped}
            aria-controls={backId}
            onClick={() => setFlipped(true)}
          >
            {moments.flipHint} <span aria-hidden="true">↻</span>
          </button>
        </div>
        <div className="moment-face moment-back" id={backId} inert={!flipped}>
          <small>{moments.pairingLabel}</small>
          <h4>{item.pairing}</h4>
          <p>{item.pairingText}</p>
          <WhatsAppButton link={{ label: moments.orderLabel, whatsapp: item.whatsapp }} />
          <button type="button" className="moment-flip" onClick={() => setFlipped(false)}>
            <span aria-hidden="true">←</span> {moments.flipBack}
          </button>
        </div>
      </div>
    </li>
  );
}

/** Why makhana (general seed facts) + snack moments (when to eat, who it's for). */
export function Moments() {
  return (
    <section id="moments" className="band">
      <div className="wrap">
        <SectionTop eyebrow={moments.eyebrow} title={moments.title} text={moments.text} />
        <ul className="benefits">
          {moments.benefits.map((b, i) => (
            <BenefitCard key={b.title} item={b} index={i} />
          ))}
        </ul>
        <div className="moments-head">
          <div className="eyebrow">{moments.momentsEyebrow}</div>
          <h3>{moments.momentsTitle}</h3>
        </div>
        <ul className="moment-grid">
          {moments.items.map((m, i) => (
            <MomentCard key={m.title} item={m} index={i} />
          ))}
        </ul>
        <div className="moments-foot">
          <WhatsAppButton link={moments.button} />
          <p className="moments-note">{moments.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
