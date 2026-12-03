import './globals.css';

import { type Metadata } from 'next';
import { Chivo_Mono, DM_Sans, Hedvig_Letters_Serif } from 'next/font/google';
import { type PropsWithChildren } from 'react';

const dmSans = DM_Sans({
  variable: '--font-dm-sans',
  subsets: ['latin'],
});

const hedvigLettersSerif = Hedvig_Letters_Serif({
  variable: '--font-hedvig-letters-serif',
  subsets: ['latin'],
});

const chivoMono = Chivo_Mono({
  variable: '--font-chivo-mono',
  subsets: ['latin'],
});

export const metadata: Metadata = {
  title: 'NitroUI Directory',
  description: 'Browse open-source NitroUI packages and find the best ones for your current or next project',
  metadataBase: new URL('https://nitro.directory'),
  openGraph: {
    title: 'NitroUI Directory',
    description: 'Browse open-source NitroUI packages and find the best ones for your current or next project',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NitroUI Directory',
    description: 'Browse open-source NitroUI packages and find the best ones for your current or next project',
  },
  icons: {
    icon: './favicon.svg',
  },
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${hedvigLettersSerif.variable} ${chivoMono.variable} h-full antialiased`}
      suppressHydrationWarning>
      <head>
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{
            __html: `try {
              const savedMode = localStorage.getItem('lichess-papers-theme');
              const prefersDark = matchMedia('(prefers-color-scheme: dark)').matches;
              const mode = ['automatic', 'light', 'dark'].includes(savedMode) ? savedMode : 'automatic';
              document.documentElement.dataset.themeMode = mode;
              document.documentElement.dataset.theme = mode === 'automatic' ? (prefersDark ? 'dark' : 'light') : mode;
            } catch {
              document.documentElement.dataset.themeMode = 'automatic';
              document.documentElement.dataset.theme =
                matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
            }`,
          }}
        />
      </head>
      <body className="bg-paper text-ink selection:text-ink flex min-h-full flex-col font-sans selection:bg-[#d9b8a7aa] dark:selection:bg-[#d9b8a755]">
        {children}
      </body>
    </html>
  );
}
