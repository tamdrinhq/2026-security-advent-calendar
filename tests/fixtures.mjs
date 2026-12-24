import fs from 'node:fs';
import { test as base, expect } from '@playwright/test';

const read = (name) => JSON.parse(fs.readFileSync(new URL(`../data/${name}.json`, import.meta.url), 'utf8'));
export const calendar = read('incidents');
export const wave = read('wave-2026');
export const media = read('media-2026');

export const openDoors = calendar.days.filter((d) => d.status !== 'sealed');
export const postcards = calendar.days.filter((d) => d.status === 'postcard');
export const incidents = calendar.days.filter((d) => d.status === 'openable');
export const sealed = calendar.days.filter((d) => d.status === 'sealed');

const ANALYTICS = 'https://static.cloudflareinsights.com/';

export const test = base.extend({
  // Every test fails on a script error, a missing file or an unexpected outside request.
  // Analytics is blocked so test runs never count as visits.
  page: async ({ page, baseURL }, use) => {
    const problems = [];
    const origin = new URL(baseURL).origin;
    page.on('pageerror', (e) => problems.push(`script error: ${e.message}`));
    page.on('console', (m) => { if (m.text().includes('Content Security Policy')) problems.push(m.text()); });
    page.on('response', (r) => {
      if (r.status() >= 400 && !r.request().isNavigationRequest()) problems.push(`${r.status()} ${r.url()}`);
    });
    await page.route((url) => url.origin !== origin && url.protocol.startsWith('http'), (route) => {
      if (!route.request().url().startsWith(ANALYTICS)) problems.push(`outside request: ${route.request().url()}`);
      return route.abort();
    });
    await use(page);
    expect(problems).toEqual([]);
  }
});

export { expect };

export async function openSite(page, hash = '') {
  await page.goto(`./${hash}`);
  await expect(page.locator('.door-slot')).toHaveCount(31);
}

// Changes the address the way a pasted or clicked link does
export const goToHash = (page, hash) => page.evaluate((h) => { window.location.hash = h; }, hash);
