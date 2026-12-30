import { content } from '@/content';
import { SectionTop } from './SectionTop';

/** FAQ accordion built on native <details> so it works without JavaScript. */
export function Faq() {
  const { faq } = content;
  return (
    <section id="faq" className="band">
      <div className="wrap">
        <SectionTop eyebrow={faq.eyebrow} title={faq.title} text={faq.text} />
        <div className="faq-list">
          {faq.items.map((item) => (
            <details key={item.q} className="faq-item">
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
