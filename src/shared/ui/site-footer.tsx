import { site } from '@/shared/config/site';
import { getDictionary } from '@/shared/i18n/dictionaries';

import { Logo } from './logo';

export async function SiteFooter() {
  const dict = await getDictionary();

  // No year here: new Date() is not allowed in a prerendered page with Cache Components.
  return (
    <footer className="border-t-2 border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-col gap-1">
          <Logo />
          <p className="text-muted">{dict.footer.made}</p>
        </div>
        <p className="text-sm text-muted">
          © <span dir="ltr">{site.name}</span>. {dict.footer.rights}
        </p>
      </div>
    </footer>
  );
}
