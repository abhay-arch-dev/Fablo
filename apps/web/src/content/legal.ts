import type { LegalContent, LegalPageContent } from '@/types/legal';
import raw from './legal.json';

/** All legal copy lives in legal.json; edit it there and rebuild. */
export const legal = raw as LegalContent;

const tokens: Record<string, string> = {
  brand: legal.company.brand,
  legalName: legal.company.legalName,
  email: legal.company.email,
  phone: legal.company.phone,
  website: legal.company.website,
  dispatch: legal.company.dispatch,
  address: legal.company.addressLines.join(' '),
};

/** Replaces {key} placeholders with company details. Unknown keys throw so typos fail the build. */
export function fill(text: string): string {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => {
    const value = tokens[key];
    if (value === undefined) throw new Error(`legal.json: unknown placeholder {${key}}`);
    return value;
  });
}

export const legalPath = (page: LegalPageContent) => `/${page.slug}/`;

/** The legal page served at `pathname`, if any (trailing slash optional). */
export function findLegalPage(pathname: string): LegalPageContent | undefined {
  const slug = pathname.replace(/^\/+|\/+$/g, '');
  return legal.pages.find((p) => p.slug === slug);
}
