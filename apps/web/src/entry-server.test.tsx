import { act } from 'react';
import { hydrateRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';
import { content } from './content';
import { render } from './entry-server';

describe('pre-rendered HTML', () => {
  it('contains the real page content for crawlers', () => {
    const html = render();
    expect(html).toContain(content.hero.titleLine1);
    for (const f of content.flavours.items) expect(html).toContain(f.name.replace('&', '&amp;'));
    expect(html).toContain(content.contact.fssaiLicence);
  });

  it('hydrates without mismatches', async () => {
    const container = document.createElement('div');
    container.innerHTML = render();
    document.body.appendChild(container);
    const onRecoverableError = vi.fn();
    const consoleError = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { App } = await import('./App');
    const { ErrorBoundary } = await import('./components/ErrorBoundary');
    const { StrictMode } = await import('react');
    await act(async () => {
      hydrateRoot(
        container,
        <StrictMode>
          <ErrorBoundary>
            <App />
          </ErrorBoundary>
        </StrictMode>,
        { onRecoverableError },
      );
    });
    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(consoleError).not.toHaveBeenCalled();
    consoleError.mockRestore();
    container.remove();
  });
});
