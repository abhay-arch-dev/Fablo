// Post-build step: renders the React app to static HTML so crawlers get real content without
// running JavaScript, then stamps the sitemap with the build date.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const dist = fileURLToPath(new URL('../dist/', import.meta.url));
const ssrDir = fileURLToPath(new URL('../dist-ssr/', import.meta.url));

const { render } = await import(`${ssrDir}entry-server.js`);
const html = readFileSync(`${dist}index.html`, 'utf8');
const marker = '<div id="root"></div>';
if (!html.includes(marker)) throw new Error(`prerender: ${marker} not found in dist/index.html`);
writeFileSync(`${dist}index.html`, html.replace(marker, `<div id="root">${render()}</div>`));

const today = new Date().toISOString().slice(0, 10);
const sitemap = readFileSync(`${dist}sitemap.xml`, 'utf8').replace('%LASTMOD%', today);
writeFileSync(`${dist}sitemap.xml`, sitemap);

rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerender: dist/index.html rendered, sitemap lastmod ${today}`);
