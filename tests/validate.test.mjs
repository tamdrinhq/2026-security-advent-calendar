// Proves that the validator catches the mistakes it exists to catch: each case breaks
// a copy of the repository in one way and expects a matching complaint.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const skip = new Set(['.git', 'node_modules', 'test-results', 'playwright-report', '_site']);
let copy;

before(() => {
  copy = fs.mkdtempSync(path.join(os.tmpdir(), 'advent-'));
  fs.cpSync(root, copy, { recursive: true, filter: (src) => !skip.has(path.relative(root, src)) });
});
after(() => fs.rmSync(copy, { recursive: true, force: true }));

const validate = () => {
  const { status, stdout, stderr } = spawnSync(process.execPath, ['scripts/validate.mjs'], { cwd: copy, encoding: 'utf8' });
  return { status, output: stdout + stderr };
};

function rejects(name, file, change, complaint) {
  test(`rejects ${name}`, () => {
    const target = path.join(copy, file);
    const original = fs.readFileSync(target);
    try {
      const text = original.toString('utf8');
      let changed;
      if (file.endsWith('.json')) {
        const data = JSON.parse(text);
        change(data);
        changed = JSON.stringify(data);
      } else {
        changed = change(text);
      }
      assert.notEqual(changed, text, 'the test did not change anything');
      fs.writeFileSync(target, changed);
      const { status, output } = validate();
      assert.equal(status, 1);
      assert.match(output, complaint);
    } finally {
      fs.writeFileSync(target, original);
    }
  });
}

const openDoor = (cal) => cal.days.find((d) => d.status === 'openable');
const cal = 'data/incidents.json';
const med = 'data/media-2026.json';
const linked = (m) => m.entries.find((e) => e.relatedDay);

test('accepts the repository as it stands', () => {
  const { status, output } = validate();
  assert.equal(status, 0, output);
});

rejects('a homepage as a source', cal, (c) => { openDoor(c).sources[0].url = 'https://www.oaic.gov.au/'; }, /cites a homepage/);
rejects('a news index as a source', med, (m) => { m.entries[0].articles[0].url = 'https://www.abc.net.au/news'; }, /cites a homepage/);
rejects('an insecure source link', cal, (c) => { openDoor(c).sources[0].url = 'http://example.com/story'; }, /invalid source URL/);
rejects('a door whose story is about another date', cal, (c) => { const d = openDoor(c); d.story = d.story.replace(`${d.day} December 2026`, '31 December 2026'); }, /story does not mention its own date/);
rejects('a door with a mismatched date', cal, (c) => { openDoor(c).dateLabel = '30 Dec 2026'; }, /dateLabel is/);
rejects('a source checked after the last update', cal, (c) => { openDoor(c).sources[0].verifiedDate = '2027-12-31'; }, /after the site's last update/);
rejects('a source without the date it was checked', cal, (c) => { delete openDoor(c).sources[0].verifiedDate; }, /has no verifiedDate/);
rejects('a missing day', cal, (c) => { c.days.pop(); }, /Expected 31 days/);
rejects('a media entry linked to the wrong door', med, (m) => { const e = linked(m); e.relatedDay = e.relatedDay === 2 ? 3 : 2; }, /but links to Day/);
rejects('a follow-up dated before its door', med, (m) => { const e = m.entries.find((x) => x.followUp); e.dateISO = '2026-12-02'; }, /but links to Day/);
rejects('a December entry the December filter would miss', med, (m) => { linked(m).period = 'h2-2026'; }, /has period/);
rejects('an open door with no archive entry', med, (m) => { m.entries = m.entries.filter((x) => x.relatedDay !== 13); }, /Day 13 has no Media Archives entry/);
rejects('a breach reported on a quiet-day postcard', cal, (c) => {
  const day = c.days.find((d) => d.day === 4);
  Object.assign(day, { status: 'postcard', greeting: 'x', body: 'x', postmark: 'x' });
}, /on a postcard day/);
rejects('an entry from another year', med, (m) => { m.entries[0].dateISO = '2025-12-22'; }, /outside 2026/);
rejects('a stale update date', cal, (c) => { c.meta.lastUpdated = '2026-12-01'; }, /out of date/);
rejects('a stale door count in the README', 'README.md', (t) => t.replace(/`\d+` incident days/, '`99` incident days'), /README\.md is out of date/);
rejects('a missing door picture', 'assets/fairy-art.js', (t) => t.replace('day-02.jpg', 'day-99.jpg'), /broken image/);
rejects('a picture nothing uses', 'assets/fairy-art.js', (t) => t.replace(/ {2}'kookaburra-sms'.*\n/, ''), /Unused image: assets\/medieval\/doors\/day-01\.jpg/);
rejects('a picture line no door uses', 'assets/fairy-art.js', (t) => t.replace("'kookaburra-sms'", "'nobody': 'assets/medieval/doors/day-01.jpg',\n  'kookaburra-sms'"), /maps "nobody", which no door/);
rejects('an archive entry out of order', med, (m) => { m.entries.push(m.entries.shift()); }, /out of order/);
rejects('a page without its security policy', '404.html', (t) => t.replace('Content-Security-Policy', 'x'), /missing its Content-Security-Policy/);
rejects('a missing font file', 'assets/styles.css', (t) => t.replace('fonts/cinzel-latin-700', 'fonts/missing'), /broken url/);
rejects('fonts loaded from Google', 'index.html', (t) => t.replace('</head>', '<link rel="stylesheet" href="https://fonts.googleapis.com/css2"></head>'), /self-hosted/);
rejects('a broken local link', 'index.html', (t) => t.replace('assets/og-image.jpg', 'x').replace('href="favicon.ico"', 'href="gone.ico"'), /broken local ref/);
rejects('an em dash in the copy', cal, (c) => { openDoor(c).tagline += ' \u2014 oops'; }, /em dash/);
