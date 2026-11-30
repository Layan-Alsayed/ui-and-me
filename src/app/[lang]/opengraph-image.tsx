import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

import { ImageResponse } from 'next/og';

import { site } from '@/shared/config/site';
import { isLocale, locales, type Locale } from '@/shared/i18n/config';
import en from '@/shared/i18n/messages/en.json';
import ar from '@/shared/i18n/messages/ar.json';
import { visualArabicWords } from '@/shared/og/shape-arabic';

const size = { width: 1200, height: 630 };
const messages = { en, ar } satisfies Record<Locale, typeof en>;

// Static WOFF files: the image renderer can't read WOFF2 or variable fonts.
// Cached, because Cache Components rejects uncached file reads while rendering.
async function loadFonts() {
  'use cache';
  const dir = join(process.cwd(), 'src/shared/fonts/og');
  const [inter, arabic] = await Promise.all([
    readFile(join(dir, 'inter-latin-900-normal.woff')),
    readFile(join(dir, 'ibm-plex-sans-arabic-arabic-700-normal.woff')),
  ]);
  return { inter: new Uint8Array(inter), arabic: new Uint8Array(arabic) };
}

/** Cached arrays can be views into a larger buffer; copy so each font gets exactly its own bytes. */
function ownBuffer(bytes: Uint8Array): ArrayBuffer {
  return bytes.slice().buffer as ArrayBuffer;
}

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateImageMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale = isLocale(lang) ? lang : 'en';

  return [
    {
      id: 'default',
      alt: `${site.name}: ${messages[locale].hero.title}`,
      size,
      contentType: 'image/png',
    },
  ];
}

const INK = '#111111';
const KLEIN = '#1f3fff';
const YELLOW = '#ffd23f';
const PINK = '#ff4f8b';

export default async function Image({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  const locale: Locale = isLocale(lang) ? lang : 'en';
  const dict = messages[locale];
  const rtl = locale === 'ar';
  const fonts = await loadFonts();

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 72px',
        backgroundColor: KLEIN,
        color: '#ffffff',
        fontFamily: 'Inter, IBM Plex Sans Arabic',
      }}
    >
      {/* Logo: always left-to-right, at the reading start */}
      <div
        style={{
          display: 'flex',
          justifyContent: rtl ? 'flex-end' : 'flex-start',
          alignItems: 'center',
          gap: 24,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', fontSize: 56, fontWeight: 900 }}>
          UI
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 56,
              height: 56,
              margin: '0 6px',
              borderRadius: 12,
              backgroundColor: '#ffffff',
              color: KLEIN,
              fontSize: 40,
            }}
          >
            &amp;
          </div>
          Me
        </div>
      </div>

      {/* Hero title */}
      <div
        style={{
          display: 'flex',
          // The renderer has no Arabic shaping or right-to-left line layout, so Arabic words are
          // pre-shaped and placed one by one in a right-to-left wrapping row.
          flexDirection: rtl ? 'row-reverse' : 'row',
          flexWrap: 'wrap',
          columnGap: rtl ? 20 : 0,
          maxWidth: 1056,
          fontSize: rtl ? 68 : 76,
          fontWeight: 900,
          lineHeight: rtl ? 1.5 : 1.1,
          letterSpacing: rtl ? 0 : -1.5,
        }}
      >
        {rtl
          ? visualArabicWords(dict.hero.title).map((word, index) => <span key={index}>{word}</span>)
          : dict.hero.title}
      </div>

      {/* The three visitors, at the reading end */}
      <div style={{ display: 'flex', justifyContent: rtl ? 'flex-start' : 'flex-end' }}>
        <svg width={330} height={110} viewBox="0 0 330 110">
          <circle cx={55} cy={58} r={44} fill={PINK} stroke={INK} strokeWidth={5} />
          <circle cx={42} cy={50} r={9} fill="#ffffff" stroke={INK} strokeWidth={3} />
          <circle cx={68} cy={50} r={9} fill="#ffffff" stroke={INK} strokeWidth={3} />
          <polygon
            points="128,106 202,106 188,18 142,18"
            fill={YELLOW}
            stroke={INK}
            strokeWidth={5}
          />
          <circle cx={156} cy={52} r={8} fill="#ffffff" stroke={INK} strokeWidth={3} />
          <circle cx={176} cy={52} r={8} fill="#ffffff" stroke={INK} strokeWidth={3} />
          <polygon points="232,106 322,106 277,8" fill={PINK} stroke={INK} strokeWidth={5} />
          <circle cx={267} cy={74} r={7} fill="#ffffff" stroke={INK} strokeWidth={3} />
          <circle cx={287} cy={74} r={7} fill="#ffffff" stroke={INK} strokeWidth={3} />
          <circle cx={287} cy={74} r={12} fill="none" stroke={YELLOW} strokeWidth={4} />
        </svg>
      </div>
    </div>,
    {
      ...size,
      fonts: [
        { name: 'Inter', data: ownBuffer(fonts.inter), weight: 900, style: 'normal' },
        {
          name: 'IBM Plex Sans Arabic',
          data: ownBuffer(fonts.arabic),
          weight: 900,
          style: 'normal',
        },
      ],
    },
  );
}
