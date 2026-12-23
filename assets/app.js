import {
  renderStorybookCorners,
  getDoorArt,
  getSealedArt,
  getGuideArt,
  renderSwoopingMagpie,
  renderPeekingPossum
} from './fairy-art.js';

const STORAGE = {
  opened: 'au-advent-2026-opened-v5'
};

// Purely visual & informational guide (no checkboxes or progress buttons)
const GUIDE_PLATES = [
  {
    id: 'credit-freeze',
    num: 'Plate I',
    title: 'The Velvet Credit Freeze',
    body: 'You cannot stop a lender archiving your old driver’s licence, so make it useless to borrow against. Request a free 21-day credit ban at both Equifax and Experian (illion is incorporated with Experian).',
    links: [
      { label: 'Equifax', url: 'https://www.equifax.com.au/' },
      { label: 'Experian (+ illion)', url: 'https://www.experian.com.au/' }
    ]
  },
  {
    id: 'golden-passkey',
    num: 'Plate II',
    title: 'The Golden Passkey',
    body: 'Your retirement deserves better than a password retired from a 2014 forum. Pair a password manager with passkeys or authenticator-app MFA across email, banking, and super.',
    links: [
      { label: 'ASD / ACSC MFA', url: 'https://www.cyber.gov.au/' },
      { label: 'Have I Been Pwned', url: 'https://haveibeenpwned.com/' }
    ]
  },
  {
    id: 'mygov-hearth',
    num: 'Plate III',
    title: 'Guarding the myGov Hearth',
    body: 'Put tax, Medicare, and Centrelink behind myID or passkeys. Despite what your inbox insists, the ATO has never once texted you a friendly sign-in link.',
    links: [
      { label: 'myGov Security', url: 'https://my.gov.au/' },
      { label: 'Services Australia', url: 'https://www.servicesaustralia.gov.au/' }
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
      { label: 'ACSC Phishing Guide', url: 'https://www.cyber.gov.au/' },
      { label: 'OAIC Privacy Rights', url: 'https://www.oaic.gov.au/' }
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
      { label: 'OAIC', url: 'https://www.oaic.gov.au/' }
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
  calendar: null,
  wave: null,
  media: null,
  opened: loadSet(STORAGE.opened),
  waveFilter: 'all',
  archiveFilter: 'all',
  archiveQuery: '',
  activeDay: null,
  activeWaveId: null,
  lastFocused: null,
  plaqueClicks: 0,
  dropcapHits: 0,
  litStars: new Set(),
  possumIndex: 0
};

function loadSet(key) {
  try {
    const raw = localStorage.getItem(key);
    const arr = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function saveSet(key, set) {
  try { localStorage.setItem(key, JSON.stringify([...set])); } catch { /* ignore */ }
}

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
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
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
  const digits = String(state.calendar.meta.daysSinceLastMajorBreach).padStart(2, '0');
  document.querySelectorAll('.flap-digit').forEach((el, i) => { el.textContent = digits[i]; });
}

/* ---------- View Transitions Tab Switch ---------- */
function switchTab(nextTab, pushHash = true) {
  if (!['calendar', 'wave', 'archives', 'protect'].includes(nextTab)) return;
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
  if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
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
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (slot && !reduced && !state.opened.has(dayNum)) {
    slot.classList.add('is-swinging');
    setTimeout(() => {
      openDossier(dayNum);
      setTimeout(() => slot.classList.remove('is-swinging'), 300);
    }, 340);
  } else {
    openDossier(dayNum);
  }
}

/* ---------- Render Incident Dossier or Style A Printable Postcard ---------- */
// @page rules cannot be scoped to an element, so only add the 6x4 sheet when it is needed
function setPostcardPage(on) {
  document.getElementById('postcard-page')?.remove();
  if (!on) return;
  const style = document.createElement('style');
  style.id = 'postcard-page';
  style.textContent = '@page { size: 6in 4in; margin: 0.14in; }';
  document.head.append(style);
}

// Prev/Next rebuilds the dialog, so put keyboard focus back on the same control
function restoreDialogFocus(focusId) {
  if (!focusId) return;
  const btn = document.getElementById(focusId);
  (btn && !btn.disabled ? btn : document.getElementById('dossier-close'))?.focus();
}

function openDossier(dayNum) {
  if (!state.calendar) return;
  const item = state.calendar.days.find((d) => d.day === dayNum && (d.status === 'openable' || d.status === 'postcard'));
  if (!item) return;

  const dialog = document.getElementById('dossier-dialog');
  const body = document.getElementById('dossier-body');
  if (!dialog || !body) return;

  const focusId = dialog.open ? document.activeElement?.id : null;
  if (!dialog.open) state.lastFocused = document.activeElement;
  state.activeDay = dayNum;
  state.activeWaveId = null;
  state.opened.add(dayNum);
  saveSet(STORAGE.opened, state.opened);
  renderCalendar();

  const maxDay = state.calendar.meta.openThroughDay;
  setPostcardPage(item.status === 'postcard');

  if (item.status === 'postcard') {
    dialog.classList.add('is-postcard-dialog');
    body.innerHTML = `
      <div class="dossier-inner">
        <div class="dossier-ribbon">Breach-Free Postcard, ${esc(item.dateLabel)}</div>
        <button type="button" class="dossier-close" id="dossier-close" aria-label="Close postcard">×</button>

        <article class="postcard-sheet" id="printable-postcard">
          <img class="pc-flora pc-flora-tl" src="assets/medieval/corner-tl.webp" alt="" aria-hidden="true" />
          <img class="pc-flora pc-flora-br" src="assets/medieval/corner-br.webp" alt="" aria-hidden="true" />
          <div class="pc-left">
            <div class="pc-arch-frame">${getDoorArt(item.iconId)}</div>
            <div class="pc-date">${esc(item.dateLabel)}</div>
            <div class="pc-foot">The 2026 Australian Security Advent Calendar</div>
          </div>
          <div class="pc-right">
            <div class="pc-postal-head">
              <div class="pc-postmark">${esc(item.postmark || '0 LEAKS\nDEC 2026')}</div>
              <div class="pc-stamp">
                <img src="assets/apple-touch-icon.png" alt="Medieval padlock wombat postage stamp" width="60" height="60" />
              </div>
            </div>
            <h2 class="pc-greeting" id="dossier-title">${esc(item.greeting || 'Merry Christmas & Happy New Year')}</h2>
            <p class="pc-message">${esc(item.body)}</p>
            <div class="pc-lines">
              <label class="pc-line-row"><span>To</span><input type="text" aria-label="Postcard recipient" /></label>
              <label class="pc-line-row"><span>From</span><input type="text" aria-label="Postcard sender" /></label>
            </div>
          </div>
        </article>

        <div class="dossier-footer">
          <button type="button" class="dossier-nav-btn" id="prev-day" ${dayNum <= 1 ? 'disabled style="visibility:hidden"' : ''}>← Day ${String(Math.max(dayNum - 1, 1)).padStart(2, '0')}</button>
          <div class="postcard-actions">
            <button type="button" class="pc-print-btn" id="print-postcard">Print 6×4 Postcard</button>
            <button type="button" class="dossier-nav-btn" id="copy-day">Copy link</button>
          </div>
          <button type="button" class="dossier-nav-btn" id="next-day" ${dayNum >= maxDay ? 'disabled' : ''}>Day ${String(dayNum + 1).padStart(2, '0')} →</button>
        </div>
      </div>
    `;
    document.getElementById('print-postcard').addEventListener('click', () => window.print());
  } else {
    dialog.classList.remove('is-postcard-dialog');
    const catLabel = item.categoryLabel || CATEGORY_LABELS[item.category] || item.category;
    body.innerHTML = `
      <div class="dossier-inner">
        <div class="dossier-ribbon">Day ${String(item.day).padStart(2, '0')}, ${esc(item.dateLabel)}</div>
        <button type="button" class="dossier-close" id="dossier-close" aria-label="Close dossier">×</button>

        <div class="dossier-grid">
          <div class="dossier-art-frame">
            ${getDoorArt(item.iconId)}
            <div class="dossier-learn">Lesson: ${esc(item.learningPoint)}</div>
          </div>
          <div class="dossier-content">
            <span class="dossier-pill">${esc(catLabel)}</span>
            <h2 id="dossier-title">${esc(item.title)}</h2>
            <p class="dossier-wit">${esc(item.witHeadline)}</p>
            <p class="dossier-story">${esc(item.story)}</p>

            <div class="receipts-box">
              <div class="receipts-heading">The Receipts (Verified ${esc(state.calendar.meta.lastAudited)})</div>
              <div class="receipts-grid">
                <div class="receipt-item"><span>Scale</span><strong>${esc(item.scale)}</strong></div>
                <div class="receipt-item"><span>Date</span><strong>${esc(item.incidentDate)}</strong></div>
                <div class="receipt-item"><span>Vector</span><strong>${esc(item.rootCause)}</strong></div>
                <div class="receipt-item"><span>Status</span><strong>${esc(item.regulatorStatus)}</strong></div>
              </div>
            </div>

            <div class="countermeasure-box">
              <span>60-Second Countermeasure: ${esc(item.countermeasureTitle)}</span>
              <p>${esc(item.countermeasureBody)}</p>
            </div>

            <div class="dossier-sources">
              ${item.sources.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.label)}" aria-label="${esc(`${s.publisher}: ${s.label}`)}">${esc(s.publisher)} ↗</a>`).join('')}
            </div>
          </div>
        </div>

        <div class="dossier-footer">
          <button type="button" class="dossier-nav-btn" id="prev-day" ${dayNum <= 1 ? 'disabled style="visibility:hidden"' : ''}>← Day ${String(Math.max(dayNum - 1, 1)).padStart(2, '0')}</button>
          <button type="button" class="dossier-nav-btn" id="copy-day">Copy link</button>
          <button type="button" class="dossier-nav-btn" id="next-day" ${dayNum >= maxDay ? 'disabled' : ''}>Day ${String(dayNum + 1).padStart(2, '0')} →</button>
        </div>
      </div>
    `;
  }

  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  history.replaceState(null, '', `#day-${dayNum}`);

  restoreDialogFocus(focusId);
  document.getElementById('dossier-close').addEventListener('click', closeDossier);
  document.getElementById('prev-day').addEventListener('click', () => { if (dayNum > 1) openDossier(dayNum - 1); });
  document.getElementById('next-day').addEventListener('click', () => { if (dayNum < maxDay) openDossier(dayNum + 1); });
  document.getElementById('copy-day').addEventListener('click', async () => {
    const url = `${window.location.origin}${window.location.pathname}#day-${dayNum}`;
    try { await navigator.clipboard.writeText(url); showToast(`Copied Day ${String(dayNum).padStart(2, '0')}. Ideal conversation starter for Christmas lunch.`); }
    catch { showToast(url); }
  });
}

/* ---------- Render Tab 2: The 2026 Wave ---------- */
function renderWave() {
  const grid = document.getElementById('wave-grid');
  if (!grid || !state.wave) return;

  const items = state.wave.entries.filter((entry) => state.waveFilter === 'all' || entry.period === state.waveFilter);
  if (items.length === 0) {
    grid.innerHTML = `<div class="archive-empty" style="grid-column:1/-1">No 2026 wave items in this filter.</div>`;
    return;
  }

  grid.innerHTML = items.map((e) => {
    const catLabel = e.categoryLabel || CATEGORY_LABELS[e.category] || e.category;
    return `
      <article class="wave-card">
        <div class="wave-card-top">
          <div class="wave-thumb">${getDoorArt(e.iconId)}</div>
          <div class="wave-meta">
            <span class="t-badge t-badge-${esc(e.category)}">${esc(catLabel)}</span>
            <span class="wave-date">${esc(e.dateLabel)}</span>
          </div>
        </div>
        <h3>${esc(e.title)}</h3>
        <p class="wave-wit">${esc(e.witHeadline)}</p>
        <div class="wave-card-actions">
          <button type="button" class="open-door-chip" style="margin-left:0;" data-open-wave="${esc(e.id)}">Open Dossier →</button>
          ${e.jumpToDay ? `<button type="button" class="media-chip" data-jump-day="${e.jumpToDay}">Day ${String(e.jumpToDay).padStart(2, '0')} ↗</button>` : ''}
        </div>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-open-wave]').forEach((btn) => {
    btn.addEventListener('click', () => openWaveDossier(btn.dataset.openWave));
  });
  grid.querySelectorAll('[data-jump-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchTab('calendar', false);
      openDossier(Number(btn.dataset.jumpDay));
    });
  });
}

function openWaveDossier(waveId) {
  if (!state.wave) return;
  const item = state.wave.entries.find((e) => e.id === waveId);
  if (!item) return;

  const dialog = document.getElementById('dossier-dialog');
  const body = document.getElementById('dossier-body');
  if (!dialog || !body) return;

  const focusId = dialog.open ? document.activeElement?.id : null;
  if (!dialog.open) state.lastFocused = document.activeElement;
  state.activeDay = null;
  state.activeWaveId = waveId;
  dialog.classList.remove('is-postcard-dialog');
  setPostcardPage(false);

  const catLabel = item.categoryLabel || CATEGORY_LABELS[item.category] || item.category;
  body.innerHTML = `
    <div class="dossier-inner">
      <div class="dossier-ribbon">The 2026 Wave, ${esc(item.dateLabel)}</div>
      <button type="button" class="dossier-close" id="dossier-close" aria-label="Close dossier">×</button>

      <div class="dossier-grid">
        <div class="dossier-art-frame">
          ${getDoorArt(item.iconId)}
          <div class="dossier-learn">Lesson: ${esc(item.learningPoint)}</div>
        </div>
        <div class="dossier-content">
          <span class="dossier-pill">${esc(catLabel)}</span>
          <h2 id="dossier-title">${esc(item.title)}</h2>
          <p class="dossier-wit">${esc(item.witHeadline)}</p>
          <p class="dossier-story">${esc(item.story)}</p>

          <div class="receipts-box">
            <div class="receipts-heading">The Receipts (Verified ${esc(state.wave.meta.lastAudited)})</div>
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
            ${item.sources.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer" title="${esc(s.label)}" aria-label="${esc(`${s.publisher}: ${s.label}`)}">${esc(s.publisher)} ↗</a>`).join('')}
          </div>
        </div>
      </div>

      <div class="dossier-footer">
        <button type="button" class="dossier-nav-btn" id="close-wave">← Back to 2026 Wave</button>
        <button type="button" class="dossier-nav-btn" id="copy-wave">Copy link</button>
        ${item.jumpToDay ? `<button type="button" class="open-door-chip" style="margin-left:0;" id="jump-wave-day">Open Day ${String(item.jumpToDay).padStart(2, '0')} →</button>` : '<span></span>'}
      </div>
    </div>
  `;

  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  history.replaceState(null, '', `#wave-${waveId}`);

  document.getElementById('dossier-close').addEventListener('click', closeDossier);
  document.getElementById('close-wave').addEventListener('click', closeDossier);
  const jumpBtn = document.getElementById('jump-wave-day');
  if (jumpBtn) {
    jumpBtn.addEventListener('click', () => {
      switchTab('calendar', false);
      openDossier(Number(item.jumpToDay));
    });
  }
  document.getElementById('copy-wave').addEventListener('click', async () => {
    const url = `${window.location.origin}${window.location.pathname}#wave-${waveId}`;
    try { await navigator.clipboard.writeText(url); showToast('Copied 2026 Wave dossier link.'); }
    catch { showToast(url); }
  });
}

function closeDossier() {
  const dialog = document.getElementById('dossier-dialog');
  const dayNum = state.activeDay;
  if (dialog?.open) dialog.close();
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

/* ---------- Render Tab 3: Media Archives (Strictly 2026) ---------- */
function renderArchives() {
  const list = document.getElementById('timeline-list');
  if (!list || !state.media) return;

  const q = state.archiveQuery.trim().toLowerCase();
  const rows = state.media.entries.filter((entry) => {
    const matchFilter =
      state.archiveFilter === 'all' ||
      (state.archiveFilter === 'dec2026' ? entry.period === 'dec2026' : entry.category === state.archiveFilter);
    if (!matchFilter) return false;
    if (!q) return true;
    const hay = `${entry.dateDisplay} ${entry.headline} ${entry.summary} ${entry.affected} ${entry.articles.map((a) => a.outlet).join(' ')}`.toLowerCase();
    return hay.includes(q);
  });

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
          ${e.articles.map((a) => `<a class="media-chip" href="${esc(a.url)}" target="_blank" rel="noopener noreferrer">${esc(a.outlet)} ↗</a>`).join('')}
          ${e.relatedDay ? `<button type="button" class="open-door-chip" data-jump-day="${e.relatedDay}">Open Door ${String(e.relatedDay).padStart(2, '0')} →</button>` : e.relatedWaveId ? `<button type="button" class="open-door-chip" data-jump-wave="${esc(e.relatedWaveId)}">Open in 2026 Wave →</button>` : ''}
        </div>
      </div>
    </article>
  `).join('');

  list.querySelectorAll('[data-jump-day]').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchTab('calendar', false);
      openDossier(Number(btn.dataset.jumpDay));
    });
  });
  list.querySelectorAll('[data-jump-wave]').forEach((btn) => {
    btn.addEventListener('click', () => {
      switchTab('wave', false);
      openWaveDossier(btn.dataset.jumpWave);
    });
  });
}

/* ---------- Render Tab 4: Protect Yourself (Informational Only) ---------- */
function renderGuide() {
  const grid = document.getElementById('guide-grid');
  if (!grid) return;
  grid.innerHTML = GUIDE_PLATES.map((plate) => `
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
      const digits = String(daysNum).padStart(2, '0');
      state.plaqueClicks += 1;
      if (state.plaqueClicks >= 5) {
        state.plaqueClicks = 0;
        runSplitFlap(digits, ['07', '05', '02', '01']);
        showToast(
          daysNum === 0
            ? 'Checked the ASX and Canberra again. Still 00. Nobody panic-buy.'
            : `Checked the ASX again. Still ${digits} quiet day(s). Touch wood.`
        );
      } else {
        runSplitFlap(digits);
        showToast(
          daysNum === 0
            ? `Checked again. Back to 00 ${state.calendar?.meta?.lastMajorBreachNote ?? ''}`.trim()
            : `Checked again. ${digits} quiet day(s) and counting.`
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

  document.querySelectorAll('[data-wave-filter]').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.waveFilter = pill.dataset.waveFilter;
      document.querySelectorAll('[data-wave-filter]').forEach((p) => {
        p.setAttribute('aria-pressed', p === pill ? 'true' : 'false');
      });
      renderWave();
    });
  });

  document.querySelectorAll('[data-filter]').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.archiveFilter = pill.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach((p) => {
        p.setAttribute('aria-pressed', p === pill ? 'true' : 'false');
      });
      renderArchives();
    });
  });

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
      const shareUrl = window.location.href;
      if (navigator.share) {
        try {
          await navigator.share({ title: document.title, url: shareUrl });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast('Copied calendar link. Share responsibly.');
      } catch {
        showToast(shareUrl);
      }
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
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return;
    const maxDay = state.calendar.meta.openThroughDay;
    if (e.key === 'ArrowLeft' && state.activeDay > 1) openDossier(state.activeDay - 1);
    if (e.key === 'ArrowRight' && state.activeDay < maxDay) openDossier(state.activeDay + 1);
  });
}

function openFromHash() {
  const hash = window.location.hash;
  const dayMatch = hash.match(/^#day-(\d+)$/);
  const waveMatch = hash.match(/^#wave-(.+)$/);
  if (dayMatch) {
    switchTab('calendar', false);
    openDossier(Number(dayMatch[1]));
    showSealNote(Number(dayMatch[1]));
  } else if (waveMatch) {
    switchTab('wave', false);
    openWaveDossier(waveMatch[1]);
  } else if (['#calendar', '#wave', '#archives', '#protect'].includes(hash)) {
    if (state.activeDay || state.activeWaveId) closeDossier();
    switchTab(hash.slice(1));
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
  } catch (err) {
    const grid = document.getElementById('calendar-grid');
    if (grid) {
      grid.innerHTML = `<div class="archive-empty" style="grid-column:1/-1">Could not load data (${esc(err.message)}). Serve locally with <code>python -m http.server 8000</code>.</div>`;
    }
  }
}

boot();
