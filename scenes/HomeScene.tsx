'use client';

import { useEffect } from 'react';

import Footer from '~/components/Footer';
import GridJoiner from '~/components/GridJoiner';
import Header from '~/components/Header';
import LibrariesList from '~/components/LibrariesList';
import { CONTENT_WRAPPER_CLASSES } from '~/lib/style';
import { applyTheme } from '~/lib/theme';
import { tw } from '~/lib/utils';

export default function HomeScene() {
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
      <Header />
      <main className={tw('border-rule flex-1 border-x', CONTENT_WRAPPER_CLASSES, 'px-0')}>
        <section className="border-rule relative flex flex-col gap-1 border-b px-6 py-8 text-center">
          <h1 className="font-serif text-3xl font-medium">NitroUI packages registry</h1>
          <h2 className="text-muted font-light">
            Browse open-source packages and find the best ones for your current or next project.
          </h2>
          <GridJoiner className="bottom-0 left-0 -translate-x-1/2 translate-y-1/2" />
          <GridJoiner className="right-0 bottom-0 translate-x-1/2 translate-y-1/2" />
        </section>
        <LibrariesList />
      </main>
      <Footer />
    </div>
  );
}
