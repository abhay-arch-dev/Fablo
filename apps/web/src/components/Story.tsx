import { Fragment } from 'react';
import { content } from '@/content';
import { useTilt } from '@/hooks/usePointerEffects';
import { useReveal } from '@/hooks/useReveal';
import { Logo } from './Logo';
import { WhatsAppButton } from './SmartLink';

export function Story() {
  const { story } = content;
  const [artRef, art] = useReveal<HTMLDivElement>(0);
  const [copyRef, copy] = useReveal<HTMLDivElement>(1);
  const tilt = useTilt<HTMLDivElement>();

  return (
    <section className="story" id="story">
      <div className="wrap story-inner">
        <div
          ref={(el) => {
            artRef(el);
            tilt(el);
          }}
          className={`story-art ${art.className}`}
          style={art.style}
        >
          <div className="circle" />
          <div className="big-word">
            <Logo alt="" />
          </div>
          <div className="spark a" aria-hidden="true">✦</div>
          <div className="spark b" aria-hidden="true">✧</div>
        </div>
        <div ref={copyRef} className={`story-copy ${copy.className}`} style={copy.style}>
          <div className="eyebrow">{story.eyebrow}</div>
          <h2>
            {story.titleLines.map((line, i) => (
              <Fragment key={line}>
                {i > 0 && <br />}
                {line}
              </Fragment>
            ))}
          </h2>
          {story.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <WhatsAppButton link={story.button} className="text-link" />
        </div>
      </div>
    </section>
  );
}
