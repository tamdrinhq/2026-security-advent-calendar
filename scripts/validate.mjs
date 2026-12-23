import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];

const fail = (msg) => errors.push(msg);
const readText = (relPath) => fs.readFileSync(path.join(root, relPath), 'utf8');
const exists = (relPath) => fs.existsSync(path.join(root, relPath));

// 1. README.md line budget (<= 90 lines)
const readmeLines = readText('README.md').split(/\r?\n/).length;
if (readmeLines > 90) fail(`README.md has ${readmeLines} lines (must be <= 90)`);

// 2. Required hygiene & app files
for (const req of ['LICENSE', '.gitattributes', '.editorconfig', '.nojekyll', 'CONTRIBUTING.md', 'index.html', '404.html', 'favicon.ico', 'assets/og-image.jpg', 'assets/favicon-32x32.png', 'assets/favicon-16x16.png', 'assets/apple-touch-icon.png', 'assets/fairy-art.js', 'assets/app.js', 'assets/styles.css', 'assets/medieval/corner-tl.webp', 'assets/medieval/corner-tr.webp', 'assets/medieval/corner-bl.webp', 'assets/medieval/corner-br.webp', 'assets/medieval/doors/postcard-wombat.jpg', 'data/incidents.json', 'data/wave-2026.json', 'data/media-2026.json']) {
  if (!exists(req)) fail(`Missing required file: ${req}`);
}

// 2b. Verify medieval corner marginalia (> 10 KB) and 28 miniature JPEGs (> 5 KB)
for (const corner of ['assets/medieval/corner-tl.webp', 'assets/medieval/corner-tr.webp', 'assets/medieval/corner-bl.webp', 'assets/medieval/corner-br.webp']) {
  if (exists(corner)) {
    const sz = fs.statSync(path.join(root, corner)).size;
    if (sz <= 10000) fail(`${corner} is too small (${sz} bytes, expected > 10000)`);
  }
}
for (let i = 1; i <= 21; i++) {
  const rel = `assets/medieval/doors/day-${String(i).padStart(2, '0')}.jpg`;
  if (!exists(rel)) fail(`Missing medieval door miniature: ${rel}`);
  else {
    const sz = fs.statSync(path.join(root, rel)).size;
    if (sz <= 5000) fail(`${rel} is too small (${sz} bytes, expected > 5000)`);
  }
}
for (let i = 1; i <= 6; i++) {
  const rel = `assets/medieval/guide/plate-${i}.jpg`;
  if (!exists(rel)) fail(`Missing medieval guide miniature: ${rel}`);
  else {
    const sz = fs.statSync(path.join(root, rel)).size;
    if (sz <= 5000) fail(`${rel} is too small (${sz} bytes, expected > 5000)`);
  }
}
if (exists('assets/medieval/doors/postcard-wombat.jpg')) {
  const sz = fs.statSync(path.join(root, 'assets/medieval/doors/postcard-wombat.jpg')).size;
  if (sz <= 5000) fail(`assets/medieval/doors/postcard-wombat.jpg is too small (${sz} bytes, expected > 5000)`);
}
for (const customDoor of [
  'assets/medieval/doors/day-05-petsure.jpg',
  'assets/medieval/doors/day-06-quiet-hearth.jpg',
  'assets/medieval/doors/day-07-bendigo.jpg',
  'assets/medieval/doors/day-08-shutdown.jpg',
  'assets/medieval/doors/day-11-fake-it.jpg',
  'assets/medieval/doors/day-14-yotpo.jpg',
  'assets/medieval/doors/day-15-nsw-doors.jpg',
  'assets/medieval/doors/day-16-trolley-2027.jpg',
  'assets/medieval/doors/day-17-wardrobe.jpg',
  'assets/medieval/doors/day-18-kmart-thongs.jpg',
  'assets/medieval/doors/day-21-rolex-ikea.jpg',
  'assets/medieval/doors/day-22-national-cabinet.jpg',
  'assets/medieval/doors/sealed-standard.jpg',
  'assets/medieval/doors/sealed-christmas.jpg',
  'assets/medieval/doors/sealed-nye.jpg'
]) {
  if (!exists(customDoor)) fail(`Missing bespoke door miniature: ${customDoor}`);
  else {
    const sz = fs.statSync(path.join(root, customDoor)).size;
    if (sz <= 5000) fail(`${customDoor} is too small (${sz} bytes, expected > 5000)`);
  }
}
for (const egg of ['assets/medieval/eggs/magpie-swoop.webp', 'assets/medieval/eggs/possum-peek.webp']) {
  if (!exists(egg)) fail(`Missing medieval Easter egg sprite: ${egg}`);
  else {
    const sz = fs.statSync(path.join(root, egg)).size;
    if (sz <= 5000) fail(`${egg} is too small (${sz} bytes, expected > 5000)`);
  }
}

// 3. UI invariant checks requested by user
const indexHtml = readText('index.html');
const appJs = readText('assets/app.js');
if (!/data-tab="wave"[^>]*>[\s\S]*?The 2026 Wave[\s\S]*?<\/button>/.test(indexHtml)) fail('Tab must include "The 2026 Wave"');
if (!/data-tab="archives"[^>]*>[\s\S]*?Media Archives[\s\S]*?<\/button>/.test(indexHtml)) fail('Tab must be named "Media Archives"');
const searchMatch = indexHtml.match(/<input[^>]*id="archive-search"[^>]*>/);
if (!searchMatch) fail('Missing #archive-search input in index.html');
else if (/placeholder=/i.test(searchMatch[0])) fail('#archive-search must NOT have a placeholder attribute');
if (/Mark Ritual Done/i.test(appJs) || /Mark Ritual Done/i.test(indexHtml)) fail('Found forbidden "Mark Ritual Done" button text');
if (/island-egg-btn|Simulate ‘Island Australia’/i.test(appJs) || /island-egg-btn/i.test(indexHtml)) fail('Retired Day 1 simulate button must stay removed');
if (/Today’s printable postcard|pc-brand/i.test(appJs) || /Today’s printable postcard/i.test(readText('data/incidents.json'))) fail('Removed postcard footnote/brand text must stay absent');
if (!indexHtml.includes('class="share-bar"')) fail('index.html missing footer .share-bar');
if (!readText('404.html').includes('class="share-bar"')) fail('404.html missing footer .share-bar');

// 3b. Enforce zero em dashes across all user-facing text files
for (const tf of ['index.html', '404.html', 'assets/app.js', 'data/incidents.json', 'data/wave-2026.json', 'data/media-2026.json']) {
  const txt = readText(tf);
  const emCount = (txt.match(/—/g) || []).length;
  if (emCount > 0) fail(`${tf} contains ${emCount} em dash(es) (—)`);
}

// 4. Validate data/incidents.json (all 31 days of December 2026)
const artSrc = readText('assets/fairy-art.js');
const cal = JSON.parse(readText('data/incidents.json'));
if (!Array.isArray(cal.days) || cal.days.length !== 31) {
  fail(`Expected 31 days in data/incidents.json, found ${cal.days?.length}`);
} else {
  const seen = new Set();
  const validCategories = new Set(['breach', 'outage', 'privacy', 'scam']);
  for (const d of cal.days) {
    if (seen.has(d.day)) fail(`Duplicate day: ${d.day}`);
    seen.add(d.day);
    if (d.status === 'sealed') {
      if (!d.sealNote) fail(`Sealed day ${d.day} missing sealNote`);
      continue;
    }
    if (d.status === 'postcard') {
      for (const f of ['slug', 'title', 'tagline', 'iconId', 'greeting', 'body', 'postmark']) {
        if (!d[f]) fail(`Postcard day ${d.day} missing "${f}"`);
      }
      if (!artSrc.includes(`'${d.iconId}'`)) fail(`Postcard day ${d.day} iconId "${d.iconId}" missing in assets/fairy-art.js`);
      continue;
    }
    if (d.status !== 'openable') fail(`Day ${d.day} invalid status: ${d.status}`);
    for (const f of ['slug', 'title', 'entity', 'incidentDate', 'category', 'scale', 'tagline', 'witHeadline', 'story', 'rootCause', 'regulatorStatus', 'iconId', 'learningPoint', 'countermeasureTitle', 'countermeasureBody', 'sources']) {
      if (!d[f]) fail(`Day ${d.day} missing "${f}"`);
    }
    if (!validCategories.has(d.category)) fail(`Day ${d.day} invalid category: ${d.category}`);
    if (!artSrc.includes(`'${d.iconId}'`)) fail(`Day ${d.day} iconId "${d.iconId}" missing in assets/fairy-art.js`);
    for (const s of d.sources || []) {
      if (!s.url?.startsWith('https://')) fail(`Day ${d.day} invalid source URL: ${s.url}`);
      if (s.url.includes('vertexaisearch.cloud.google.com') || s.url.includes('grounding-api-redirect')) {
        fail(`Day ${d.day} forbidden redirect URL: ${s.url}`);
      }
    }
  }
  for (let i = 1; i <= 31; i++) {
    if (!seen.has(i)) fail(`Missing day ${i} in data/incidents.json`);
  }
}

// 4b. Validate data/wave-2026.json (strictly 2026)
const wave = JSON.parse(readText('data/wave-2026.json'));
if (!Array.isArray(wave.entries) || wave.entries.length === 0) {
  fail('data/wave-2026.json missing entries array');
} else {
  for (const w of wave.entries) {
    if (!String(w.dateLabel || '').includes('2026')) fail(`Wave entry "${w.id}" missing 2026 dateLabel: ${w.dateLabel}`);
    if (!artSrc.includes(`'${w.iconId}'`)) fail(`Wave entry "${w.id}" iconId "${w.iconId}" missing in assets/fairy-art.js`);
    for (const s of w.sources || []) {
      if (!s.url?.startsWith('https://')) fail(`Wave entry "${w.id}" invalid URL: ${s.url}`);
      if (s.url.includes('vertexaisearch.cloud.google.com') || s.url.includes('grounding-api-redirect')) {
        fail(`Wave entry "${w.id}" forbidden redirect URL: ${s.url}`);
      }
    }
  }
}

// 5. Validate data/media-2026.json (strictly 2026 calendar year)
const media = JSON.parse(readText('data/media-2026.json'));
if (!Array.isArray(media.entries) || media.entries.length === 0) {
  fail('data/media-2026.json missing entries array');
} else {
  for (const e of media.entries) {
    if (!String(e.dateISO || '').startsWith('2026-')) {
      fail(`Media entry "${e.id}" outside 2026: ${e.dateISO}`);
    }
    for (const a of e.articles || []) {
      if (!a.url?.startsWith('https://')) fail(`Media entry "${e.id}" invalid URL: ${a.url}`);
      if (a.url.includes('vertexaisearch.cloud.google.com') || a.url.includes('grounding-api-redirect')) {
        fail(`Media entry "${e.id}" forbidden redirect URL: ${a.url}`);
      }
    }
  }
}

// 5b. Citations must point at a specific page, not a homepage or a news index
const INDEX_PATHS = new Set(['', 'news', 'australia-news']);
const cited = [
  ...cal.days.flatMap((d) => (d.sources || []).map((s) => [`Day ${d.day}`, s.url])),
  ...wave.entries.flatMap((w) => (w.sources || []).map((s) => [`Wave "${w.id}"`, s.url])),
  ...media.entries.flatMap((e) => (e.articles || []).map((a) => [`Media "${e.id}"`, a.url]))
];
for (const [where, url] of cited) {
  if (URL.canParse(url) && INDEX_PATHS.has(new URL(url).pathname.replace(/^\/|\/$/g, ''))) {
    fail(`${where} cites a homepage or news index, not an article: ${url}`);
  }
}

// 5c. Dates and cross-links must agree between the three datasets
const openDays = new Map(cal.days.filter((d) => d.status !== 'sealed').map((d) => [d.day, d]));
const latestOpen = Math.max(...openDays.keys());
if (cal.meta.openThroughDay !== latestOpen) fail(`openThroughDay is ${cal.meta.openThroughDay} but the last open door is ${latestOpen}`);
for (const d of cal.days) {
  const label = `${d.day} Dec 2026`;
  if (d.dateLabel !== label) fail(`Day ${d.day} dateLabel is "${d.dateLabel}"`);
  if (d.status === 'sealed' && d.day < latestOpen) fail(`Day ${d.day} is sealed but a later door is open`);
  if (d.status !== 'openable') continue;
  if (d.incidentDate !== label) fail(`Day ${d.day} incidentDate is "${d.incidentDate}"`);
  if (!d.story.includes(`${d.day} December 2026`)) fail(`Day ${d.day} story does not mention its own date`);
}
for (const e of media.entries) {
  if (e.relatedDay && !openDays.has(e.relatedDay)) fail(`Media "${e.id}" links to unopened Day ${e.relatedDay}`);
  // A follow-up reports later news about an earlier door; everything else links to its own date
  const day = Number(e.dateISO.slice(8));
  if (e.relatedDay && (!e.dateISO.startsWith('2026-12-') || (e.followUp ? day <= e.relatedDay : day !== e.relatedDay))) fail(`Media "${e.id}" is dated ${e.dateISO} but links to Day ${e.relatedDay}`);
  // The December filter reads the period, so it has to agree with the date
  if (e.dateISO.startsWith('2026-12-') !== (e.period === 'dec2026')) fail(`Media "${e.id}" has period "${e.period}" but is dated ${e.dateISO}`);
  if (e.relatedWaveId && !wave.entries.some((w) => w.id === e.relatedWaveId)) fail(`Media "${e.id}" links to unknown Wave item ${e.relatedWaveId}`);
  // A quiet-day postcard cannot sit beside a breach reported for the same date
  if (e.dateISO.startsWith('2026-12-') && openDays.get(Number(e.dateISO.slice(8)))?.status === 'postcard') {
    fail(`Media "${e.id}" reports an incident on a postcard day`);
  }
}
for (const [day, door] of openDays) {
  if (door.status === 'openable' && !media.entries.some((e) => e.relatedDay === day && !e.followUp)) fail(`Day ${day} has no Media Archives entry`);
}
for (const w of wave.entries) {
  if (w.jumpToDay && !openDays.has(w.jumpToDay)) fail(`Wave "${w.id}" links to unopened Day ${w.jumpToDay}`);
}

// 5d. Counts and audit dates quoted in the docs must match the data
const count = (status) => cal.days.filter((d) => d.status === status).length;
const [incidents, postcards, sealed] = ['openable', 'postcard', 'sealed'].map(count);
const [ay, am, ad] = cal.meta.lastAudited.split('-').map(Number);
const auditDate = `${ad} ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][am - 1]} ${ay}`;
const quoted = {
  'README.md': [`\`${incidents}\` incident days`, `\`${postcards}\` printable`, `\`${sealed}\` wax-sealed`],
  'docs/sources-and-audit.md': [`\`${incidents}\` incident days`, `\`${postcards}\` printable`, `\`${sealed}\` wax-sealed`, `\`${wave.entries.length}\` major`, `\`${media.entries.length}\` strictly`, auditDate],
  'docs/architecture.md': [`${incidents} exact-date`, `${postcards} breach-free`, `${sealed} wax-sealed`],
  'docs/assets/calendar-overview-light.svg': [`${incidents} incidents, ${postcards} postcards`, `${sealed} sealed + ${wave.entries.length} Wave`],
  'docs/assets/calendar-overview-dark.svg': [`${incidents} incidents, ${postcards} postcards`, `${sealed} sealed + ${wave.entries.length} Wave`],
  'index.html': [`last checked ${auditDate}`]
};
for (const [file, phrases] of Object.entries(quoted)) {
  const txt = readText(file);
  for (const p of phrases) if (!txt.includes(p)) fail(`${file} is out of date: expected "${p}"`);
}

// 5e. Everything the CSS and artwork map load must exist, and nothing may call a font CDN
for (const m of readText('assets/styles.css').matchAll(/url\("([^"]+)"\)/g)) {
  if (!exists(`assets/${m[1]}`)) fail(`assets/styles.css broken url: ${m[1]}`);
}
for (const m of artSrc.matchAll(/assets\/medieval\/[\w/.-]+/g)) {
  const target = m[0].replace(/\.$/, '');
  if (/\.\w+$/.test(target) && !exists(target)) fail(`assets/fairy-art.js broken image: ${target}`);
}
for (const f of ['index.html', '404.html', 'assets/styles.css']) {
  if (/fonts\.(googleapis|gstatic)\.com/.test(readText(f))) fail(`${f} loads fonts from Google; they are self-hosted`);
}

// 6. Validate SVGs & paired Light/Dark viewBoxes
function checkSvg(relPath) {
  const txt = readText(relPath);
  if (!txt.includes('<svg') || !txt.includes('</svg>')) fail(`${relPath} missing <svg> root`);
  const badAmp = txt.match(/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/g);
  if (badAmp) fail(`${relPath} has ${badAmp.length} unescaped "&" character(s)`);
  const vb = txt.match(/viewBox="([^"]+)"/);
  if (!vb) fail(`${relPath} missing viewBox`);
  return vb ? vb[1] : null;
}

for (const dir of ['docs/assets']) {
  const files = fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith('.svg'));
  const vbs = new Map();
  for (const f of files) vbs.set(f, checkSvg(path.join(dir, f)));
  if (dir === 'docs/assets') {
    for (const f of files) {
      if (f.endsWith('-light.svg')) {
        const dark = f.replace('-light.svg', '-dark.svg');
        if (!vbs.has(dark)) fail(`Missing dark pair for ${f}`);
        else if (vbs.get(f) !== vbs.get(dark)) fail(`viewBox mismatch: ${f} vs ${dark}`);
      }
    }
  }
}

// 7. Relative links & asset checks
function checkRefs(relFile, patterns) {
  // <base> names the deployed folder, not a file in this repository
  const txt = readText(relFile).replace(/<base [^>]*>/g, '');
  const baseDir = path.dirname(path.join(root, relFile));
  for (const re of patterns) {
    for (const m of txt.matchAll(re)) {
      const target = m[1].split('#')[0].split('?')[0].trim();
      if (!target || /^(https?:|mailto:|data:)/.test(target)) continue;
      const resolved = target === './' ? path.join(baseDir, 'index.html') : path.resolve(baseDir, target);
      if (!fs.existsSync(resolved)) fail(`${relFile} broken local ref: ${target}`);
    }
  }
}

for (const mf of ['README.md', 'CONTRIBUTING.md', 'docs/sources-and-audit.md', 'docs/architecture.md']) {
  if (exists(mf)) checkRefs(mf, [/\]\(([^)]+)\)/g, /src="([^"]+)"/g, /srcset="([^"]+)"/g]);
}
for (const hf of ['index.html', '404.html']) {
  if (exists(hf)) checkRefs(hf, [/href="([^"]+)"/g, /src="([^"]+)"/g]);
}

if (errors.length > 0) {
  console.error(`Validation FAILED (${errors.length} error(s)):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log('Validation PASSED!');
console.log(`  - README.md: ${readmeLines} lines (<= 90)`);
console.log(`  - Advent calendar: ${cal.days.length} days (${incidents} incident, ${postcards} postcard, ${sealed} wax-sealed)`);
console.log(`  - The 2026 Wave: ${wave.entries.length} strictly-2026 entries`);
console.log(`  - Media Archives: ${media.entries.length} strictly-2026 entries (no search placeholder)`);
console.log(`  - Protect Yourself: informational only (zero ritual buttons)`);
console.log(`  - Citations: ${cited.length} links, all to specific pages`);
console.log(`  - SVGs, clean HTTPS URLs & local links: OK`);
