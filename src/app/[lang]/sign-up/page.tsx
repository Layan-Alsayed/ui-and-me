import type { Metadata } from 'next';

import { localizedAlternates } from '@/shared/i18n/alternates';
import { getDictionary, getLocale } from '@/shared/i18n/dictionaries';
import { ButtonLink } from '@/shared/ui/button-link';
import { SiteFooter } from '@/shared/ui/site-footer';
import { SiteHeader } from '@/shared/ui/site-header';
import { SkipLink } from '@/shared/ui/skip-link';

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return {
    title: dict.signUp.title,
    description: dict.signUp.text,
    alternates: localizedAlternates(locale, '/sign-up'),
    // Placeholder until sign-up opens.
    robots: { index: false, follow: true },
  };
}

export default async function SignUpPage() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <>
      <SkipLink>{dict.common.skipToContent}</SkipLink>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex flex-1 items-center outline-none">
        <div className="mx-auto flex max-w-2xl flex-col items-start gap-5 px-4 py-20 sm:px-6">
          <span className="rounded-full border-2 border-[#111111] bg-yellow px-3 py-0.5 text-sm font-bold text-[#111111]">
            {dict.common.beta}
          </span>
          <h1 className="text-4xl font-black text-balance sm:text-5xl">{dict.signUp.title}</h1>
          <p className="text-lg text-muted">{dict.signUp.text}</p>
          <ButtonLink href={`/${locale}`} variant="secondary">
            {dict.signUp.back}
          </ButtonLink>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
