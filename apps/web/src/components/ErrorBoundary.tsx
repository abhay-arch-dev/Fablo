import { Component, type ErrorInfo, type ReactNode } from 'react';
import { content } from '@/content';
import { whatsappHref } from '@/lib/whatsapp';

interface State {
  failed: boolean;
}

/** Keeps a way to order on screen if anything in the page throws. */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('FABLO page error', error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="fallback">
        <h1>FABLO</h1>
        <p>Something went wrong loading this page.</p>
        <p>
          <a className="btn wa" href={whatsappHref(content.floatingButton.whatsapp)} target="_blank" rel="noopener noreferrer">
            {content.floatingButton.label}
          </a>
        </p>
      </main>
    );
  }
}
