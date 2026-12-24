import { describe, expect, it } from 'vitest';
import { content } from '@/content';
import { whatsappHref } from './whatsapp';

describe('whatsappHref', () => {
  it('uses the digits-only business number', () => {
    const digits = content.contact.whatsappNumber.replace(/\D/g, '');
    expect(whatsappHref('hi')).toBe(`https://wa.me/${digits}?text=hi`);
  });

  it('encodes special characters in the message', () => {
    const url = new URL(whatsappHref('Salt & Pepper? 100% yes\nthanks 🙂'));
    expect(url.searchParams.get('text')).toBe('Salt & Pepper? 100% yes\nthanks 🙂');
    expect(url.search).not.toContain('&P');
  });
});
