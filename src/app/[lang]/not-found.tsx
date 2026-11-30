import { getDictionary, getLocale } from '@/shared/i18n/dictionaries';
import { ButtonLink } from '@/shared/ui/button-link';
import { SiteFooter } from '@/shared/ui/site-footer';
import { SiteHeader } from '@/shared/ui/site-header';
import { SkipLink } from '@/shared/ui/skip-link';

export default async function NotFound() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);

  return (
    <>
      <title>{dict.notFound.title}</title>
      <SkipLink>{dict.common.skipToContent}</SkipLink>
      <SiteHeader />
      <main id="main" tabIndex={-1} className="flex flex-1 items-center outline-none">
        <div className="mx-auto flex max-w-2xl flex-col items-start gap-5 px-4 py-20 sm:px-6">
          <h1 className="text-4xl font-black text-balance sm:text-5xl">{dict.notFound.title}</h1>
          <p className="text-lg text-muted">{dict.notFound.text}</p>
          <ButtonLink href={`/${locale}`}>{dict.notFound.back}</ButtonLink>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
