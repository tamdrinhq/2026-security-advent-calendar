import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const errors = [];

function fail(msg) {
  errors.push(msg);
}

function readText(relPath) {
  return fs.readFileSync(path.join(root, relPath), 'utf8');
}

function exists(relPath) {
  return fs.existsSync(path.join(root, relPath));
}

// 1. Validate README.md line budget (<= 90 lines)
const readme = readText('README.md');
const readmeLines = readme.split(/\r?\n/).length;
if (readmeLines > 90) {
  fail(`README.md has ${readmeLines} lines (must be <= 90)`);
}

// 2. Validate required Tamdrin hygiene files & dual license
for (const req of ['LICENSE', 'LICENSE-CONTENT', '.gitattributes', '.editorconfig', '.nojekyll', 'CONTRIBUTING.md', 'index.html', '404.html']) {
  if (!exists(req)) fail(`Missing required file: ${req}`);
}

// 3. Validate data/incidents.json schema, 31 unique days, and clean HTTPS URLs
const rawData = readText('data/incidents.json');
let dataset;
try {
  dataset = JSON.parse(rawData);
} catch (err) {
  fail(`data/incidents.json is invalid JSON: ${err.message}`);
}

if (dataset && Array.isArray(dataset.days)) {
  if (dataset.days.length !== 31) {
    fail(`Expected 31 days in data/incidents.json, found ${dataset.days.length}`);
  }
  const seenDays = new Set();
  const seenSlugs = new Set();
  const requiredFields = [
    'day', 'dateLabel', 'slug', 'title', 'entity', 'incidentDate',
    'category', 'scale', 'tagline', 'witHeadline', 'story',
    'rootCause', 'regulatorStatus', 'iconId', 'exposurePrompt',
    'exposureWeight', 'protectionTags', 'countermeasureTitle',
    'countermeasureBody', 'sources'
  ];
  const validCategories = new Set(['breach', 'outage', 'privacy', 'scam']);
  const iconsSrc = readText('assets/icons.js');

  for (const d of dataset.days) {
    for (const f of requiredFields) {
      if (d[f] === undefined || d[f] === null || d[f] === '') {
        fail(`Day ${d.day ?? '?'} missing required field "${f}"`);
      }
    }
    if (seenDays.has(d.day)) fail(`Duplicate day number: ${d.day}`);
    seenDays.add(d.day);
    if (seenSlugs.has(d.slug)) fail(`Duplicate slug: ${d.slug}`);
    seenSlugs.add(d.slug);
    if (!validCategories.has(d.category)) fail(`Day ${d.day} invalid category: ${d.category}`);
    if (!iconsSrc.includes(`'${d.iconId}'`)) fail(`Day ${d.day} iconId "${d.iconId}" missing in assets/icons.js`);
    if (!Array.isArray(d.sources) || d.sources.length === 0) {
      fail(`Day ${d.day} has no sources`);
    } else {
      for (const s of d.sources) {
        if (!s.url || !s.url.startsWith('https://')) {
          fail(`Day ${d.day} source URL must start with https:// -> ${s.url}`);
        }
        if (s.url.includes('vertexaisearch.cloud.google.com') || s.url.includes('grounding-api-redirect')) {
          fail(`Day ${d.day} contains forbidden redirect URL -> ${s.url}`);
        }
      }
    }
  }
  for (let i = 1; i <= 31; i++) {
    if (!seenDays.has(i)) fail(`Missing day ${i} in data/incidents.json`);
  }
} else {
  fail('data/incidents.json missing "days" array');
}

// 4. Validate all SVGs as well-formed XML & matching light/dark pairs
function checkSvg(relPath) {
  const txt = readText(relPath);
  if (!txt.includes('<svg') || !txt.includes('</svg>')) {
    fail(`${relPath} missing <svg> root`);
  }
  // Check for unescaped ampersands outside XML entities
  const badAmp = txt.match(/&(?!amp;|lt;|gt;|quot;|apos;|#\d+;|#x[0-9a-fA-F]+;)/g);
  if (badAmp) {
    fail(`${relPath} contains ${badAmp.length} unescaped "&" character(s)`);
  }
  const vb = txt.match(/viewBox="([^"]+)"/);
  if (!vb) fail(`${relPath} missing viewBox attribute`);
  return vb ? vb[1] : null;
}

for (const dir of ['brand', 'docs/assets']) {
  if (!exists(dir)) {
    fail(`Missing directory: ${dir}`);
    continue;
  }
  const files = fs.readdirSync(path.join(root, dir)).filter((f) => f.endsWith('.svg'));
  const viewBoxes = new Map();
  for (const f of files) {
    const vb = checkSvg(path.join(dir, f));
    viewBoxes.set(f, vb);
  }
  if (dir === 'docs/assets') {
    for (const f of files) {
      if (f.endsWith('-light.svg')) {
        const dark = f.replace('-light.svg', '-dark.svg');
        if (!viewBoxes.has(dark)) fail(`Missing dark pair for ${dir}/${f}`);
        else if (viewBoxes.get(f) !== viewBoxes.get(dark)) {
          fail(`Mismatched viewBox between ${f} and ${dark}`);
        }
      }
      if (f.endsWith('-dark.svg')) {
        const light = f.replace('-dark.svg', '-light.svg');
        if (!viewBoxes.has(light)) fail(`Missing light pair for ${dir}/${f}`);
      }
    }
  }
}

// 5. Verify relative links & asset paths in Markdown and HTML files
function checkLocalRefs(relFile, patterns) {
  const txt = readText(relFile);
  const baseDir = path.dirname(path.join(root, relFile));
  for (const re of patterns) {
    for (const m of txt.matchAll(re)) {
      const target = m[1].split('#')[0].split('?')[0].trim();
      if (!target || target.startsWith('http://') || target.startsWith('https://') || target.startsWith('mailto:') || target.startsWith('data:')) {
        continue;
      }
      const resolved = target === './' ? path.join(baseDir, 'index.html') : path.resolve(baseDir, target);
      if (!fs.existsSync(resolved)) {
        fail(`${relFile} has broken local reference: ${target}`);
      }
    }
  }
}

const mdFiles = ['README.md', 'CONTRIBUTING.md', 'docs/sources-and-audit.md', 'docs/architecture.md'];
for (const mf of mdFiles) {
  if (exists(mf)) {
    checkLocalRefs(mf, [
      /\]\(([^)]+)\)/g,
      /src="([^"]+)"/g,
      /srcset="([^"]+)"/g
    ]);
  }
}

for (const hf of ['index.html', '404.html']) {
  if (exists(hf)) {
    checkLocalRefs(hf, [
      /href="([^"]+)"/g,
      /src="([^"]+)"/g
    ]);
  }
}

if (errors.length > 0) {
  console.error(`Validation FAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}

console.log(`Validation PASSED!`);
console.log(`  - README.md: ${readmeLines} lines (<= 90)`);
console.log(`  - Incidents: ${dataset.days.length} unique days audited with clean HTTPS URLs`);
console.log(`  - SVGs, paired viewBoxes, hygiene files & relative links: OK`);
