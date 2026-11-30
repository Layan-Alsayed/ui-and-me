import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';

import { site } from '@/shared/config/site';
import { localizedAlternates, openGraphLocales } from '@/shared/i18n/alternates';
import { directionOf, locales } from '@/shared/i18n/config';
import { getDictionary, getLocale } from '@/shared/i18n/dictionaries';

import '../globals.css';

const inter = localFont({
  src: '../../shared/fonts/inter-latin-wght-normal.woff2',
  variable: '--font-latin',
  weight: '100 900',
  display: 'swap',
  // The metric-matched fallback is Arial, which has Arabic glyphs and would
  // win over IBM Plex Sans Arabic in the font stack.
  adjustFontFallback: false,
});

const plexArabic = localFont({
  src: [
    { path: '../../shared/fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2', weight: '400' },
    { path: '../../shared/fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2', weight: '600' },
    { path: '../../shared/fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2', weight: '700' },
  ],
  variable: '--font-arabic',
  display: 'swap',
});

// Sets lights-off mode before first paint: saved choice, else the device setting.
const modeScript = `(function(){var d=document.documentElement;try{var m=localStorage.getItem('mode');if(m!=='light'&&m!=='dark'){m=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}d.dataset.mode=m}catch(e){try{d.dataset.mode=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'}catch(_){}}})();`;

// Required with Cache Components: every root param needs at least one value.
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const { meta } = await getDictionary(locale);

  return {
    metadataBase: new URL(site.url),
    applicationName: site.name,
    title: { default: meta.title, template: `%s · ${site.name}` },
    description: meta.description,
    // Pages other than home override this with their own path.
    alternates: localizedAlternates(locale),
    openGraph: {
      type: 'website',
      siteName: site.name,
      title: meta.title,
      description: meta.description,
      url: `/${locale}`,
      locale: openGraphLocales[locale],
      alternateLocale: locales.filter((other) => other !== locale).map((l) => openGraphLocales[l]),
    },
    twitter: {
      card: 'summary_large_image',
      title: meta.title,
      description: meta.description,
    },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f7f5f0' },
    { media: '(prefers-color-scheme: dark)', color: '#121018' },
  ],
};

export default async function RootLayout({ children }: LayoutProps<'/[lang]'>) {
  const locale = await getLocale();

  return (
    <html
      lang={locale}
      dir={directionOf(locale)}
      className={`${inter.variable} ${plexArabic.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: modeScript }} />
      </head>
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
