import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { ErrorBoundary } from './components/ErrorBoundary';

/** Renders the page to static HTML at build time (see scripts/prerender.mjs). */
export function render(): string {
  return renderToString(
    <StrictMode>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
    </StrictMode>,
  );
}
