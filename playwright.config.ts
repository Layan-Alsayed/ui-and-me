import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;
// Next.js reads PORT too, so the web server below starts on the same port.
const port = Number(process.env.PORT ?? 3000);

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  reporter: isCI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${port}`,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    // CI tests the production build; locally the dev server is quicker to start.
    command: isCI ? 'npm run start' : 'npm run dev',
    url: `http://localhost:${port}/en`,
    reuseExistingServer: !isCI,
    timeout: 120_000,
  },
});
