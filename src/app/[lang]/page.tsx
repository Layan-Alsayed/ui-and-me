import { getDictionary, getLocale } from '@/shared/i18n/dictionaries';
import { ButtonLink } from '@/shared/ui/button-link';
import { HeroScene } from '@/shared/ui/hero-scene';
import { SiteFooter } from '@/shared/ui/site-footer';
import { SiteHeader } from '@/shared/ui/site-header';
import { SkipLink } from '@/shared/ui/skip-link';

export default async function Home() {
  const locale = await getLocale();
  const dict = await getDictionary(locale);
  const signUp = `/${locale}/sign-up`;

  return (
    <>
      <SkipLink>{dict.common.skipToContent}</SkipLink>
      <SiteHeader />

      <main id="main" tabIndex={-1} className="flex-1 outline-none">
        {/* Hero */}
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:py-20 lg:grid-cols-2">
          <div className="flex flex-col items-start gap-6">
            <span className="rounded-full border-2 border-[#111111] bg-yellow px-3 py-0.5 text-sm font-bold text-[#111111]">
              {dict.common.beta}
            </span>
            <h1 className="text-4xl leading-tight font-black text-balance sm:text-5xl lg:text-6xl">
              {dict.hero.title}
            </h1>
            <p className="max-w-xl text-lg text-muted">{dict.hero.subtitle}</p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={signUp}>{dict.hero.primary}</ButtonLink>
              <ButtonLink href={signUp} variant="secondary">
                {dict.hero.secondary}
              </ButtonLink>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border-[2.5px] border-ink bg-surface shadow-[8px_8px_0_var(--color-klein)] rtl:shadow-[-8px_8px_0_var(--color-klein)]">
            <HeroScene label={dict.hero.sceneLabel} />
          </div>
        </section>

        {/* How it works */}
        <section
          id="how"
          aria-labelledby="how-title"
          className="scroll-mt-20 border-y-2 border-line bg-surface"
        >
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
            <h2 id="how-title" className="text-3xl font-black sm:text-4xl">
              {dict.how.title}
            </h2>
            <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {dict.how.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="flex flex-col gap-3 rounded-2xl border-[2.5px] border-ink bg-bg p-5"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-10 place-items-center rounded-full bg-klein text-lg font-black text-white"
                  >
                    {index + 1}
                  </span>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Roles */}
        <section
          id="roles"
          aria-labelledby="roles-title"
          className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 sm:px-6"
        >
          <h2 id="roles-title" className="text-3xl font-black sm:text-4xl">
            {dict.roles.title}
          </h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="flex flex-col gap-3 rounded-2xl border-[2.5px] border-ink bg-surface p-6">
              <h3 className="text-2xl font-black">{dict.roles.designer.title}</h3>
              <p className="text-lg">{dict.roles.designer.text}</p>
            </article>
            <article className="flex flex-col gap-3 rounded-2xl border-[2.5px] border-[#111111] bg-yellow p-6 text-[#111111]">
              <h3 className="text-2xl font-black">{dict.roles.judge.title}</h3>
              <p className="text-lg">{dict.roles.judge.text}</p>
            </article>
          </div>
        </section>

        {/* Call to action */}
        <section aria-labelledby="cta-title" className="bg-klein text-white">
          <div className="mx-auto flex max-w-6xl flex-col items-start gap-5 px-4 py-16 sm:px-6 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-col gap-2">
              <h2 id="cta-title" className="text-3xl font-black sm:text-4xl">
                {dict.cta.title}
              </h2>
              <p className="text-lg">{dict.cta.text}</p>
            </div>
            <ButtonLink href={signUp} variant="contrast">
              {dict.cta.button}
            </ButtonLink>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
