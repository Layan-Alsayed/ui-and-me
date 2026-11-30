import Link from 'next/link';

import { getDictionary, getLocale } from '@/shared/i18n/dictionaries';

import { ButtonLink } from './button-link';
import { LanguageSwitch } from './language-switch';
import { Logo } from './logo';

export async function SiteHeader() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const other = locale === 'ar' ? 'en' : 'ar';

  return (
    <header className="sticky top-0 z-20 border-b-2 border-line bg-bg">
      <div className="mx-auto flex max-w-6xl items-center gap-2 px-4 py-3 sm:gap-4 sm:px-6">
        <Link href={`/${locale}`} className="me-auto rounded-lg">
          <Logo />
        </Link>

        <nav aria-label={dict.common.mainNav} className="hidden md:block">
          <ul className="flex items-center gap-1">
            <li>
              <a
                href={`/${locale}#how`}
                className="inline-flex min-h-11 items-center rounded-lg px-3 font-semibold hover:bg-surface"
              >
                {dict.nav.how}
              </a>
            </li>
            <li>
              <a
                href={`/${locale}#roles`}
                className="inline-flex min-h-11 items-center rounded-lg px-3 font-semibold hover:bg-surface"
              >
                {dict.nav.roles}
              </a>
            </li>
          </ul>
        </nav>

        <LanguageSwitch
          target={other}
          text={dict.common.switchLanguage}
          label={dict.common.switchLanguageLabel}
        />

        <ButtonLink href={`/${locale}/sign-up`} className="max-[359px]:hidden">
          {dict.nav.start}
        </ButtonLink>
      </div>
    </header>
  );
}
