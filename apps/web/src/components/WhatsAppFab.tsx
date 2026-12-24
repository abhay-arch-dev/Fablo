import { content } from '@/content';
import { whatsappHref } from '@/lib/whatsapp';
import { VisuallyHidden } from './VisuallyHidden';
import { WhatsAppIcon } from './WhatsAppIcon';

export function WhatsAppFab() {
  const { label, whatsapp } = content.floatingButton;
  return (
    <a className="wa-fab" href={whatsappHref(whatsapp)} target="_blank" rel="noopener noreferrer">
      <WhatsAppIcon />
      <b>{label}</b>
      <VisuallyHidden> (opens WhatsApp in a new tab)</VisuallyHidden>
    </a>
  );
}
