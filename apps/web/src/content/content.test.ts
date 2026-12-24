import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import type { ContentLink } from '@/types/content';
import { content } from './index';

const publicDir = resolve(__dirname, '../../public') + '/';
const VIDEO_SECONDS = 10; // length of public/assets/video/fablo-background.mp4

/** Every string value in the content tree, with its path. */
function strings(node: unknown, path = ''): [string, string][] {
  if (typeof node === 'string') return [[path, node]];
  if (Array.isArray(node)) return node.flatMap((v, i) => strings(v, `${path}[${i}]`));
  if (node && typeof node === 'object') return Object.entries(node).flatMap(([k, v]) => strings(v, path ? `${path}.${k}` : k));
  return [];
}

function links(node: unknown): ContentLink[] {
  if (Array.isArray(node)) return node.flatMap(links);
  if (node && typeof node === 'object') {
    const o = node as Record<string, unknown>;
    const self = typeof o.label === 'string' && ('href' in o || 'whatsapp' in o) ? [o as unknown as ContentLink] : [];
    return [...self, ...Object.values(o).flatMap(links)];
  }
  return [];
}

describe('content.json', () => {
  it('has no empty strings', () => {
    const empty = strings(content).filter(([, v]) => v.trim() === '').map(([p]) => p);
    expect(empty).toEqual([]);
  });

  it('every link has exactly one of href / whatsapp', () => {
    for (const l of links(content)) {
      expect(Boolean(l.href) !== Boolean(l.whatsapp), `link "${l.label}"`).toBe(true);
    }
  });

  it('every asset path exists in public/', () => {
    const assets = strings(content).filter(([, v]) => v.startsWith('assets/'));
    expect(assets.length).toBeGreaterThan(0);
    for (const [path, file] of assets) expect(existsSync(publicDir + file), `${path}: ${file}`).toBe(true);
  });

  it('video chapters are ascending and inside the video', () => {
    const times = content.videoChapters.map((c) => c.time);
    expect(times).toEqual([...times].sort((a, b) => a - b));
    expect(new Set(times).size).toBe(times.length);
    for (const t of times) {
      expect(t).toBeGreaterThanOrEqual(0);
      expect(t).toBeLessThan(VIDEO_SECONDS);
    }
  });

  it('has a valid WhatsApp number, email and FSSAI licence', () => {
    expect(content.contact.whatsappNumber.replace(/\D/g, '')).toMatch(/^\d{10,15}$/);
    expect(content.contact.email).toMatch(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
    expect(content.contact.fssaiLicence).toMatch(/^\d{14}$/);
  });

  it('has no duplicate ticker phrases', () => {
    expect(new Set(content.ticker).size).toBe(content.ticker.length);
  });
});
