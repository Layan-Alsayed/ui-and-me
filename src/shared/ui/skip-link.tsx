import type { ReactNode } from 'react';

/** First focusable element on the page; jumps to <main id="main">. */
export function SkipLink({ children }: { children: ReactNode }) {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:rounded-lg focus:border-2 focus:border-[#111111] focus:bg-yellow focus:px-4 focus:py-2 focus:font-bold focus:text-[#111111]"
    >
      {children}
    </a>
  );
}
