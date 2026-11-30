import { defaultLocale, isLocale, type Locale } from './config';

/**
 * Parses an Accept-Language header into base language codes, most preferred first.
 * Region subtags are dropped ("ar-SA" → "ar"); wildcards and q=0 entries are ignored.
 */
export function parseAcceptLanguage(header: string | null | undefined): string[] {
  if (!header) return [];

  const entries = header.split(',').flatMap((part, index) => {
    const [tag = '', ...params] = part.trim().split(';');
    const language = tag.trim().toLowerCase().split('-')[0] ?? '';
    if (!language || language === '*') return [];

    const qParam = params.map((p) => p.trim()).find((p) => p.startsWith('q='));
    const q = qParam === undefined ? 1 : Number(qParam.slice(2));
    if (!Number.isFinite(q) || q <= 0) return [];

    return [{ language, q, index }];
  });

  entries.sort((a, b) => b.q - a.q || a.index - b.index);

  return [...new Set(entries.map((entry) => entry.language))];
}

/** Picks the locale for a visitor: a valid cookie first, then Accept-Language, else the default. */
export function resolveLocale({
  cookie,
  acceptLanguage,
}: {
  cookie?: string | null;
  acceptLanguage?: string | null;
}): Locale {
  if (isLocale(cookie)) return cookie;

  return parseAcceptLanguage(acceptLanguage).find(isLocale) ?? defaultLocale;
}
