'use client';

import { useEffect } from 'react';

/**
 * Sets lights-off mode on <html>: the saved choice, else the device setting.
 * Must stay self-contained: it is also sent to the browser as an inline script via toString().
 */
function applyMode() {
  const root = document.documentElement;
  const prefersDark = () => {
    try {
      return matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  };
  let mode: string | null = null;
  try {
    mode = localStorage.getItem('mode');
  } catch {
    // Storage can be blocked; fall back to the device setting.
  }
  root.dataset.mode = mode === 'light' || mode === 'dark' ? mode : prefersDark() ? 'dark' : 'light';
}

const inlineScript = `(${applyMode.toString()})();`;

/**
 * In server HTML this is a normal inline script that runs before first paint (no flash).
 * When React renders the page in the browser instead (e.g. the not-found page), scripts it creates
 * never run, so it renders an inert copy and applies the mode from an effect.
 */
export function ModeScript() {
  useEffect(() => {
    if (!document.documentElement.dataset.mode) applyMode();
  }, []);

  return (
    <script
      // The type differs between server and browser on purpose; see above.
      suppressHydrationWarning
      type={typeof window === 'undefined' ? undefined : 'text/plain'}
      dangerouslySetInnerHTML={{ __html: inlineScript }}
    />
  );
}
