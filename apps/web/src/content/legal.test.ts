import { render, screen } from '@testing-library/react';
import { createElement } from 'react';
import { describe, expect, it } from 'vitest';
import { Root } from '@/Root';
import { fill, findLegalPage, legal } from './legal';

const allText = (): string[] =>
  legal.pages.flatMap((p) => [
    p.title,
    ...p.intro,
    ...p.sections.flatMap((s) => [s.heading, ...s.body.flatMap((b) => (typeof b === 'string' ? [b] : b.list))]),
  ]);

describe('legal.json', () => {
  it('has unique keys and URL-safe slugs', () => {
    expect(new Set(legal.pages.map((p) => p.key)).size).toBe(legal.pages.length);
    for (const p of legal.pages) expect(p.slug).toMatch(/^[a-z0-9-]+$/);
  });

  it('has no empty strings and only known placeholders', () => {
    for (const t of allText()) {
      expect(t.trim()).not.toBe('');
      expect(() => fill(t)).not.toThrow();
    }
  });

  it('resolves paths with or without a trailing slash', () => {
    expect(findLegalPage('/privacy-policy/')?.key).toBe('privacy');
    expect(findLegalPage('/privacy-policy')?.key).toBe('privacy');
    expect(findLegalPage('/')).toBeUndefined();
  });

  it('renders every policy with contact and grievance details', () => {
    for (const p of legal.pages) {
      const { unmount } = render(createElement(Root, { path: `/${p.slug}/` }));
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(p.title);
      expect(screen.getByText(new RegExp(legal.company.grievanceOfficer.name))).toBeInTheDocument();
      expect(document.body.textContent).toContain(legal.company.addressLines[0]);
      unmount();
    }
  });
});
