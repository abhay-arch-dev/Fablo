import type { ReactNode } from 'react';

/** Text read by screen readers but not shown on screen. */
export function VisuallyHidden({ children }: { children: ReactNode }) {
  return <span className="sr-only">{children}</span>;
}
