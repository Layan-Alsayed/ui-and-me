import { shapeArabic, visualArabicWords } from './shape-arabic';

const codes = (text: string) => [...text].map((c) => c.codePointAt(0)?.toString(16));

describe('shapeArabic', () => {
  it('uses initial, final and isolated forms by position', () => {
    // باب: initial beh, final alef, isolated beh (alef doesn't join forward)
    expect(codes(shapeArabic('باب'))).toEqual(['fe91', 'fe8e', 'fe8f']);
  });

  it('uses the medial form between two joining letters', () => {
    // بيت: initial beh, medial yeh, final teh
    expect(codes(shapeArabic('بيت'))).toEqual(['fe91', 'fef4', 'fe96']);
  });

  it('joins lam and alef into one ligature', () => {
    expect(codes(shapeArabic('لا'))).toEqual(['fefb']);
    // سلام: initial seen, final lam-alef, isolated meem
    expect(codes(shapeArabic('سلام'))).toEqual(['feb3', 'fefc', 'fee1']);
  });

  it('drops diacritics', () => {
    expect(shapeArabic('علّق')).toBe(shapeArabic('علق'));
  });

  it('leaves spaces, punctuation and Latin text alone', () => {
    expect(shapeArabic('UI&Me')).toBe('UI&Me');
    const shaped = shapeArabic('باب، باب.');
    expect(shaped.slice(3)).toBe('، ' + shapeArabic('باب') + '.');
  });
});

describe('visualArabicWords', () => {
  it('splits into words in reading order, each with its letters reversed', () => {
    const [first, second] = visualArabicWords('باب، بيت');
    // Trailing comma ends up on the left of the word, where RTL text ends.
    expect(codes(first ?? '')).toEqual(['60c', 'fe8f', 'fe8e', 'fe91']);
    expect(codes(second ?? '')).toEqual(['fe96', 'fef4', 'fe91']);
  });
});
