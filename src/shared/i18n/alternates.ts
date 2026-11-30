import { defaultLocale, locales, type Locale } from './config';

/** hreflang links for a path in every language, e.g. path "/sign-up". Relative to metadataBase. */
export function languageAlternates(path = ''): Record<Locale | 'x-default', string> {
  const languages = Object.fromEntries(locales.map((locale) => [locale, `/${locale}${path}`]));
  return { ...languages, 'x-default': `/${defaultLocale}${path}` } as Record<
    Locale | 'x-default',
    string
  >;
}

/** Canonical URL and language alternates for a page's metadata. */
export function localizedAlternates(locale: Locale, path = '') {
  return { canonical: `/${locale}${path}`, languages: languageAlternates(path) };
}

export const openGraphLocales: Record<Locale, string> = { en: 'en_US', ar: 'ar_SA' };
