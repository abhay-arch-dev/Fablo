import { content } from '@/content';
import { asset } from '@/lib/asset';
import { useTilt } from '@/hooks/usePointerEffects';
import { useReveal } from '@/hooks/useReveal';
import type { Flavour } from '@/types/content';
import { SectionTop } from './SectionTop';
import { WhatsAppButton } from './SmartLink';

function FlavourCard({ flavour, index }: { flavour: Flavour; index: number }) {
  const [revealRef, reveal] = useReveal<HTMLElement>(index);
  const tilt = useTilt<HTMLElement>();

  return (
    <article
      ref={(el) => {
        revealRef(el);
        tilt(el);
      }}
      className={`flavor ${flavour.color} ${reveal.className}`}
      style={reveal.style}
    >
      <div className="flavor-copy">
        <small>{flavour.tag}</small>
        <h3>{flavour.name}</h3>
        <p className="flavor-claims">{flavour.claims.join(' • ')}</p>
        <p>{flavour.text}</p>
        <ul className="flavor-facts">
          {flavour.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <WhatsAppButton link={{ label: flavour.button, whatsapp: flavour.whatsapp }} />
      </div>
      <img
        className="flavor-product"
        src={asset(flavour.image)}
        alt={flavour.imageAlt}
        width={899}
        height={960}
        loading="lazy"
        decoding="async"
      />
    </article>
  );
}

export function Flavours() {
  const { flavours } = content;
  return (
    <section id="snacks" className="band">
      <div className="wrap">
        <SectionTop eyebrow={flavours.eyebrow} title={flavours.title} text={flavours.text} />
        <div className="flavors">
          {flavours.items.map((f, i) => (
            <FlavourCard key={f.name} flavour={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
