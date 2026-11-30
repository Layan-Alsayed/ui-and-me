import { NextResponse, type NextRequest } from 'next/server';

import { isLocale, LOCALE_COOKIE } from '@/shared/i18n/config';
import { resolveLocale } from '@/shared/i18n/negotiate';

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (isLocale(pathname.split('/')[1])) return NextResponse.next();

  const locale = resolveLocale({
    cookie: request.cookies.get(LOCALE_COOKIE)?.value,
    acceptLanguage: request.headers.get('accept-language'),
  });

  const url = request.nextUrl.clone();
  url.pathname = pathname === '/' ? `/${locale}` : `/${locale}${pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  matcher: ['/((?!_next|api|.*\\..*).*)'],
};
