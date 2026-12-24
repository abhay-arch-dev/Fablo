import { useMagnetic } from '@/hooks/usePointerEffects';
import { whatsappHref } from '@/lib/whatsapp';
import type { ContentLink } from '@/types/content';
import { VisuallyHidden } from './VisuallyHidden';
import { WhatsAppIcon } from './WhatsAppIcon';

interface SmartLinkProps {
  link: ContentLink;
  className?: string;
}

const TRAILING_ARROW = /\s*([↗↘→↓])$/u;

/** Splits a trailing decorative arrow off a label so screen readers skip it. */
export function Label({ text }: { text: string }) {
  const match = TRAILING_ARROW.exec(text);
  if (!match) return <>{text}</>;
  return (
    <>
      {text.slice(0, match.index)} <span aria-hidden="true">{match[1]}</span>
    </>
  );
}

/** Renders a content link: WhatsApp and external links open in a new tab; in-page links are plain anchors. */
export function SmartLink({ link, className }: SmartLinkProps) {
  const ref = useMagnetic<HTMLAnchorElement>(className?.split(' ').includes('btn') ?? false);

  if (link.whatsapp !== undefined) {
    return (
      <a ref={ref} className={className} href={whatsappHref(link.whatsapp)} target="_blank" rel="noopener noreferrer">
        {className && <WhatsAppIcon />}
        <Label text={link.label} />
        <VisuallyHidden> (opens WhatsApp in a new tab)</VisuallyHidden>
      </a>
    );
  }

  const external = /^https?:/.test(link.href);
  return (
    <a
      ref={ref}
      className={className}
      href={link.href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <Label text={link.label} />
      {external && <VisuallyHidden> (opens in a new tab)</VisuallyHidden>}
    </a>
  );
}

export function WhatsAppButton({ link, className = 'btn wa' }: SmartLinkProps) {
  return <SmartLink link={link} className={className} />;
}
