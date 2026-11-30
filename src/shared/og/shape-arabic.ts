/**
 * Converts Arabic letters to their Unicode presentation forms (isolated, final, initial, medial),
 * so a renderer without Arabic shaping still draws joined letters and measures them correctly.
 * Only used for generated images; the website itself relies on the browser's shaping.
 *
 * Code points are written as numbers on purpose: Arabic letters and combining marks are easy to
 * mistype or lose in source code.
 */

type Joining = 'right' | 'dual';

/** Letter → [isolated-form code point, joining type]. Final = +1, initial = +2, medial = +3. */
const LETTERS = new Map<number, [number, Joining]>([
  [0x0622, [0xfe81, 'right']], // alef with madda
  [0x0623, [0xfe83, 'right']], // alef with hamza above
  [0x0624, [0xfe85, 'right']], // waw with hamza
  [0x0625, [0xfe87, 'right']], // alef with hamza below
  [0x0626, [0xfe89, 'dual']], // yeh with hamza
  [0x0627, [0xfe8d, 'right']], // alef
  [0x0628, [0xfe8f, 'dual']], // beh
  [0x0629, [0xfe93, 'right']], // teh marbuta
  [0x062a, [0xfe95, 'dual']], // teh
  [0x062b, [0xfe99, 'dual']], // theh
  [0x062c, [0xfe9d, 'dual']], // jeem
  [0x062d, [0xfea1, 'dual']], // hah
  [0x062e, [0xfea5, 'dual']], // khah
  [0x062f, [0xfea9, 'right']], // dal
  [0x0630, [0xfeab, 'right']], // thal
  [0x0631, [0xfead, 'right']], // reh
  [0x0632, [0xfeaf, 'right']], // zain
  [0x0633, [0xfeb1, 'dual']], // seen
  [0x0634, [0xfeb5, 'dual']], // sheen
  [0x0635, [0xfeb9, 'dual']], // sad
  [0x0636, [0xfebd, 'dual']], // dad
  [0x0637, [0xfec1, 'dual']], // tah
  [0x0638, [0xfec5, 'dual']], // zah
  [0x0639, [0xfec9, 'dual']], // ain
  [0x063a, [0xfecd, 'dual']], // ghain
  [0x0641, [0xfed1, 'dual']], // feh
  [0x0642, [0xfed5, 'dual']], // qaf
  [0x0643, [0xfed9, 'dual']], // kaf
  [0x0644, [0xfedd, 'dual']], // lam
  [0x0645, [0xfee1, 'dual']], // meem
  [0x0646, [0xfee5, 'dual']], // noon
  [0x0647, [0xfee9, 'dual']], // heh
  [0x0648, [0xfeed, 'right']], // waw
  [0x0649, [0xfeef, 'right']], // alef maksura
  [0x064a, [0xfef1, 'dual']], // yeh
]);

const TATWEEL = 0x0640;
const LAM = 0x0644;

/** Lam followed by an alef → [isolated ligature, final ligature]. */
const LAM_ALEF = new Map<number, [number, number]>([
  [0x0622, [0xfef5, 0xfef6]],
  [0x0623, [0xfef7, 0xfef8]],
  [0x0625, [0xfef9, 0xfefa]],
  [0x0627, [0xfefb, 0xfefc]],
]);

/** Vowel marks and shadda: the target renderer can't position them, so they're dropped. */
const isDiacritic = (code: number) => (code >= 0x064b && code <= 0x065f) || code === 0x0670;

const joinsForward = (code: number | undefined) =>
  code === TATWEEL || (code !== undefined && LETTERS.get(code)?.[1] === 'dual');

const joinsBackward = (code: number | undefined) =>
  code === TATWEEL || (code !== undefined && LETTERS.has(code));

export function shapeArabic(text: string): string {
  const codes = [...text].map((char) => char.codePointAt(0) ?? 0).filter((c) => !isDiacritic(c));
  const result: number[] = [];

  for (let i = 0; i < codes.length; i++) {
    const code = codes[i] as number;
    const letter = LETTERS.get(code);
    if (!letter) {
      result.push(code);
      continue;
    }

    const joinPrev = joinsForward(codes[i - 1]);
    const next = codes[i + 1];

    const ligature = code === LAM && next !== undefined ? LAM_ALEF.get(next) : undefined;
    if (ligature) {
      result.push(joinPrev ? ligature[1] : ligature[0]);
      i++; // The alef is part of the ligature.
      continue;
    }

    const [isolated, joining] = letter;
    const joinNext = joining === 'dual' && joinsBackward(next);
    const offset = joinPrev ? (joinNext ? 3 : 1) : joinNext ? 2 : 0;
    result.push(isolated + offset);
  }

  return String.fromCodePoint(...result);
}

/**
 * Shaped words in visual (left-to-right) letter order, in reading order. The caller lays the
 * words out right to left. Meant for Arabic-only text: Latin runs inside a word would be reversed.
 */
export function visualArabicWords(text: string): string[] {
  return shapeArabic(text)
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => [...word].reverse().join(''));
}
