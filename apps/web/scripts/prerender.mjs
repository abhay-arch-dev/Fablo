// Post-build step: renders the React app to static HTML so crawlers get real content without
// running JavaScript, then stamps the sitemap with the build date.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const ssrDir = fileURLToPath(new URL('../dist-ssr/', import.meta.url));

const { render, legal } = await import(`${ssrDir}entry-server.js`);
const html = readFileSync(`${dist}index.html`, 'utf8');
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`);
writeFileSync(`${dist}index.html`, html.replace(marker, `<div id="root">${render('/')}</div>`));

// One static page per legal policy at /<slug>/index.html, with its own title, description and canonical URL.
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const site = html.match(/<link rel="canonical" href="([^"]*?)\/?"/)?.[1];
if (!site) throw new Error('prerender: canonical link not found in dist/index.html');
for (const page of legal.pages) {
  const title = esc(`${page.title} — FABLO`);
  const description = esc(page.metaDescription);
  const url = `${site}/${page.slug}/`;
  const out = html
    .replace(marker, `<div id="root">${render(`/${page.slug}/`)}</div>`)
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*"/g, `$1${description}"`)
    .replace(/(<meta property="og:title" content=")[^"]*"/, `$1${title}"`)
    .replace(/(<link rel="canonical" href=")[^"]*"/, `$1${url}"`)
    .replace(/(<meta property="og:url" content=")[^"]*"/, `$1${url}"`)
    .replace(/<link rel="preload" as="image"[^>]*>\s*/, '');
  mkdirSync(`${dist}${page.slug}`, { recursive: true });
  writeFileSync(`${dist}${page.slug}/index.html`, out);
}

const today = new Date().toISOString().slice(0, 10);
const sitemap = readFileSync(`${dist}sitemap.xml`, 'utf8').replaceAll('%LASTMOD%', today);
writeFileSync(`${dist}sitemap.xml`, sitemap);

rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerender: dist/index.html + ${legal.pages.length} legal pages rendered, sitemap lastmod ${today}`);
