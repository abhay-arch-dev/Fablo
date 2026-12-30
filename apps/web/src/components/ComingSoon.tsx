import { content } from '@/content';
import { useReveal } from '@/hooks/useReveal';
import { asset } from '@/lib/asset';
import type { ComingSoonItem } from '@/types/content';
import { SectionTop } from './SectionTop';
import { WhatsAppButton } from './SmartLink';

function SoonCard({ item, badge, alt, index }: { item: ComingSoonItem; badge: string; alt: string; index: number }) {
  const [ref, reveal] = useReveal<HTMLElement>(index);
  return (
    <article ref={ref} className={`soon ${reveal.className}`} style={reveal.style}>
      <span className="soon-badge">{badge}</span>
      <small>{item.tag}</small>
      <h3>{item.title}</h3>
      <p>{item.text}</p>
      <div className="soon-pack">
        <img
          src={asset(item.image)}
          alt={alt}
          width={899}
          height={960}
          loading="lazy"
          decoding="async"
          style={{ filter: `hue-rotate(${item.hue}deg) blur(6px) saturate(1.3)` }}
        />
        <span className="soon-mark" aria-hidden="true">
          ?
        </span>
      </div>
    </article>
  );
}

export function ComingSoon() {
  const { comingSoon } = content;
  return (
    <section id="soon" className="band">
      <div className="wrap">
        <SectionTop eyebrow={comingSoon.eyebrow} title={comingSoon.title} text={comingSoon.text} />
        <div className="soon-grid">
          {comingSoon.items.map((item, i) => (
            <SoonCard key={item.tag} item={item} badge={comingSoon.badge} alt={comingSoon.imageAlt} index={i} />
          ))}
        </div>
        <div className="soon-cta">
          <WhatsAppButton link={comingSoon.button} />
        </div>
      </div>
    </section>
  );
}
