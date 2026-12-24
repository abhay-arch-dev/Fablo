import { Fragment, type ElementType, type ReactNode } from 'react';
import { content } from '@/content';
import { useReveal } from '@/hooks/useReveal';
import { WhatsAppButton } from './SmartLink';

function Reveal({ as: Tag, index, className, children }: { as: ElementType; index: number; className?: string; children: ReactNode }) {
  const [revealRef, reveal] = useReveal<HTMLElement>(index);
  return (
    <Tag ref={revealRef} className={[className, reveal.className].filter(Boolean).join(' ')} style={reveal.style}>
      {children}
    </Tag>
  );
}

export function Connect() {
  const { connect, contact } = content;
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(contact.emailSubject)}`;

  return (
    <section className="cta" id="connect">
      <Reveal as="div" index={0} className="eyebrow">{connect.eyebrow}</Reveal>
      <Reveal as="h2" index={1}>{connect.title}</Reveal>
      <Reveal as="p" index={2}>
        {connect.textLines.map((line, i) => (
          <Fragment key={line}>
            {i > 0 && <br />}
            {line}
          </Fragment>
        ))}
      </Reveal>
      <Reveal as="div" index={3} className="cta-actions">
        <WhatsAppButton link={connect.contactButton} />
        <a className="btn secondary" href={mailto}>
          {contact.email} <span aria-hidden="true">↗</span>
        </a>
      </Reveal>
    </section>
  );
}
