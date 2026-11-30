import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test.describe('language routing', () => {
  test.describe('with an Arabic browser', () => {
    test.use({ locale: 'ar-SA' });

    test('"/" redirects to /ar', async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveURL(/\/ar$/);
    });
  });

  test('/en is left-to-right with a main heading', async ({ page }) => {
    await page.goto('/en');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('/ar is Arabic and right-to-left', async ({ page }) => {
    await page.goto('/ar');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  test('the language switch keeps the path and is remembered', async ({ page }) => {
    await page.goto('/en/sign-up');
    await page.locator('header a[hreflang="ar"]').click();
    await expect(page).toHaveURL(/\/ar\/sign-up$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');

    // The browser is English, so only the saved choice can send "/" to Arabic.
    await page.goto('/');
    await expect(page).toHaveURL(/\/ar$/);
  });
});

test.describe('SEO essentials', () => {
  test('/en has a title, a description and an Arabic alternate', async ({ page }) => {
    await page.goto('/en');
    await expect(page).toHaveTitle(/UI&Me/);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /\S/);
    await expect(page.locator('link[rel="alternate"][hreflang="ar"]')).toHaveAttribute(
      'href',
      /\/ar$/,
    );
  });
});

test.describe('accessibility', () => {
  for (const path of ['/en', '/ar']) {
    test(`${path} has no serious or critical axe violations`, async ({ page }) => {
      await page.goto(path);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
        .analyze();

      const blocking = results.violations
        .filter((v) => v.impact === 'serious' || v.impact === 'critical')
        .map((v) => ({ rule: v.id, impact: v.impact, targets: v.nodes.map((n) => n.target) }));

      expect(blocking).toEqual([]);
    });
  }
});
