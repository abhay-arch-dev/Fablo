import { content } from '@/content';

const number = content.contact.whatsappNumber.replace(/\D/g, '');

export const whatsappHref = (message: string): string =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
