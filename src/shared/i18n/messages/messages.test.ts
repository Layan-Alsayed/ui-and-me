import ar from './ar.json';
import en from './en.json';

/** Every leaf path in a messages object, e.g. "how.steps.0.title". */
function keyPaths(value: unknown, prefix = ''): string[] {
  if (value !== null && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      keyPaths(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [prefix];
}

function leaves(value: unknown): unknown[] {
  if (value !== null && typeof value === 'object') return Object.values(value).flatMap(leaves);
  return [value];
}

describe('messages', () => {
  it('has the same keys in Arabic and English', () => {
    expect(keyPaths(ar).sort()).toEqual(keyPaths(en).sort());
  });

  it.each([
    ['en', en],
    ['ar', ar],
  ])('has no empty strings in %s', (_locale, messages) => {
    for (const leaf of leaves(messages)) {
      expect(typeof leaf).toBe('string');
      expect((leaf as string).trim()).not.toBe('');
    }
  });
});
