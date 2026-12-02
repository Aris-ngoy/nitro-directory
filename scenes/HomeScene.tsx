'use client';

import { useEffect } from 'react';

import Footer from '~/components/Footer';
import Header from '~/components/Header';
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
      <main className={tw('border-rule flex-1 border-x', CONTENT_WRAPPER_CLASSES)}>
        <section />
        <section className="scroll-mt-6 pt-2.5 pb-12" />
      </main>
      <Footer />
    </div>
  );
}
