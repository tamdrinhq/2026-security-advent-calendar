import AxeBuilder from '@axe-core/playwright';
import { test, expect, calendar, wave, media, openDoors, postcards, incidents, sealed, openSite, goToHash } from './fixtures.mjs';

const dialog = (page) => page.locator('#dossier-dialog');
const toast = (page) => page.locator('#toast');
const firstIncident = incidents[0].day;
const lastOpen = calendar.meta.openThroughDay;

test.describe('content', () => {
  test('the calendar shows every door in the data', async ({ page }) => {
    await openSite(page);
    await expect(page.locator('[data-open]')).toHaveCount(openDoors.length);
    await expect(page.locator('[data-sealed]')).toHaveCount(sealed.length);
    await expect(page.locator('.door-slot.is-postcard')).toHaveCount(postcards.length);
  });

  test('every open door shows its own title, art and sources @layout', async ({ page }) => {
    await openSite(page);
    for (const door of openDoors) {
      await test.step(`Day ${door.day}`, async () => {
        await goToHash(page, `#day-${door.day}`);
        await expect(page.locator('#dossier-title')).toHaveText(door.status === 'postcard' ? door.greeting : door.title);
        await expect(page.locator('.dossier-sources a')).toHaveCount(door.sources?.length ?? 0);
        await expect.poll(() => page.locator('#dossier-body .door-vignette').evaluate((i) => i.naturalWidth), { timeout: 15_000 }).toBeGreaterThan(0);
        // Nothing spills sideways, and nothing covers any part of the close button
        const layout = await dialog(page).evaluate((d) => {
          const c = document.getElementById('dossier-close').getBoundingClientRect();
          const uncovered = [[0.15, 0.5], [0.5, 0.5], [0.5, 0.85], [0.2, 0.8]].every(([x, y]) =>
            document.elementFromPoint(c.x + c.width * x, c.y + c.height * y)?.id === 'dossier-close');
          // The postcard hides its overflow, so a cut-off edge never shows up as scrolling
          const card = d.querySelector('.postcard-sheet');
          return { fits: d.scrollWidth <= d.clientWidth, whole: !card || card.scrollWidth <= card.clientWidth, uncovered };
        });
        expect(layout).toEqual({ fits: true, whole: true, uncovered: true });
      });
    }
  });

  test('every 2026 Wave dossier opens from its link', async ({ page }) => {
    await openSite(page);
    for (const entry of wave.entries) {
      await goToHash(page, `#wave-${entry.id}`);
      await expect(page.locator('#dossier-title')).toHaveText(entry.title);
    }
  });

  test('every Media Archives button opens the door or dossier it names', async ({ page }) => {
    await openSite(page);
    await goToHash(page, '#archives');
    const titleOf = (e) => e.relatedDay ? calendar.days.find((d) => d.day === e.relatedDay).title : wave.entries.find((w) => w.id === e.relatedWaveId).title;
    // Click from inside the page: opening dozens of dossiers by hand is slow on CI's iPhone
    for (const [i, entry] of media.entries.entries()) {
      if (!entry.relatedDay && !entry.relatedWaveId) continue;
      await page.locator('.timeline-row').nth(i).locator('.open-door-chip').evaluate((b) => b.click());
      await expect(page.locator('#dossier-title')).toHaveText(titleOf(entry));
    }
  });

  test('no tab scrolls sideways and every image loads @layout', async ({ page }) => {
    await openSite(page);
    // The line above the title stays on one line wherever it fits by design
    if (page.viewportSize().width >= 390) expect((await page.locator('.title-eyebrow').boundingBox()).height).toBeLessThan(30);
    for (const tab of ['calendar', 'wave', 'archives', 'protect']) {
      await page.locator(`#tab-${tab}`).click();
      await expect(page.locator(`#panel-${tab}`)).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
      // Lazy images load as they are scrolled to, so walk down the page once
      const heights = await page.evaluate(() => [window.innerHeight, document.documentElement.scrollHeight]);
      for (let y = 0; y <= heights[1]; y += heights[0]) {
        // Lazy loading starts when a frame is drawn, so wait for real frames, not a fixed time
        await page.evaluate((top) => new Promise((done) => {
          window.scrollTo({ top, behavior: 'instant' });
          requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(done, 50)));
        }), y);
      }
      await expect.poll(() => page.locator(`#panel-${tab} img, .corner-art`).evaluateAll((all) =>
        all.filter((i) => !(i.complete && i.naturalWidth)).map((i) => i.getAttribute('src'))), { timeout: 10_000 }).toEqual([]);
    }
  });

  test('the constellation never covers the title box', async ({ page, isMobile }) => {
    test.skip(isMobile, 'covered by the phone layouts');
    await openSite(page);
    for (const width of [700, 961, 1024, 1366, 1600, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      // Measured in one go, and retried, because the page may still be settling after the resize
      await expect.poll(() => page.evaluate(() => {
        const bottom = document.querySelector('[data-star="alpha"] .star-shape').getBoundingClientRect().bottom;
        return document.querySelector('.title-banner').getBoundingClientRect().top - bottom;
      }), `gap at ${width}px`).toBeGreaterThanOrEqual(0);
    }
  });

  test('a failed data download shows a message instead of a blank page', async ({ page }) => {
    await page.route('**/data/incidents.json', (route) => route.fulfill({ status: 200, contentType: 'application/json', body: 'not json' }));
    await page.goto('./');
    await expect(page.locator('#calendar-grid')).toContainText('Could not load data');
    await page.locator('#tab-archives').click();
    await expect(page.locator('#timeline-list')).toContainText('Could not load data');
  });
});

test.describe('links and dates', () => {
  test('a pasted link works while the calendar is already open', async ({ page }) => {
    await openSite(page);
    await goToHash(page, `#day-${firstIncident}`);
    await expect(dialog(page)).toBeVisible();
    await goToHash(page, '#archives');
    await expect(dialog(page)).toBeHidden();
    await expect(page.locator('#tab-archives')).toHaveAttribute('aria-selected', 'true');
  });

  test('Back closes a door instead of leaving the site, and only ever takes one press', async ({ page }) => {
    await openSite(page, '#archives');
    await page.locator('#timeline-list [data-jump-day]').first().click();
    await expect(dialog(page)).toBeVisible();
    await page.locator('#prev-day').click();
    await page.goBack();
    await expect(dialog(page)).toBeHidden();
    await expect(page.locator('#panel-archives')).toBeVisible();
    // Doors closed by their own button leave a single entry behind, however many are opened
    const before = await page.evaluate(() => history.length);
    for (let i = 0; i < 3; i++) {
      await page.locator('#tab-calendar').click();
      await page.locator('#latest-door').click();
      await page.locator('#dossier-close').click();
    }
    expect(await page.evaluate(() => history.length)).toBe(before);
  });

  test('the shortcut under the counter opens the newest door', async ({ page }) => {
    await openSite(page);
    await expect(page.locator('#latest-door')).toContainText(`Day ${lastOpen}`);
    await page.locator('#latest-door').click();
    await expect(page).toHaveURL(new RegExp(`#day-${lastOpen}$`));
    await page.keyboard.press('Escape');
    await expect(page.locator('#latest-door')).toBeFocused();
  });

  test('a link that opens nothing never leaves the previous door on screen', async ({ page }) => {
    await openSite(page);
    for (const hash of [...sealed.slice(0, 1).map((d) => `#day-${d.day}`), '#day-99', '#wave-nothing']) {
      await goToHash(page, `#day-${firstIncident}`);
      await expect(dialog(page)).toBeVisible();
      await goToHash(page, hash);
      await expect(dialog(page)).toBeHidden();
    }
  });

  test('copied links leave out tracking codes', async ({ page, browserName }) => {
    test.skip(browserName !== 'chromium', 'only Chromium lets a test read the clipboard');
    await page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
    await page.goto(`./?fbclid=abc123#day-${firstIncident}`);
    await page.locator('#copy-day').click();
    await expect(toast(page)).toContainText('Copied');
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    expect(copied).not.toContain('fbclid');
    expect(copied).toMatch(new RegExp(`/2026-security-advent-calendar/#day-${firstIncident}$`));
  });

  test('sealed doors never promise a date that has passed', async ({ page }) => {
    test.skip(sealed.length === 0, 'every door is open');
    const { day, sealNote } = sealed[0];
    const label = page.locator(`[data-slot="${day}"] .seal-date`);
    // Sydney is 11 hours ahead of UTC in December: check one minute either side of its midnight
    await page.clock.setFixedTime(new Date(Date.UTC(2026, 11, day - 1, 12, 59)));
    await openSite(page, `#day-${day}`);
    await expect(label).toHaveText(`Sealed until ${day} Dec`);
    await expect(toast(page)).toHaveText(sealNote);
    await expect(dialog(page)).toBeHidden();

    await page.clock.setFixedTime(new Date(Date.UTC(2026, 11, day - 1, 13, 1)));
    await page.reload();
    await expect(label).toHaveText('Opening soon');
    await expect(toast(page)).toContainText('still at the scribe’s desk');
  });

  test('the newest door is only called Today on its own date', async ({ page }) => {
    const badge = page.locator(`[data-slot="${lastOpen}"] .door-state-dot`);
    await page.clock.setFixedTime(new Date(Date.UTC(2026, 11, lastOpen, 1)));
    await openSite(page);
    await expect(badge).toContainText('Today');
    await page.clock.setFixedTime(new Date(Date.UTC(2027, 0, 5)));
    await page.reload();
    await expect(badge).toContainText('Latest');
  });

  test('unknown addresses get a styled 404 at any depth', async ({ page }) => {
    const response = await page.goto('./some/old/link');
    expect(response.status()).toBe(404);
    await expect(page.locator('body')).toHaveCSS('font-family', /Plus Jakarta Sans/);
    await page.getByRole('link', { name: /Return to the Advent Calendar/ }).click();
    await expect(page.locator('.door-slot')).toHaveCount(31);
  });
});

test.describe('dialog and keyboard', () => {
  test('messages appear above an open door', async ({ page }) => {
    await openSite(page, `#day-${firstIncident}`);
    await page.locator('#copy-day').click();
    await expect(toast(page)).toHaveClass(/is-visible/);
    const onTop = await toast(page).evaluate((t) => {
      t.style.pointerEvents = 'auto';
      const r = t.getBoundingClientRect();
      return t.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2));
    });
    expect(onTop).toBe(true);
  });

  test('focus stays on the same button between doors and returns on close', async ({ page }) => {
    const [from] = openDoors.filter((d) => d.day < lastOpen - 1);
    await openSite(page);
    await page.locator(`[data-open="${from.day}"]`).click();
    await page.locator('#next-day').click();
    await expect(page.locator('#next-day')).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(dialog(page)).toBeHidden();
    await expect(page.locator(`[data-open="${from.day + 1}"]`)).toBeFocused();
    expect(new URL(page.url()).hash).toBe('#calendar');
  });

  test('Escape closes a door every time, however fast it is reopened', async ({ page }) => {
    await openSite(page);
    // The close event arrives late: a door reopened in the same instant must stay open
    await page.evaluate((day) => {
      const press = () => document.querySelector(`[data-open="${day}"]`).click();
      press();
      document.getElementById('dossier-close').click();
      press();
    }, firstIncident);
    await page.waitForTimeout(200);
    await expect(dialog(page)).toBeVisible();
    await page.keyboard.press('Escape');
    for (let i = 0; i < 3; i++) {
      await page.locator(`[data-open="${firstIncident}"]`).press('Enter');
      await expect(dialog(page)).toBeVisible();
      await page.keyboard.press('Escape');
      await expect(dialog(page)).toBeHidden();
    }
  });

  test('left and right arrows move between doors, but not while typing', async ({ page }) => {
    await openSite(page, '#day-2');
    // Alt+Left is the browser's own Back shortcut
    await page.evaluate(() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', altKey: true, bubbles: true })));
    await expect(page).toHaveURL(/#day-2$/);
    await page.keyboard.press('ArrowLeft');
    await expect(page).toHaveURL(/#day-1$/);
    test.skip(!postcards.some((d) => d.day === 1), 'Day 1 is no longer a postcard');
    await page.getByLabel('Postcard recipient').fill('Mum');
    await page.keyboard.press('ArrowRight');
    await expect(page).toHaveURL(/#day-1$/);
  });

  test('tabs follow the arrow, Home and End keys', async ({ page }) => {
    await openSite(page);
    await page.locator('#tab-calendar').focus();
    for (const [key, tab] of [['ArrowRight', 'wave'], ['End', 'protect'], ['ArrowRight', 'calendar'], ['ArrowLeft', 'protect'], ['Home', 'calendar']]) {
      await page.keyboard.press(key);
      await expect(page.locator(`#tab-${tab}`)).toBeFocused();
      await expect(page.locator(`#panel-${tab}`)).toBeVisible();
    }
  });
});

test.describe('media archives', () => {
  test('filters, search and links back to doors work', async ({ page }) => {
    await openSite(page, '#archives');
    const rows = page.locator('.timeline-row');
    await expect(rows).toHaveCount(media.entries.length);
    for (const category of ['breach', 'outage', 'regulator']) {
      await page.locator(`[data-filter="${category}"]`).click();
      const expected = media.entries.filter((e) => e.category === category).length;
      await expect(rows).toHaveCount(expected);
      await expect(page.locator('#archive-count')).toHaveText(`Showing ${expected} of ${media.entries.length}`);
    }
    await page.locator('[data-filter="all"]').click();
    const search = page.locator('#archive-search');
    await search.fill('triple zero');
    await expect(rows).toHaveCount(1);
    await search.fill('<b>nothing</b>');
    await expect(page.locator('.archive-empty')).toContainText('<b>nothing</b>');
    await search.fill('password123');
    await expect(toast(page)).toContainText('kookaburra');
    await search.fill('');
    const linked = media.entries.find((e) => e.relatedDay);
    await page.locator('#timeline-list [data-jump-day]').first().click();
    await expect(page.locator('#dossier-title')).toHaveText(calendar.days[linked.relatedDay - 1].title);
  });
});

test.describe('printing', () => {
  test.skip(({ browserName }) => browserName !== 'chromium', 'only Chromium can save a PDF');

  // Page count and size straight from the PDF that Chromium would send to a printer
  const print = async (page) => {
    const pdf = (await page.pdf({ preferCSSPageSize: true, printBackground: true })).toString('latin1');
    const sizes = [...pdf.matchAll(/\/MediaBox\s*\[\s*0 0 ([\d.]+) ([\d.]+)\s*\]/g)].map((m) => [Math.round(m[1]), Math.round(m[2])]);
    return { sizes, pages: [...pdf.matchAll(/\/Type\s*\/Page\b(?!s)/g)].length };
  };

  for (const { day } of postcards) {
    test(`the Day ${day} postcard prints on one 6x4 sheet`, async ({ page }) => {
      await openSite(page, `#day-${day}`);
      const { sizes, pages } = await print(page);
      expect(pages).toBe(1);
      expect(sizes).toEqual([[432, 288]]);
    });
  }

  test('other pages print on normal paper and are not blank', async ({ page }) => {
    // Opening then leaving a postcard must not leave its paper size behind
    await openSite(page, postcards.length ? `#day-${postcards[0].day}` : '');
    await goToHash(page, `#day-${firstIncident}`);
    await expect(page.locator('#dossier-title')).toHaveText(incidents[0].title);
    expect((await print(page)).sizes[0]).toEqual([612, 792]);
    await page.emulateMedia({ media: 'print' });
    await expect(page.locator('.dossier-story')).toBeVisible();
    await expect(page.locator('.folio-frame')).toBeHidden();
    await goToHash(page, '#archives');
    await expect(page.locator('.timeline-row').first()).toBeVisible();
    await expect(page.locator('.timeline-row').last()).toHaveCSS('opacity', '1');
  });
});

test.describe('phones', () => {
  test.skip(({ isMobile }) => !isMobile, 'phones only');

  test('everything tappable is big enough and typing never zooms the page @layout', async ({ page }) => {
    await openSite(page);
    // The five stars are a deliberate exception: they are drawn to the constellation's shape
    const tooSmall = () => page.evaluate(() => {
      const root = document.querySelector('dialog[open]') ?? document;
      return [...root.querySelectorAll('button, a, input, summary')].filter((el) => {
        const r = el.getBoundingClientRect();
        return r.width > 0 && (r.width < 24 || r.height < 24 || (el.matches('input') && parseFloat(getComputedStyle(el).fontSize) < 16));
      }).map((el) => el.id || el.className || el.textContent.trim());
    });
    for (const view of ['#calendar', '#wave', '#archives', '#protect', `#day-${lastOpen}`, ...postcards.slice(0, 1).map((d) => `#day-${d.day}`)]) {
      await goToHash(page, view);
      await expect.poll(tooSmall, view).toEqual([]);
    }
  });

  test('a long door scrolls with its close button in reach, and the page behind stays put @layout', async ({ page }) => {
    await openSite(page);
    for (const { day } of [incidents.at(-1), ...postcards.slice(0, 1)]) {
      await goToHash(page, `#day-${day}`);
      const box = await dialog(page).boundingBox();
      expect(box.y).toBeGreaterThanOrEqual(0);
      expect(box.y + box.height).toBeLessThanOrEqual(page.viewportSize().height);
      await dialog(page).evaluate((d) => { d.scrollTop = d.scrollHeight; });
      await expect(page.locator('#dossier-close')).toBeInViewport({ ratio: 1 });
      await expect(page.locator('#copy-day')).toBeInViewport({ ratio: 1 });
      await expect(page.locator('html')).toHaveCSS('overflow-y', 'hidden');
      // Button captions stay on one line
      for (const button of await page.locator('.dossier-footer button').all()) {
        expect((await button.boundingBox()).height).toBeLessThan(48);
      }
      await page.locator('#dossier-close').tap();
      await expect(dialog(page)).toBeHidden();
    }
  });

  test('doors, tabs and stars respond to taps', async ({ page }) => {
    await openSite(page);
    await page.locator(`[data-open="${firstIncident}"]`).tap();
    await expect(dialog(page)).toBeVisible();
    await page.locator('#next-day').tap();
    await expect(page).toHaveURL(new RegExp(`#day-${firstIncident + 1}$`));
    await page.locator('#dossier-close').tap();
    if (sealed.length) {
      await page.locator(`[data-sealed="${sealed[0].day}"]`).tap();
      await expect(toast(page)).toHaveClass(/is-visible/);
    }
    for (const star of await page.locator('.star-hit').all()) await star.tap();
    await expect(toast(page)).toContainText('Southern Cross aligned');
    await page.locator('#tab-wave').tap();
    await expect(page.locator('#panel-wave')).toBeVisible();
  });

  test('the first screen stays light for mobile data', async ({ page }) => {
    let bytes = 0;
    page.on('response', async (r) => { if (r.ok()) bytes += (await r.body().catch(() => '')).length; });
    await openSite(page);
    await page.waitForLoadState('networkidle');
    expect(bytes / 1024).toBeLessThan(2000);
  });
});

test.describe('motion and Easter eggs', () => {
  test('reduced motion leaves every door fully visible', async ({ page }) => {
    await openSite(page);
    await expect(page.locator('.door-slot').last()).toHaveCSS('opacity', '1');
    await expect(page.locator('#motes-canvas')).toBeHidden();
  });

  test('doors still swing open with motion on', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await openSite(page);
    await page.locator(`[data-open="${firstIncident}"]`).click();
    await expect(page.locator(`[data-slot="${firstIncident}"]`)).toHaveClass(/is-swinging/);
    await expect(dialog(page)).toBeVisible();
  });

  test('the breach counter always settles on the number in the data', async ({ page }) => {
    await openSite(page);
    const digits = String(calendar.meta.daysSinceLastMajorBreach).padStart(2, '0');
    await expect(page.locator('.flap-group')).toHaveText(new RegExp(`^\\s*${digits[0]}\\s*${digits[1]}\\s*$`));
    for (let i = 0; i < 5; i++) await page.locator('#breach-plaque').click();
    await expect(toast(page)).toContainText('Still');
    await page.waitForTimeout(1200);
    await expect(page.locator('.flap-group')).toHaveText(new RegExp(`^\\s*${digits[0]}\\s*${digits[1]}\\s*$`));
  });

  test('the counter shows the number in the data as soon as the page loads', async ({ page }) => {
    const changed = structuredClone(calendar);
    changed.meta.daysSinceLastMajorBreach = 7;
    await page.route('**/data/incidents.json', (route) => route.fulfill({ json: changed }));
    await openSite(page);
    await expect(page.locator('.flap-group')).toHaveText(/^\s*0\s*7\s*$/);
    await expect(page.locator('#breach-plaque')).toHaveAccessibleName(/Last Major Breach 0 ?7/);
  });

  test('egg 1: three clicks on the gilded T send a magpie across the screen', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'no-preference' });
    await openSite(page);
    const magpie = page.locator('#magpie-flyer');
    await expect(magpie).toBeHidden();
    for (let i = 0; i < 3; i++) await page.locator('#dropcap-t').click();
    await expect(toast(page)).toContainText('Swooped');
    await expect(magpie).toBeInViewport();
    await expect(magpie).toBeHidden({ timeout: 6000 });
  });

  // Egg 2 (five clicks on the counter) is covered by the counter tests above,
  // and egg 3 (password123 in the archive search) by the media archives test.

  test('egg 4: lighting all five stars completes the Southern Cross', async ({ page }) => {
    await openSite(page);
    const stars = page.locator('.star-btn');
    await stars.nth(0).press('Enter');
    await expect(toast(page)).toContainText('1 of 5');
    for (let i = 1; i < 5; i++) await stars.nth(i).locator('.star-hit').click();
    await expect(toast(page)).toContainText('Southern Cross aligned');
    await expect(page.locator('#southern-cross-layer')).toHaveClass(/is-complete/);
  });

  test('egg 5: the possum peeks, gives advice, and cannot be tabbed to while hidden', async ({ page, isMobile }) => {
    await page.clock.install();
    await openSite(page);
    const possum = page.locator('#peeking-possum');
    await expect(possum).not.toBeInViewport();
    await expect(possum).toHaveAttribute('tabindex', '-1');
    await page.clock.runFor(14_500);
    await expect(possum).toBeInViewport({ ratio: 0.5 });
    await expect(possum).toHaveAttribute('tabindex', '0');
    await (isMobile ? possum.tap() : possum.click());
    await expect(toast(page)).toContainText('Possum counsel');
    if (!isMobile) await page.mouse.move(600, 10);
    await expect(possum).not.toBeInViewport();
    await expect(possum).toHaveAttribute('tabindex', '-1');
    // It comes back 42 seconds after the page loaded
    await page.clock.runFor(28_500);
    await expect(possum).toBeInViewport({ ratio: 0.5 });
  });

  test('egg 6: the console greets the curious', async ({ page }) => {
    const greeting = page.waitForEvent('console', (m) => m.text().includes('Honorary Magpie Hygiene Badge'));
    await openSite(page);
    await greeting;
  });
});

test.describe('accessibility', () => {
  const failures = async (page) => {
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
    return violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).slice(0, 5).join(', ')}`);
  };

  test('no WCAG A or AA failures on the 404 page', async ({ page }) => {
    await page.goto('./missing');
    expect(await failures(page)).toEqual([]);
  });

  test('screen readers hear the title as written', async ({ page }) => {
    await openSite(page);
    await expect(page.getByRole('heading', { level: 1 })).toHaveAccessibleName(/^The\s+2026 Australian\s+Security Advent Calendar$/);
  });

  for (const view of ['', '#wave', '#archives', '#protect', `#day-${firstIncident}`, ...(postcards.length ? [`#day-${postcards[0].day}`] : [])]) {
    test(`no WCAG A or AA failures on ${view || 'the calendar'}`, async ({ page }) => {
      await openSite(page, view);
      if (view.startsWith('#day')) await expect(dialog(page)).toBeVisible();
      expect(await failures(page)).toEqual([]);
    });
  }
});
