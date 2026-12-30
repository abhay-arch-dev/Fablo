import { App } from './App';
import { LegalPage } from './components/LegalPage';
import { findLegalPage } from './content/legal';

/** Picks the page for a URL path: a legal page, or the home page. */
export function Root({ path }: { path: string }) {
  const page = findLegalPage(path);
  return page ? <LegalPage page={page} /> : <App />;
}
