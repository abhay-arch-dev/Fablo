import { content } from '@/content';
import { useTilt } from '@/hooks/usePointerEffects';
import { useReveal } from '@/hooks/useReveal';
import type { ValueItem } from '@/types/content';
import { SectionTop } from './SectionTop';
import { WhatsAppButton } from './SmartLink';

function ValueCard({ item, index }: { item: ValueItem; index: number }) {
  const [revealRef, reveal] = useReveal<HTMLDivElement>(index);
  const tilt = useTilt<HTMLDivElement>();

  return (
    <div
      ref={(el) => {
        revealRef(el);
        tilt(el);
      }}
      className={`value ${reveal.className}`}
      style={reveal.style}
    >
      <div className="num">{item.label}</div>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
    </div>
  );
}

export function Values() {
  const { values } = content;
  const [ctaRef, cta] = useReveal<HTMLDivElement>(0);

  return (
    <section id="why" className="band">
      <div className="wrap">
        <SectionTop eyebrow={values.eyebrow} title={values.title} text={values.text} />
        <div className="values">
          {values.items.map((item, i) => (
            <ValueCard key={item.title} item={item} index={i} />
          ))}
        </div>
        <div ref={ctaRef} className={`why-cta ${cta.className}`} style={cta.style}>
          <WhatsAppButton link={values.button} className="text-link" />
        </div>
      </div>
    </section>
  );
}
