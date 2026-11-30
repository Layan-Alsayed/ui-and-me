import { parseAcceptLanguage, resolveLocale } from './negotiate';

describe('resolveLocale', () => {
  it('uses a supported cookie over the Accept-Language header', () => {
    expect(resolveLocale({ cookie: 'ar', acceptLanguage: 'en-US,en;q=0.9' })).toBe('ar');
  });

  it('ignores an unsupported cookie', () => {
    expect(resolveLocale({ cookie: 'fr', acceptLanguage: 'ar-SA' })).toBe('ar');
  });

  it('picks the first supported language by preference', () => {
    expect(resolveLocale({ acceptLanguage: 'fr-FR,fr;q=0.9,ar;q=0.8,en;q=0.7' })).toBe('ar');
  });

  it('respects q values over header order', () => {
    expect(resolveLocale({ acceptLanguage: 'en;q=0.5,ar;q=0.9' })).toBe('ar');
  });

  it('falls back to English', () => {
    expect(resolveLocale({ acceptLanguage: 'fr,de;q=0.8' })).toBe('en');
    expect(resolveLocale({})).toBe('en');
    expect(resolveLocale({ cookie: null, acceptLanguage: null })).toBe('en');
  });

  it('drops wildcards and q=0 entries', () => {
    expect(resolveLocale({ acceptLanguage: 'ar;q=0,*' })).toBe('en');
  });
});

describe('parseAcceptLanguage', () => {
  it('returns base languages sorted by q, without wildcards or q=0', () => {
    expect(parseAcceptLanguage('en-GB;q=0.8, ar-SA, *;q=0.5, fr;q=0, en;q=0.7')).toEqual([
      'ar',
      'en',
    ]);
  });

  it('returns an empty list for a missing header', () => {
    expect(parseAcceptLanguage(undefined)).toEqual([]);
    expect(parseAcceptLanguage('')).toEqual([]);
  });
});
