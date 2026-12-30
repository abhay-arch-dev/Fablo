import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Root } from './Root';

export { legal } from './content/legal';

/** Renders the page at `path` to static HTML at build time (see scripts/prerender.mjs). */
export function render(path = '/'): string {
  return renderToString(
    <StrictMode>
      <ErrorBoundary>
        <Root path={path} />
      </ErrorBoundary>
    </StrictMode>,
  );
}
