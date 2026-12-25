import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import react from '@vitejs/plugin-react';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';

interface SiteMeta {
  contact: { website: string; email: string; whatsappNumber: string };
  meta: { title: string; description: string };
}

const content = JSON.parse(
  readFileSync(new URL('./src/content/content.json', import.meta.url), 'utf8'),
) as SiteMeta;

const siteUrl = content.contact.website.replace(/\/$/, '');

/**
 * schema.org structured data so Google understands the brand and site.
 * Add Product entries (with offers.price in INR) once MRPs are published — Google rejects Products without them.
 */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'FABLO',
      url: `${siteUrl}/`,
      logo: `${siteUrl}/assets/images/fablo-logo.png`,
      email: content.contact.email,
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: content.contact.whatsappNumber.replace(/\s/g, ''),
        email: content.contact.email,
        areaServed: 'IN',
        availableLanguage: ['en', 'hi'],
      },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      name: 'FABLO',
      url: `${siteUrl}/`,
      inLanguage: 'en-IN',
      publisher: { '@id': `${siteUrl}/#organization` },
    },
  ],
};

// `<` is escaped so content can never close the <script> element early.
const jsonLdText = JSON.stringify(jsonLd).replace(/</g, '\\u003c');

const escapeAttr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

/**
 * Fills %TITLE%, %DESCRIPTION% and %SITE_URL% from content.json (single source of truth) and,
 * in production, writes a strict CSP that allows the inline bootstrap script by its hash.
 * Dev keeps a relaxed CSP because Vite injects inline scripts for HMR.
 */
function siteHtml(): Plugin {
  let isBuild = false;
  return {
    name: 'fablo-site-html',
    configResolved(config) {
      isBuild = config.command === 'build';
    },
    transformIndexHtml(html) {
      const hashes = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(
        ([, code]) => `'sha256-${createHash('sha256').update(code ?? '').digest('base64')}'`,
      );
      const csp = isBuild
        ? [
            "default-src 'self'",
            `script-src 'self' ${hashes.join(' ')}`,
            "style-src 'self'",
            "font-src 'self' data:",
            "img-src 'self' data:",
            "media-src 'self'",
            "connect-src 'self'",
            "object-src 'none'",
            "base-uri 'self'",
            "form-action 'none'",
            'upgrade-insecure-requests',
          ].join('; ')
        : 'upgrade-insecure-requests';
      return html
        .replaceAll('%CSP%', csp)
        .replaceAll('%TITLE%', escapeAttr(content.meta.title))
        .replaceAll('%DESCRIPTION%', escapeAttr(content.meta.description))
        .replaceAll('%SITE_URL%', siteUrl)
        .replaceAll('%JSON_LD%', jsonLdText);
    },
  };
}

export default defineConfig({
  plugins: [react(), siteHtml()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
});
