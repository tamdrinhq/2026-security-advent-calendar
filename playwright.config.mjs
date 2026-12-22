import { defineConfig, devices } from '@playwright/test';

// Same sub-folder as GitHub Pages, so path mistakes show up here too
const baseURL = 'http://127.0.0.1:4173/2026-security-advent-calendar/';

export default defineConfig({
  testDir: 'tests',
  testMatch: '*.spec.mjs',
  timeout: 90_000, // WebKit is slow on GitHub's machines, and the door tests grow until day 31
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: { baseURL, contextOptions: { reducedMotion: 'reduce' }, trace: 'retain-on-failure' },
  projects: [
    // WebKit is the engine behind every iPhone browser
    { name: 'iphone', use: { ...devices['iPhone 15'] } },
    { name: 'android', use: { ...devices['Pixel 7'] } },
    { name: 'desktop', use: { viewport: { width: 1366, height: 900 } } },
    // Layout checks only: the narrowest phone, and one held sideways
    { name: 'small-phone', grep: /@layout/, use: { ...devices['Pixel 7'], viewport: { width: 320, height: 568 } } },
    { name: 'sideways', grep: /@layout/, use: { ...devices['Pixel 7 landscape'] } }
  ],
  webServer: { command: 'node tests/serve.mjs', url: baseURL, reuseExistingServer: !process.env.CI }
});
