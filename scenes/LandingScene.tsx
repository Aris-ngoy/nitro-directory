'use client';

import { useEffect } from 'react';

import { CONTENT_WRAPPER_CLASSES } from '~/lib/style';
import { applyTheme } from '~/lib/theme';
import { tw } from '~/lib/utils';

export default function LandingScene() {
  useEffect(() => {
    const root = document.documentElement;
    const colorScheme = window.matchMedia('(prefers-color-scheme: dark)');

    function syncSystemTheme(event: MediaQueryList | MediaQueryListEvent = colorScheme) {
      if ((root.dataset.themeMode ?? 'automatic') !== 'automatic') {
        return;
      }

      applyTheme('automatic', event.matches);
    }

    syncSystemTheme();
    colorScheme.addEventListener('change', syncSystemTheme);
    return () => colorScheme.removeEventListener('change', syncSystemTheme);
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <main
        className={tw(
          'from-paper-raised to-paper border-rule relative isolate flex flex-1 items-center justify-center border-x bg-linear-to-b to-60% pb-[33dvh]',
          CONTENT_WRAPPER_CLASSES
        )}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 bg-[url('/bg.webp')] bg-contain bg-bottom bg-no-repeat opacity-10"
        />
        <div className="to-paper/90 absolute inset-0 z-10 bg-linear-to-b from-transparent from-70%" />
        <h1 className="relative z-10 font-serif text-5xl font-semibold tracking-wide">
          NitroUI <span className="text-muted">Directory</span>
        </h1>
      </main>
    </div>
  );
}
