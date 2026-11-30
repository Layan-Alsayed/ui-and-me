import type { MetadataRoute } from 'next';

import { site } from '@/shared/config/site';
import { languageAlternates } from '@/shared/i18n/alternates';
import { locales } from '@/shared/i18n/config';

/** Public, indexable paths without the language prefix ('' is the home page). */
const publicPaths = [''];

const absolute = (path: string) => `${site.url}${path}`;

export default function sitemap(): MetadataRoute.Sitemap {
  return publicPaths.flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(languageAlternates(path)).map(([lang, href]) => [lang, absolute(href)]),
    );

    return locales.map((locale) => ({
      url: absolute(`/${locale}${path}`),
      alternates: { languages },
    }));
  });
}
