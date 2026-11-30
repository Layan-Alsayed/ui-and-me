'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { LOCALE_COOKIE, type Locale } from '@/shared/i18n/config';

type LanguageSwitchProps = {
  /** The language to switch to. */
  target: Locale;
  /** The target language's name, written in that language. */
  text: string;
  /** Describes the action in the current language. */
  label: string;
};

const ONE_YEAR = 60 * 60 * 24 * 365;

/** Links to the same page in the other language and remembers the choice. */
export function LanguageSwitch({ target, text, label }: LanguageSwitchProps) {
  const pathname = usePathname();
  const rest = pathname.split('/').slice(2).join('/');
  const href = rest ? `/${target}/${rest}` : `/${target}`;

  return (
    <Link
      href={href}
      hrefLang={target}
      // Includes the visible text so voice-control users can say what they see.
      aria-label={`${label} (${text})`}
      onClick={() => {
        document.cookie = `${LOCALE_COOKIE}=${target}; path=/; max-age=${ONE_YEAR}; samesite=lax`;
      }}
      className="inline-flex min-h-11 items-center rounded-lg px-3 font-semibold text-ink underline-offset-4 hover:underline"
    >
      <span lang={target}>{text}</span>
    </Link>
  );
}
