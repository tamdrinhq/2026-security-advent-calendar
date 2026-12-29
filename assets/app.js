// The 2026 Australian Security Advent Calendar.
// Reads the three files in data/, draws the four tabs, and opens doors and dossiers
// in one shared <dialog>. No framework and no build step. How it fits together:
// docs/architecture.md

import {
  renderStorybookCorners,
  getDoorArt,
  getSealedArt,
  getGuideArt,
  renderSwoopingMagpie,
  renderPeekingPossum
} from './fairy-art.js';

const OPENED_KEY = 'au-advent-2026-opened-v5';
const TABS = ['calendar', 'wave', 'archives', 'protect'];

// The "Protect Yourself" plates. Informational only: no checkboxes or progress to track.
const GUIDE_PLATES = [
  {
    id: 'credit-freeze',
    num: 'Plate I',
    title: 'The Velvet Credit Freeze',
    body: 'You cannot stop a lender archiving your old driver’s licence, so make it useless to borrow against. Ask Equifax or Experian for a free 21-day credit ban, and tell them to pass it on to the other. One form does both.',
    links: [
      { label: 'Equifax ban form', url: 'https://www.equifax.com.au/ban' },
      { label: 'IDCARE on credit bans', url: 'https://www.idcare.org/fact-sheets/credit-bans-australia' }
    ]
  },
  {
    id: 'golden-passkey',
    num: 'Plate II',
    title: 'The Golden Passkey',
    body: 'Your retirement deserves better than a password retired from a 2014 forum. Pair a password manager with passkeys or authenticator-app MFA across email, banking, and super.',
    links: [
      { label: 'ACSC MFA guide', url: 'https://www.cyber.gov.au/protect-yourself/resources-protect-yourself/personal-cyber-security-guides/protect-yourself-multi-factor-authentication' },
      { label: 'Have I Been Pwned', url: 'https://haveibeenpwned.com/' }
    ]
  },
  {
    id: 'mygov-hearth',
    num: 'Plate III',
    title: 'Guarding the myGov Hearth',
    body: 'Put tax, Medicare, and Centrelink behind myID or passkeys. Despite what your inbox insists, the ATO has never once texted you a friendly sign-in link.',
    links: [
      { label: 'myGov passkeys', url: 'https://my.gov.au/passkeys' },
      { label: 'Protect your myGov', url: 'https://my.gov.au/en/about/privacy-and-security/security/how-you-can-protect-your-mygov-account' }
    ]
  },
  {
    id: 'unverified-texts',
    num: 'Plate IV',
    title: 'Quarantining ‘Unverified’ Texts',
    body: 'Since 1 July 2026, ACMA’s SMS Sender ID Register labels unregistered brand texts ‘Unverified’. Leave them unread, and pick a quirky family code word that no AI voice clone can guess.',
    links: [
      { label: 'ACMA Register', url: 'https://www.acma.gov.au/sms-sender-id-register' },
      { label: 'Scamwatch', url: 'https://www.scamwatch.gov.au/' }
    ]
  },
  {
    id: 'burner-alias',
    num: 'Plate V',
    title: 'The Burner Alias',
    body: 'Buying a toaster should not earn you a lifetime of targeted refund scams. Use guest checkout and a spare shopping email alias so retail leaks never reach your real inbox.',
    links: [
      { label: 'ACSC personal handbook', url: 'https://www.cyber.gov.au/publication/personal-cyber-security-handbook' },
      { label: 'OAIC: after a breach', url: 'https://oaic.gov.au/privacy/your-privacy-rights/data-breaches/respond-to-a-data-breach-notification' }
    ]
  },
  {
    id: 'helpdesk-bell',
    num: 'Plate VI',
    title: 'The Helpdesk Bell',
    body: 'Free, official human help when something actually goes sideways: call IDCARE on 1800 595 160, ReportCyber on 1300 CYBER1, or Services Australia Scams on 1800 941 126.',
    links: [
      { label: 'IDCARE', url: 'https://www.idcare.org/' },
      { label: 'ReportCyber', url: 'https://www.cyber.gov.au/report-and-recover/report' },
      { label: 'OAIC complaints', url: 'https://www.oaic.gov.au/privacy/your-privacy-rights/data-breaches/make-a-data-breach-complaint' }
    ]
  }
];

const CATEGORY_LABELS = {
  breach: 'Data Breach',
  outage: 'Outage (No Leak)',
  privacy: 'Privacy & Law',
  scam: 'Scams & AI'
};

const POSSUM_FORTUNES = [
  'Possum counsel: your gate PIN does not belong in pizza notes.',
  'Possum counsel: if Linkt texts about $2.95, decline politely.',
  'Possum counsel: update your phone tonight. Attackers skip Boxing Day.',
  'Possum counsel: a password manager beats a sticky note every time.',
  'Possum counsel: it is fine to ask why a pub still scans your licence.'
];

const state = {
  tab: 'calendar',
  calendar: null, // data/incidents.json
  wave: null, // data/wave-2026.json
  media: null, // data/media-2026.json
  opened: loadOpened(),
  waveFilter: 'all',
  archiveFilter: 'all',
  archiveQuery: '',
  activeDay: null, // the open door, if any
  activeWaveId: null, // or the open Wave dossier
  backCloses: false, // true once there is a history entry that Back can use to close a door
  lastFocused: null,
  plaqueClicks: 0,
  dropcapHits: 0,
  litStars: new Set(),
  possumIndex: 0
};

// Which doors this browser has opened. Storage can be blocked or full, and that is fine.
function loadOpened() {
  try {
    const days = JSON.parse(localStorage.getItem(OPENED_KEY));
    return new Set(Array.isArray(days) ? days : []);
  } catch {
    return new Set();
  }
}

function saveOpened() {
  try { localStorage.setItem(OPENED_KEY, JSON.stringify([...state.opened])); } catch { /* ignore */ }
}

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const pad = (n) => String(n).padStart(2, '0');

// 2026-12-23 -> 23 Dec 2026
function readableDate(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  return `${day} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][month - 1]} ${year}`;
}

// The address people should share: without the tracking codes (?fbclid=...) that social apps add
const shareableUrl = () => window.location.origin + window.location.pathname + window.location.hash;

async function copyLink(message) {
  const url = shareableUrl();
  try {
    await navigator.clipboard.writeText(url);
    showToast(message);
  } catch {
    showToast(url); // No clipboard access: show the link so it can still be copied by hand
  }
}

// Everything from the data files goes through here before it becomes HTML
function esc(v) {
  return String(v ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function showToast(msg, ms = 3200) {
  const el = document.getElementById('toast');
  if (!el) return;
  // An open modal covers everything outside it, so the toast has to live inside
  const dialog = document.getElementById('dossier-dialog');
  const host = dialog?.open ? dialog : document.body;
  if (el.parentElement !== host) host.append(el);
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('is-visible'), ms);
}

/* ---------- Ambient Golden Vellum Motes ---------- */
function initMotes() {
  if (prefersReducedMotion()) return;
  const canvas = document.getElementById('motes-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;

  const motes = Array.from({ length: 30 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1 + Math.random() * 1.9,
    speed: 0.008 + Math.random() * 0.014,
    phase: Math.random() * Math.PI * 2
  }));

  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    const s = t * 0.001;
    for (const m of motes) {
      const py = ((m.y - s * m.speed * 0.05) % 1 + 1) % 1;
      const alpha = 0.14 + 0.34 * (0.5 + 0.5 * Math.sin(s * 1.2 + m.phase));
      ctx.beginPath();
      ctx.arc(m.x * w, py * h, m.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(184, 135, 50, ${alpha.toFixed(3)})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* ---------- Split-Flap Counter (value comes from data/incidents.json) ---------- */
function runSplitFlap(target, seq = ['07', '04', '02', '00']) {
  const digits = document.querySelectorAll('.flap-digit');
  if (digits.length < 2) return;
  [...seq, target].forEach((val, idx) => {
    setTimeout(() => {
      digits[0].textContent = val[0];
      digits[1].textContent = val[1];
      digits.forEach((d) => {
        d.classList.remove('is-flipping');
        void d.offsetWidth;
        d.classList.add('is-flipping');
      });
    }, 180 + idx * 135);
  });
}

// Shows the count from the data as soon as it loads
function renderCounter() {
  const digits = pad(state.calendar.meta.daysSinceLastMajorBreach);
  document.querySelectorAll('.flap-digit').forEach((el, i) => { el.textContent = digits[i]; });
}

/* ---------- View Transitions Tab Switch ---------- */
function switchTab(nextTab, pushHash = true) {
  if (!TABS.includes(nextTab)) return;
  const apply = () => {
    state.tab = nextTab;
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.setAttribute('aria-selected', btn.dataset.tab === nextTab ? 'true' : 'false');
      btn.tabIndex = btn.dataset.tab === nextTab ? 0 : -1;
    });
    document.querySelectorAll('.tab-panel').forEach((panel) => {
      panel.hidden = panel.dataset.panel !== nextTab;
    });
    if (pushHash) history.replaceState(null, '', `#${nextTab}`);
  };
  if (document.startViewTransition && !prefersReducedMotion()) {
    document.startViewTransition(apply);
  } else {
    apply();
  }
}

/* ---------- Dates ---------- */
// Day of December 2026 in Sydney: 0 before the month starts, 32 once it is over
function sydneyDecemberDay() {
  const iso = new Intl.DateTimeFormat('en-CA', { timeZone: 'Australia/Sydney', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  if (iso < '2026-12-01') return 0;
  return iso > '2026-12-31' ? 32 : Number(iso.slice(8));
}

/* ---------- Render Tab 1: Strictly December 2026 Calendar ---------- */
function renderCalendar() {
  const grid = document.getElementById('calendar-grid');
  if (!grid || !state.calendar) return;
  const latestDay = state.calendar.meta.openThroughDay;
  const sydneyDay = sydneyDecemberDay();

  // Phones show two doors a row, so the newest is a long scroll away without this
  const latestBtn = document.getElementById('latest-door');
  latestBtn.textContent = `Open ${latestDay === sydneyDay ? 'today’s door' : 'the latest door'}: Day ${latestDay} →`;
  latestBtn.hidden = false;

  grid.innerHTML = state.calendar.days.map((item) => {
    if (item.status === 'sealed') {
      // The date can arrive before the door is written up, so never promise a past date
      const isDue = sydneyDay >= item.day;
      return `
        <div class="door-slot is-sealed" data-slot="${item.day}">
          <button type="button" class="door-btn" data-sealed="${item.day}">
            <div class="seal-art-backdrop" aria-hidden="true">${getSealedArt(item.day)}</div>
            <span class="seal-ribbon" aria-hidden="true"></span>
            <span class="wax-seal">${item.day}</span>
            <span class="seal-date">${isDue ? 'Opening soon' : `Sealed until ${item.day} Dec`}</span>
          </button>
        </div>
      `;
    }

    const isLatest = item.day === latestDay;
    const latestLabel = item.day === sydneyDay ? 'Today' : 'Latest';
    const isOpened = state.opened.has(item.day);
    const isPostcard = item.status === 'postcard';
    const badge = isPostcard
      ? (isLatest ? `${latestLabel} Postcard` : 'Postcard')
      : (isLatest ? latestLabel : isOpened ? 'Read' : '');
    const slotClass = ['door-slot', isLatest ? 'is-today' : '', isPostcard ? 'is-postcard' : ''].filter(Boolean).join(' ');
    // Starts with the visible text, so voice control users can say what they see
    const actionLabel = `${[item.day, badge, item.tagline].filter(Boolean).join(' ')}. Open ${item.title}`;

    return `
      <div class="${slotClass}" data-slot="${item.day}">
        <div class="door-cavity" aria-hidden="true">
          <small>${esc(item.dateLabel)}</small>
          <strong>${esc(item.title)}</strong>
        </div>
        <button type="button" class="door-btn" data-open="${item.day}" aria-label="${esc(actionLabel)}">
          <span class="door-medallion">${item.day}</span>
          ${badge ? `<span class="door-state-dot">${esc(badge)}</span>` : ''}
          <div class="door-art-box">${getDoorArt(item.iconId)}</div>
          <div class="door-caption">${esc(item.tagline)}</div>
        </button>
      </div>
    `;
  }).join('');
}

function triggerDoorOpen(dayNum) {
  const slot = document.querySelector(`.door-slot[data-slot="${dayNum}"]`);
  if (slot && !prefersReducedMotion() && !state.opened.has(dayNum)) {
    slot.classList.add('is-swinging');
    setTimeout(() => {
      openDossier(dayNum);
      setTimeout(() => slot.classList.remove('is-swinging'), 300);
    }, 340);
  } else {
    openDossier(dayNum);
  }
}

/* ---------- The Shared Dialog: Doors, Postcards & Wave Dossiers ---------- */
// @page rules cannot be scoped to an element, so only add the 6x4 sheet when it is needed
function setPostcardPage(on) {
  document.getElementById('postcard-page')?.remove();
  if (!on) return;
  const style = document.createElement('style');
  style.id = 'postcard-page';
  style.textContent = '@page { size: 6in 4in; margin: 0.14in; }';
  document.head.append(style);
}

// Puts the open door in the address bar. The first door opened by a tap also adds one
// history entry, so the phone's Back gesture closes the door instead of leaving the site.
// Later doors reuse that entry: Back should never need pressing once per door.
function setDialogHash(hash, wasOpen) {
  if (window.location.hash === hash) return;
  if (!wasOpen && !state.backCloses) {
    history.pushState(null, '', hash);
    state.backCloses = true;
  } else {
    history.replaceState(null, '', hash);
  }
}

// Fills the dialog and opens it if needed. `html` must contain a #dossier-close button.
function showDialog({ html, hash, isPostcard = false }) {
  const dialog = document.getElementById('dossier-dialog');
  const wasOpen = dialog.open;
  // Previous and next rebuild the dialog, so focus has to go back to the same button
  const focusId = wasOpen ? document.activeElement?.id : null;
  if (!wasOpen) state.lastFocused = document.activeElement;

  dialog.classList.toggle('is-postcard-dialog', isPostcard);
  setPostcardPage(isPostcard);
  document.getElementById('dossier-body').innerHTML = html;
  if (!wasOpen) dialog.showModal();
  dialog.scrollTop = 0;
  setDialogHash(hash, wasOpen);

  const closeBtn = document.getElementById('dossier-close');
  closeBtn.addEventListener('click', closeDossier);
  if (focusId) {
    const sameBtn = document.getElementById(focusId);
    (sameBtn && !sameBtn.disabled ? sameBtn : closeBtn).focus();
  }
}

const labelFor = (item) => item.categoryLabel || CATEGORY_LABELS[item.category] || item.category;

const sourceLink = (publisher, title, url, className = '') =>
  `<a ${className ? `class="${className}" ` : ''}href="${esc(url)}" target="_blank" rel="noopener noreferrer" title="${esc(title)}" aria-label="${esc(`${publisher}: ${title}`)}">${esc(publisher)} ↗</a>`;

// Shared by December doors and Wave dossiers, which differ only in ribbon and footer
function dossierHtml(item, ribbon, footer) {
  // The day this entry's own sources were last opened, not the date of the last site update
  const verified = item.sources.map((s) => s.verifiedDate).sort().at(-1);
  return `
    <div class="dossier-inner">
      <div class="dossier-ribbon">${esc(ribbon)}</div>
      <button type="button" class="dossier-close" id="dossier-close" aria-label="Close dossier">×</button>

      <div class="dossier-grid">
        <div class="dossier-art-frame">
          ${getDoorArt(item.iconId)}
          <div class="dossier-learn">Lesson: ${esc(item.learningPoint)}</div>
        </div>
        <div class="dossier-content">
          <span class="dossier-pill">${esc(labelFor(item))}</span>
          <h2 id="dossier-title">${esc(item.title)}</h2>
          <p class="dossier-wit">${esc(item.witHeadline)}</p>
          <p class="dossier-story">${esc(item.story)}</p>

          <div class="receipts-box">
            <div class="receipts-heading">The Receipts (Verified ${readableDate(verified)})</div>
            <div class="receipts-grid">
              <div class="receipt-item"><span>Scale</span><strong>${esc(item.scale)}</strong></div>
              <div class="receipt-item"><span>Date</span><strong>${esc(item.dateLabel)}</strong></div>
              <div class="receipt-item"><span>Vector</span><strong>${esc(item.rootCause)}</strong></div>
              <div class="receipt-item"><span>Status</span><strong>${esc(item.regulatorStatus)}</strong></div>
            </div>
          </div>

          <div class="countermeasure-box">
            <span>60-Second Countermeasure: ${esc(item.countermeasureTitle)}</span>
            <p>${esc(item.countermeasureBody)}</p>
          </div>

          <div class="dossier-sources">
            ${item.sources.map((s) => sourceLink(s.publisher, s.label, s.url)).join('')}
          </div>
        </div>
      </div>

      <div class="dossier-footer">${footer}</div>
    </div>
  `;
}

function postcardHtml(item, footer) {
  return `
    <div class="dossier-inner">
      <div class="dossier-ribbon">Breach-Free Postcard, ${esc(item.dateLabel)}</div>
      <button type="button" class="dossier-close" id="dossier-close" aria-label="Close postcard">×</button>

      <article class="postcard-sheet">
        <img class="pc-flora pc-flora-tl" src="assets/medieval/corner-tl.webp" alt="" aria-hidden="true" />
        <img class="pc-flora pc-flora-br" src="assets/medieval/corner-br.webp" alt="" aria-hidden="true" />
        <div class="pc-left">
          <div class="pc-arch-frame">${getDoorArt(item.iconId)}</div>
          <div class="pc-date">${esc(item.dateLabel)}</div>
          <div class="pc-foot">The 2026 Australian Security Advent Calendar</div>
        </div>
        <div class="pc-right">
          <div class="pc-postal-head">
            <div class="pc-postmark">${esc(item.postmark)}</div>
            <div class="pc-stamp">
              <img src="assets/apple-touch-icon.png" alt="Medieval padlock wombat postage stamp" width="60" height="60" />
            </div>
          </div>
          <h2 class="pc-greeting" id="dossier-title">${esc(item.greeting)}</h2>
          <p class="pc-message">${esc(item.body)}</p>
          <div class="pc-lines">
            <label class="pc-line-row"><span>To</span><input type="text" aria-label="Postcard recipient" /></label>
            <label class="pc-line-row"><span>From</span><input type="text" aria-label="Postcard sender" /></label>
          </div>
        </div>
      </article>

      <div class="dossier-footer">${footer}</div>
    </div>
  `;
}

function openDossier(dayNum) {
  const item = state.calendar?.days.find((d) => d.day === dayNum && d.status !== 'sealed');
  if (!item) return;

  state.activeDay = dayNum;
  state.activeWaveId = null;
  state.opened.add(dayNum);
  saveOpened();
  renderCalendar(); // refreshes the "Read" badge

  const maxDay = state.calendar.meta.openThroughDay;
  const isPostcard = item.status === 'postcard';
  const copyBtn = '<button type="button" class="dossier-nav-btn" id="copy-day">Copy link</button>';
  const footer = `
    <button type="button" class="dossier-nav-btn" id="prev-day" ${dayNum <= 1 ? 'disabled style="visibility:hidden"' : ''}>← Day ${pad(Math.max(dayNum - 1, 1))}</button>
    ${isPostcard ? `<div class="postcard-actions"><button type="button" class="pc-print-btn" id="print-postcard">Print 6×4 Postcard</button>${copyBtn}</div>` : copyBtn}
    <button type="button" class="dossier-nav-btn" id="next-day" ${dayNum >= maxDay ? 'disabled style="visibility:hidden"' : ''}>Day ${pad(dayNum + 1)} →</button>
  `;
  showDialog({
    html: isPostcard ? postcardHtml(item, footer) : dossierHtml(item, `Day ${pad(item.day)}, ${item.dateLabel}`, footer),
    hash: `#day-${dayNum}`,
    isPostcard
  });

  document.getElementById('print-postcard')?.addEventListener('click', () => window.print());
  document.getElementById('prev-day').addEventListener('click', () => openDossier(dayNum - 1));
  document.getElementById('next-day').addEventListener('click', () => openDossier(dayNum + 1));
  document.getElementById('copy-day').addEventListener('click', () =>
    copyLink(`Copied Day ${pad(dayNum)}. Ideal conversation starter for the next barbecue.`));
}

function openWaveDossier(waveId) {
  const item = state.wave?.entries.find((e) => e.id === waveId);
  if (!item) return;

  state.activeDay = null;
  state.activeWaveId = waveId;
  const footer = `
    <button type="button" class="dossier-nav-btn" id="close-wave">← Back to 2026 Wave</button>
    <button type="button" class="dossier-nav-btn" id="copy-wave">Copy link</button>
    ${item.jumpToDay ? `<button type="button" class="open-door-chip" id="jump-wave-day">Open Day ${pad(item.jumpToDay)} →</button>` : ''}
  `;
  showDialog({ html: dossierHtml(item, `The 2026 Wave, ${item.dateLabel}`, footer), hash: `#wave-${waveId}` });

  document.getElementById('close-wave').addEventListener('click', closeDossier);
  document.getElementById('jump-wave-day')?.addEventListener('click', () => jumpToDay(item.jumpToDay));
  document.getElementById('copy-wave').addEventListener('click', () =>
    copyLink('Copied 2026 Wave dossier link.'));
}

// Opens a door from another tab, so closing it lands on the calendar
function jumpToDay(dayNum) {
  switchTab('calendar', false);
  openDossier(dayNum);
}

function closeDossier() {
  const dialog = document.getElementById('dossier-dialog');
  const dayNum = state.activeDay;
  if (dialog.open) dialog.close();
  setPostcardPage(false);
  document.body.append(document.getElementById('toast'));
  state.activeDay = null;
  state.activeWaveId = null;
  history.replaceState(null, '', `#${state.tab}`);
  // Opening a door re-renders the grid, so the original button may be gone or hidden
  const last = state.lastFocused;
  const target = last?.isConnected && last !== document.body && last.getClientRects().length
    ? last
    : document.querySelector(dayNum ? `[data-open="${dayNum}"]` : `[data-tab="${state.tab}"]`);
  target?.focus();
}

/* ---------- Render Tab 2: The 2026 Wave ---------- */
function renderWave() {
  const items = state.wave.entries.filter((entry) => state.waveFilter === 'all' || entry.period === state.waveFilter);
  document.getElementById('wave-grid').innerHTML = items.map((e) => `
    <article class="wave-card">
      <div class="wave-card-top">
        <div class="wave-thumb">${getDoorArt(e.iconId)}</div>
        <div class="wave-meta">
          <span class="t-badge t-badge-${esc(e.category)}">${esc(labelFor(e))}</span>
          <span class="wave-date">${esc(e.dateLabel)}</span>
        </div>
      </div>
      <h3>${esc(e.title)}</h3>
      <p class="wave-wit">${esc(e.witHeadline)}</p>
      <div class="wave-card-actions">
        <button type="button" class="open-door-chip" data-open-wave="${esc(e.id)}" aria-label="${esc(`Open Dossier: ${e.title}`)}">Open Dossier →</button>
        ${e.jumpToDay ? `<button type="button" class="media-chip" data-jump-day="${e.jumpToDay}">Day ${pad(e.jumpToDay)} ↗</button>` : ''}
      </div>
    </article>
  `).join('');
}

/* ---------- Render Tab 3: Media Archives (Strictly 2026) ---------- */
function renderArchives() {
  const list = document.getElementById('timeline-list');
  const q = state.archiveQuery.trim().toLowerCase();
  const rows = state.media.entries.filter((entry) => {
    const matchFilter =
      state.archiveFilter === 'all' ||
      (state.archiveFilter === 'dec2026' ? entry.period === 'dec2026' : entry.category === state.archiveFilter);
    if (!matchFilter) return false;
    if (!q) return true;
    const hay = `${entry.dateDisplay} ${entry.badgeLabel} ${entry.headline} ${entry.summary} ${entry.affected} ${entry.articles.map((a) => `${a.outlet} ${a.title}`).join(' ')}`.toLowerCase();
    return hay.includes(q);
  });

  // Announced to screen readers in place of the whole list
  document.getElementById('archive-count').textContent = `Showing ${rows.length} of ${state.media.entries.length}`;

  if (rows.length === 0) {
    list.innerHTML = `<div class="archive-empty">No 2026 entries match “${esc(state.archiveQuery)}”. Give it until Tuesday.</div>`;
    return;
  }

  list.innerHTML = rows.map((e) => `
    <article class="timeline-row">
      <div class="timeline-date">${esc(e.dateDisplay)}</div>
      <span class="timeline-dot" aria-hidden="true"></span>
      <div class="timeline-card">
        <div class="timeline-meta">
          <span class="t-badge t-badge-${esc(e.category)}">${esc(e.badgeLabel)}</span>
          <span class="t-scope">${esc(e.affected)}</span>
        </div>
        <h3>${esc(e.headline)}</h3>
        <p>${esc(e.summary)}</p>
        <div class="timeline-links">
          ${e.articles.map((a) => sourceLink(a.outlet, a.title, a.url, 'media-chip')).join('')}
          ${e.relatedDay ? `<button type="button" class="open-door-chip" data-jump-day="${e.relatedDay}">Open Door ${pad(e.relatedDay)} →</button>` : e.relatedWaveId ? `<button type="button" class="open-door-chip" data-jump-wave="${esc(e.relatedWaveId)}">Open in 2026 Wave →</button>` : ''}
        </div>
      </div>
    </article>
  `).join('');
}

/* ---------- Render Tab 4: Protect Yourself (Informational Only) ---------- */
function renderGuide() {
  document.getElementById('guide-grid').innerHTML = GUIDE_PLATES.map((plate) => `
    <article class="guide-plate">
      <span class="guide-num">${esc(plate.num)}</span>
      <h3>${esc(plate.title)}</h3>
      ${getGuideArt(plate.id)}
      <p>${esc(plate.body)}</p>
      <div class="guide-links">
        ${plate.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join('')}
      </div>
    </article>
  `).join('');
}

/* ---------- Easter Eggs Setup ---------- */
function initEasterEggs() {
  // Easter Egg #1: Swooping Magpie on 3 clicks of the gilded [T] square (mobile-safe cleanup!)
  const magpie = document.getElementById('magpie-flyer');
  if (magpie) {
    magpie.innerHTML = renderSwoopingMagpie();
    const resetMagpie = () => {
      magpie.classList.remove('is-swooping');
      clearTimeout(magpie._resetTimer);
    };
    magpie.addEventListener('animationend', resetMagpie);

    const dropcap = document.getElementById('dropcap-t');
    if (dropcap) {
      dropcap.addEventListener('click', () => {
        state.dropcapHits += 1;
        if (state.dropcapHits >= 3) {
          state.dropcapHits = 0;
          resetMagpie();
          void magpie.offsetWidth;
          magpie.classList.add('is-swooping');
          magpie._resetTimer = setTimeout(resetMagpie, 3100);
          showToast('Swooped! Even the magpie refuses to keep PASSWORDS.TXT.');
        }
      });
    }
  }

  // Easter Egg #2: 5-Click Breach Counter Glitch (glitches upward, snaps back to live count)
  const plaque = document.getElementById('breach-plaque');
  if (plaque) {
    plaque.addEventListener('click', () => {
      const daysNum = state.calendar?.meta?.daysSinceLastMajorBreach ?? 0;
      const digits = pad(daysNum);
      const quietDays = `${daysNum} quiet ${daysNum === 1 ? 'day' : 'days'} ${state.calendar?.meta?.lastMajorBreachNote ?? ''}`.trim();
      state.plaqueClicks += 1;
      if (state.plaqueClicks >= 5) {
        state.plaqueClicks = 0;
        runSplitFlap(digits, ['07', '05', '02', '01']);
        showToast(
          daysNum === 0
            ? 'Checked the ASX and Canberra again. Still 00. Nobody panic-buy.'
            : `Checked the ASX again. Still ${quietDays}. Touch wood.`
        );
      } else {
        runSplitFlap(digits);
        showToast(
          daysNum === 0
            ? `Checked again. Back to 00 ${state.calendar?.meta?.lastMajorBreachNote ?? ''}`.trim()
            : `Checked again. ${quietDays}.`
        );
      }
    });
  }

  // Easter Egg #4: Southern Cross Constellation Connect
  const scLayer = document.getElementById('southern-cross-layer');
  if (scLayer) {
    const lightStar = (star) => {
      if (star.classList.contains('is-lit')) return;
      star.classList.add('is-lit');
      state.litStars.add(star.dataset.star);
      if (state.litStars.size === 1) {
        showToast('1 of 5 Southern Cross stars lit. Click all five to align the constellation.', 2400);
      } else if (state.litStars.size >= 5) {
        scLayer.classList.add('is-complete');
        showToast('Southern Cross aligned. Your passkeys are blessed.');
      }
    };
    scLayer.querySelectorAll('.star-btn').forEach((star) => {
      star.addEventListener('click', () => lightStar(star));
      star.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          lightStar(star);
        }
      });
    });
  }

  // Easter Egg #5: Peeking Ringtail Possum
  const possum = document.getElementById('peeking-possum');
  if (possum) {
    possum.innerHTML = renderPeekingPossum();
    const hide = () => {
      possum.classList.remove('is-peeking');
      possum.tabIndex = -1;
    };
    possum.addEventListener('click', () => {
      showToast(POSSUM_FORTUNES[state.possumIndex % POSSUM_FORTUNES.length], 4200);
      state.possumIndex += 1;
      hide();
    });
    const peek = () => {
      possum.classList.add('is-peeking');
      possum.tabIndex = 0;
      setTimeout(hide, 5000);
    };
    setTimeout(peek, 14000);
    setInterval(peek, 42000);
  }

  // Easter Egg #6: DevTools Console Secret
  console.log(
    '%cThe 2026 Australian Security Advent Calendar\nNo cookies or ad trackers (cookieless Cloudflare Web Analytics). Verified public records.\nInspecting source earns one Honorary Magpie Hygiene Badge.',
    'color:#2B1C12;background:#F6EFE0;padding:10px 14px;border:1.5px solid #8C6629;font-family:Georgia,serif;font-style:italic;font-size:12px;'
  );
}

function showSealNote(dayNum) {
  const item = state.calendar?.days.find((d) => d.day === dayNum && d.status === 'sealed');
  if (!item) return;
  showToast(sydneyDecemberDay() >= dayNum
    ? `Day ${dayNum} is still at the scribe’s desk. Check back soon.`
    : item.sealNote);
}

// One pill is pressed at a time in each group
function wireFilter(attribute, onPick) {
  const pills = document.querySelectorAll(`[${attribute}]`);
  pills.forEach((pill) => pill.addEventListener('click', () => {
    pills.forEach((p) => p.setAttribute('aria-pressed', String(p === pill)));
    onPick(pill.getAttribute(attribute));
  }));
}

function wireEvents() {
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
  document.querySelector('.tab-nav')?.addEventListener('keydown', (e) => {
    const tabs = [...document.querySelectorAll('.tab-btn')];
    const i = tabs.indexOf(document.activeElement);
    const next = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i - 1 + tabs.length) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
    if (i < 0 || next === undefined) return;
    e.preventDefault();
    tabs[next].focus();
    switchTab(tabs[next].dataset.tab);
  });

  const grid = document.getElementById('calendar-grid');
  if (grid) {
    grid.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open]');
      if (openBtn) { triggerDoorOpen(Number(openBtn.dataset.open)); return; }
      const sealedBtn = e.target.closest('[data-sealed]');
      if (sealedBtn) {
        const dayNum = Number(sealedBtn.dataset.sealed);
        const slot = sealedBtn.closest('.door-slot');
        if (slot) {
          slot.classList.remove('is-rattling');
          void slot.offsetWidth;
          slot.classList.add('is-rattling');
        }
        showSealNote(dayNum);
      }
    });
  }

  document.getElementById('latest-door').addEventListener('click', () => openDossier(state.calendar.meta.openThroughDay));

  // Cards and rows are redrawn by filters and search, so listen on their containers
  for (const id of ['wave-grid', 'timeline-list']) {
    document.getElementById(id).addEventListener('click', (e) => {
      const { openWave, jumpWave, jumpDay } = e.target.closest('button')?.dataset ?? {};
      if (openWave) openWaveDossier(openWave);
      if (jumpDay) jumpToDay(Number(jumpDay));
      if (jumpWave) {
        switchTab('wave', false);
        openWaveDossier(jumpWave);
      }
    });
  }

  wireFilter('data-wave-filter', (value) => { state.waveFilter = value; renderWave(); });
  wireFilter('data-filter', (value) => { state.archiveFilter = value; renderArchives(); });

  // Easter Egg #3: "password123" / "admin" search trap (input has NO placeholder!)
  const search = document.getElementById('archive-search');
  if (search) {
    search.addEventListener('input', (e) => {
      state.archiveQuery = e.target.value;
      const lower = state.archiveQuery.trim().toLowerCase();
      if (lower === 'password123' || lower === 'qwerty' || lower === 'admin') {
        showToast('Ha ha ha. The kookaburra heard that password and wept.');
      }
      renderArchives();
    });
  }

  const shareCopyBtn = document.getElementById('share-copy-btn');
  if (shareCopyBtn) {
    shareCopyBtn.addEventListener('click', async () => {
      if (navigator.share) {
        try {
          await navigator.share({ title: document.title, url: shareableUrl() });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      copyLink('Copied calendar link. Share responsibly.');
    });
  }

  const dialog = document.getElementById('dossier-dialog');
  if (dialog) {
    dialog.addEventListener('click', (e) => { if (e.target === dialog) closeDossier(); });
    dialog.addEventListener('cancel', (e) => { e.preventDefault(); closeDossier(); });
    // Browsers may force a second Escape through without a cancel event. 'close' arrives late,
    // so ignore it if another door has been opened in the meantime.
    dialog.addEventListener('close', () => { if (!dialog.open && (state.activeDay || state.activeWaveId)) closeDossier(); });
  }

  document.addEventListener('keydown', (e) => {
    if (!state.activeDay || !state.calendar) return;
    // Alt+Left is the browser's own Back shortcut, so leave every key combination alone
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.target.matches('input')) return;
    const maxDay = state.calendar.meta.openThroughDay;
    if (e.key === 'ArrowLeft' && state.activeDay > 1) openDossier(state.activeDay - 1);
    if (e.key === 'ArrowRight' && state.activeDay < maxDay) openDossier(state.activeDay + 1);
  });
}

function openFromHash() {
  const hash = window.location.hash;
  const dayMatch = hash.match(/^#day-(\d+)$/);
  const waveMatch = hash.match(/^#wave-(.+)$/);
  // Sealed doors and mistyped links open nothing, so an earlier door must not stay on screen
  const opensNothing = (dayMatch && !state.calendar.days.some((d) => d.day === Number(dayMatch[1]) && d.status !== 'sealed'))
    || (waveMatch && !state.wave.entries.some((e) => e.id === waveMatch[1]));
  if (opensNothing && (state.activeDay || state.activeWaveId)) closeDossier();

  if (dayMatch) {
    switchTab('calendar', false);
    openDossier(Number(dayMatch[1]));
    showSealNote(Number(dayMatch[1]));
  } else if (waveMatch) {
    switchTab('wave', false);
    openWaveDossier(waveMatch[1]);
  } else if (hash === '' || TABS.includes(hash.slice(1))) {
    // An empty hash is the plain address, which Back returns to after the first door
    if (state.activeDay || state.activeWaveId) closeDossier();
    if (hash) switchTab(hash.slice(1));
  }
}

async function boot() {
  const frame = document.getElementById('botanical-frame');
  if (frame) frame.innerHTML = renderStorybookCorners();

  initMotes();
  wireEvents();
  initEasterEggs();
  renderGuide();

  try {
    const [calRes, waveRes, medRes] = await Promise.all([
      fetch('data/incidents.json'),
      fetch('data/wave-2026.json'),
      fetch('data/media-2026.json')
    ]);
    if (!calRes.ok || !waveRes.ok || !medRes.ok) throw new Error('Failed to load JSON data');
    state.calendar = await calRes.json();
    state.wave = await waveRes.json();
    state.media = await medRes.json();

    renderCounter();
    renderCalendar();
    renderWave();
    renderArchives();

    openFromHash();
    window.addEventListener('hashchange', openFromHash);
    // Whatever moved the address, any entry that Back could have used is now behind us
    window.addEventListener('popstate', () => { state.backCloses = false; });
  } catch (err) {
    console.error(err);
    // Protect Yourself still works, because its text is in this file
    for (const id of ['calendar-grid', 'wave-grid', 'timeline-list']) {
      document.getElementById(id).innerHTML = '<p class="archive-empty" style="grid-column:1/-1">Could not load data. Check your connection, then reload the page.</p>';
    }
  }
}

boot();
