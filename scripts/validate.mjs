// Checks the data, the citations, the artwork and the numbers quoted in the docs.
// Needs nothing installed: node scripts/validate.mjs
// Every problem is collected first, so one run lists them all.
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];
const fail = (msg) => errors.push(msg);
const readText = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const readJson = (file) => JSON.parse(readText(file));
const exists = (file) => fs.existsSync(path.join(root, file));

const calendar = readJson('data/incidents.json');
const wave = readJson('data/wave-2026.json');
const media = readJson('data/media-2026.json');
const artSource = readText('assets/fairy-art.js');
const pages = { 'index.html': readText('index.html'), '404.html': readText('404.html') };
const appSource = readText('assets/app.js');

/* ---------- Files the site cannot do without ---------- */
// Artwork, fonts and links are checked where they are used, further down
for (const file of ['LICENSE', '.nojekyll', 'assets/og-image.jpg', 'assets/apple-touch-icon.png']) {
  if (!exists(file)) fail(`Missing required file: ${file}`);
}
const readmeLines = readText('README.md').split('\n').length;
if (readmeLines > 90) fail(`README.md has ${readmeLines} lines (must be <= 90)`);

/* ---------- Page rules agreed for the design ---------- */
for (const [tab, name] of [['wave', 'The 2026 Wave'], ['archives', 'Media Archives']]) {
  if (!new RegExp(`data-tab="${tab}"[^>]*>(?:(?!</button>)[\\s\\S])*${name}`).test(pages['index.html'])) fail(`The ${tab} tab must be named "${name}"`);
}
const search = pages['index.html'].match(/<input[^>]*id="archive-search"[^>]*>/)?.[0];
if (!search) fail('index.html is missing #archive-search');
else if (/placeholder=/i.test(search)) fail('#archive-search must not have a placeholder');
for (const [file, html] of Object.entries(pages)) {
  if (!html.includes('class="share-bar"')) fail(`${file} is missing the footer share bar`);
  if (!html.includes('http-equiv="Content-Security-Policy"')) fail(`${file} is missing its Content-Security-Policy`);
}
// Features that were removed on purpose
for (const retired of [/Mark Ritual Done/i, /island-egg-btn/i, /Today’s printable postcard/i, /pc-brand/i]) {
  if (retired.test(pages['index.html'] + appSource + readText('data/incidents.json'))) fail(`Retired feature is back: ${retired.source}`);
}
for (const file of ['index.html', '404.html', 'assets/app.js', 'data/incidents.json', 'data/wave-2026.json', 'data/media-2026.json']) {
  if (readText(file).includes('—')) fail(`${file} contains an em dash`);
}

/* ---------- Entries: required fields ---------- */
const CATEGORIES = new Set(['breach', 'outage', 'privacy', 'scam']);
const DOSSIER_FIELDS = ['title', 'entity', 'category', 'scale', 'witHeadline', 'story', 'rootCause', 'regulatorStatus', 'iconId', 'learningPoint', 'countermeasureTitle', 'countermeasureBody', 'sources'];
const FIELDS = {
  sealed: ['sealNote'],
  postcard: ['title', 'tagline', 'iconId', 'greeting', 'body', 'postmark'],
  openable: ['tagline', ...DOSSIER_FIELDS]
};

function requireFields(where, item, fields) {
  for (const field of fields) if (!item[field] || item[field].length === 0) fail(`${where} missing "${field}"`);
}
function checkDossier(where, item) {
  if (item.category && !CATEGORIES.has(item.category)) fail(`${where} invalid category: ${item.category}`);
  // The dossier prints this date, so every source needs one
  for (const s of item.sources ?? []) {
    // Stories are strictly 2026, but their sources can still be rechecked after the year ends
    if (!/^202[67]-\d\d-\d\d$/.test(s.verifiedDate)) fail(`${where} source "${s.label}" has no verifiedDate`);
    else if (s.verifiedDate > calendar.meta.lastUpdated) fail(`${where} source "${s.label}" was checked after the site's last update`);
  }
}
function checkIcon(where, item) {
  if (item.iconId && !artSource.includes(`'${item.iconId}'`)) fail(`${where} iconId "${item.iconId}" missing in assets/fairy-art.js`);
}

/* ---------- The calendar: one entry per day, in order ---------- */
if (calendar.days.length !== 31) fail(`Expected 31 days in data/incidents.json, found ${calendar.days.length}`);
const openDays = new Map(calendar.days.filter((d) => d.status !== 'sealed').map((d) => [d.day, d]));
const latestOpen = Math.max(...openDays.keys());
if (calendar.meta.openThroughDay !== latestOpen) fail(`openThroughDay is ${calendar.meta.openThroughDay} but the last open door is ${latestOpen}`);

calendar.days.forEach((d, i) => {
  const where = `Day ${d.day}`;
  if (d.day !== i + 1) fail(`${where} is where Day ${i + 1} should be`);
  if (d.dateLabel !== `${d.day} Dec 2026`) fail(`${where} dateLabel is "${d.dateLabel}"`);
  if (!FIELDS[d.status]) { fail(`${where} invalid status: ${d.status}`); return; }
  requireFields(where, d, FIELDS[d.status]);
  checkIcon(where, d);
  if (d.status === 'sealed' && d.day < latestOpen) fail(`${where} is sealed but a later door is open`);
  if (d.status !== 'openable') return;
  checkDossier(where, d);
  if (!d.story?.includes(`${d.day} December 2026`)) fail(`${where} story does not mention its own date`);
  if (!media.entries.some((e) => e.relatedDay === d.day && !e.followUp)) fail(`${where} has no Media Archives entry`);
});

/* ---------- The 2026 Wave ---------- */
for (const w of wave.entries) {
  const where = `Wave "${w.id}"`;
  requireFields(where, w, DOSSIER_FIELDS);
  checkDossier(where, w);
  checkIcon(where, w);
  if (!w.dateLabel?.includes('2026')) fail(`${where} dateLabel is not in 2026: ${w.dateLabel}`);
  if (w.jumpToDay && !openDays.has(w.jumpToDay)) fail(`${where} links to unopened Day ${w.jumpToDay}`);
}

/* ---------- Media Archives: dates and links to the other two files ---------- */
for (const e of media.entries) {
  const where = `Media "${e.id}"`;
  requireFields(where, e, ['dateDisplay', 'badgeLabel', 'headline', 'summary', 'affected', 'articles']);
  if (!e.dateISO.startsWith('2026-')) fail(`${where} outside 2026: ${e.dateISO}`);
  const isDecember = e.dateISO.startsWith('2026-12-');
  const day = Number(e.dateISO.slice(8));
  // The December filter reads the period, so it has to agree with the date
  if (isDecember !== (e.period === 'dec2026')) fail(`${where} has period "${e.period}" but is dated ${e.dateISO}`);
  // A quiet-day postcard cannot sit beside something reported for the same date
  if (isDecember && openDays.get(day)?.status === 'postcard') fail(`${where} reports an incident on a postcard day`);
  if (e.relatedWaveId && !wave.entries.some((w) => w.id === e.relatedWaveId)) fail(`${where} links to unknown Wave item ${e.relatedWaveId}`);
  if (!e.relatedDay) continue;
  if (!openDays.has(e.relatedDay)) fail(`${where} links to unopened Day ${e.relatedDay}`);
  // A follow-up reports later news about an earlier door; everything else links to its own date
  const datesAgree = e.followUp ? day > e.relatedDay : day === e.relatedDay;
  if (!isDecember || !datesAgree) fail(`${where} is dated ${e.dateISO} but links to Day ${e.relatedDay}`);
}
media.entries.forEach((e, i) => {
  if (i && e.dateISO > media.entries[i - 1].dateISO) fail(`Media "${e.id}" is out of order: newest goes first`);
});

/* ---------- Citations: secure, direct, and to a specific page ---------- */
const INDEX_PATHS = new Set(['', 'news', 'australia-news']);
const cited = [
  ...calendar.days.flatMap((d) => (d.sources ?? []).map((s) => [`Day ${d.day}`, s.url])),
  ...wave.entries.flatMap((w) => (w.sources ?? []).map((s) => [`Wave "${w.id}"`, s.url])),
  ...media.entries.flatMap((e) => (e.articles ?? []).map((a) => [`Media "${e.id}"`, a.url]))
];
for (const [where, url] of cited) {
  if (!URL.canParse(url) || !url.startsWith('https://')) { fail(`${where} invalid source URL: ${url}`); continue; }
  if (/vertexaisearch\.cloud\.google\.com|grounding-api-redirect/.test(url)) fail(`${where} cites a redirect, not the page itself: ${url}`);
  if (INDEX_PATHS.has(new URL(url).pathname.replace(/^\/|\/$/g, ''))) fail(`${where} cites a homepage or news index, not an article: ${url}`);
}

/* ---------- Artwork and fonts: nothing broken, nothing left over ---------- */
const code = artSource + appSource + Object.values(pages).join('');
for (const [, file] of artSource.matchAll(/["'](assets\/medieval\/[^"']+)["']/g)) {
  if (!exists(file)) fail(`assets/fairy-art.js broken image: ${file}`);
}
for (const file of fs.readdirSync(path.join(root, 'assets/medieval'), { recursive: true, withFileTypes: true })) {
  if (!file.isFile()) continue;
  const rel = path.relative(root, path.join(file.parentPath, file.name)).replaceAll('\\', '/');
  if (!code.includes(rel)) fail(`Unused image: ${rel}`);
}
const css = readText('assets/styles.css');
for (const [, url] of css.matchAll(/url\("([^"]+)"\)/g)) {
  if (!exists(`assets/${url}`)) fail(`assets/styles.css broken url: ${url}`);
}
for (const font of fs.readdirSync(path.join(root, 'assets/fonts')).filter((f) => f.endsWith('.woff2'))) {
  if (!css.includes(font)) fail(`Unused font: assets/fonts/${font}`);
}
if (/fonts\.(googleapis|gstatic)\.com/.test(css + Object.values(pages).join(''))) fail('Fonts must be self-hosted, not loaded from Google');

/* ---------- Counts and dates quoted in the docs ---------- */
const count = (status) => calendar.days.filter((d) => d.status === status).length;
const [incidents, postcards, sealed] = ['openable', 'postcard', 'sealed'].map(count);
const updated = calendar.meta.lastUpdated;
for (const other of [wave, media]) if (other.meta.lastUpdated !== updated) fail(`lastUpdated differs: ${other.meta.title} says ${other.meta.lastUpdated}, the calendar says ${updated}`);
const formatDate = (month) => new Intl.DateTimeFormat('en-AU', { day: 'numeric', month, year: 'numeric', timeZone: 'UTC' }).format(new Date(`${updated}T00:00:00Z`));
const overview = [`${incidents} incidents, ${postcards} postcards`, `${sealed} sealed + ${wave.entries.length} Wave`, `updated ${formatDate('short')}`];
const quoted = {
  'README.md': [`\`${incidents}\` incident days`, `\`${postcards}\` printable`, `\`${sealed}\` wax-sealed`],
  'docs/sources-and-audit.md': [`\`${incidents}\` incident days`, `\`${postcards}\` printable`, `\`${sealed}\` wax-sealed`, `\`${wave.entries.length}\` major`, `\`${media.entries.length}\` strictly`, formatDate('long')],
  'docs/assets/calendar-overview-light.svg': overview,
  'docs/assets/calendar-overview-dark.svg': overview,
  'index.html': [`last updated ${formatDate('long')}`]
};
for (const [file, phrases] of Object.entries(quoted)) {
  const text = readText(file);
  for (const phrase of phrases) if (!text.includes(phrase)) fail(`${file} is out of date: expected "${phrase}"`);
}

/* ---------- Links between files in this repository ---------- */
for (const file of ['README.md', 'CONTRIBUTING.md', 'docs/sources-and-audit.md', 'docs/architecture.md', 'index.html', '404.html']) {
  // <base> names the deployed folder, not a file in this repository
  const text = readText(file).replace(/<base [^>]*>/g, '');
  const folder = path.dirname(path.join(root, file));
  for (const [, inMarkdown, inHtml] of text.matchAll(/\]\(([^)]+)\)|(?:href|src|srcset)="([^"]+)"/g)) {
    const target = (inMarkdown ?? inHtml).split(/[#?]/)[0].trim();
    if (!target || /^(https?:|mailto:|data:)/.test(target)) continue;
    if (!fs.existsSync(path.resolve(folder, target))) fail(`${file} broken local ref: ${target}`);
  }
}

if (errors.length > 0) {
  console.error(`Validation FAILED (${errors.length} error(s)):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log('Validation PASSED!');
console.log(`  - Advent calendar: ${incidents} incident days, ${postcards} postcards, ${sealed} sealed`);
console.log(`  - The 2026 Wave: ${wave.entries.length} entries`);
console.log(`  - Media Archives: ${media.entries.length} entries`);
console.log(`  - Citations: ${cited.length} links, all to specific pages`);
