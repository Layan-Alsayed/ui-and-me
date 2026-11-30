import { notFound } from 'next/navigation';
import { lang } from 'next/root-params';

import { isLocale, type Locale } from './config';
import type en from './messages/en.json';

export type Dictionary = typeof en;

const dictionaries = {
  en: () => import('./messages/en.json').then((module) => module.default),
  ar: () => import('./messages/ar.json').then((module) => module.default),
} satisfies Record<Locale, () => Promise<Dictionary>>;

/** The locale of the current route, from the [lang] root segment. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}

export async function getDictionary(locale?: Locale): Promise<Dictionary> {
  return dictionaries[locale ?? (await getLocale())]();
}
