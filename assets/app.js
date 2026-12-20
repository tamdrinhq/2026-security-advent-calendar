import { renderBotanicalCorner, renderTitleCrest, getDoorArt, getAlmanacArt } from './art.js';

const STORAGE = {
  opened: 'au-advent-2026-opened-v3',
  rituals: 'au-advent-2026-rituals-v3'
};

const ALMANAC_PLATES = [
  {
    id: 'credit-freeze',
    title: 'I. The Velvet Credit Freeze',
    body: 'Block fraudulent loans and mobile plans in your name—even if a breached lender kept your 2009 licence. Free 21-day ban (extendable to 12 months with a ReportCyber ref).',
    links: [
      { label: 'Equifax', url: 'https://www.equifax.com.au/' },
      { label: 'Experian (+ illion)', url: 'https://www.experian.com.au/' }
    ]
  },
  {
    id: 'golden-passkey',
    title: 'II. The Golden Passkey',
    body: 'Kill credential stuffing for good. Replace reused passwords across email, banking, and super with unique manager-generated logins, passkeys, or authenticator-app MFA.',
    links: [
      { label: 'ASD / ACSC MFA', url: 'https://www.cyber.gov.au/' },
      { label: 'HIBP Check', url: 'https://haveibeenpwned.com/' }
    ]
  },
  {
    id: 'mygov-hearth',
    title: 'III. Guarding the myGov Hearth',
    body: 'Your myGov connects tax, Medicare, and Centrelink. Enable Digital ID (myID) or passkey sign-in and turn on login alerts. Agencies never text direct sign-in links.',
    links: [
      { label: 'myGov Security', url: 'https://my.gov.au/' },
      { label: 'Services Australia', url: 'https://www.servicesaustralia.gov.au/' }
    ]
  },
  {
    id: 'unverified-texts',
    title: 'IV. Unwrapping ‘Unverified’ Texts',
    body: 'From 1 July 2026, ACMA’s SMS Sender ID Register stamps unregistered alphanumeric brand texts as ‘Unverified’. Quarantine them—and set a quirky family code word against AI voice clones.',
    links: [
      { label: 'ACMA Register', url: 'https://www.acma.gov.au/sms-sender-id-register' },
      { label: 'Scamwatch', url: 'https://www.scamwatch.gov.au/' }
    ]
  },
  {
    id: 'burner-alias',
    title: 'V. The Art of the Burner Alias',
    body: 'When product-review or loyalty vendors leak, compartmentalised email aliases and guest checkout keep purchase-history phishing far away from your primary inbox.',
    links: [
      { label: 'ACSC Phishing Tips', url: 'https://www.cyber.gov.au/' },
      { label: 'OAIC Rights', url: 'https://www.oaic.gov.au/' }
    ]
  },
  {
    id: 'helpdesk-bell',
    title: 'VI. The Emergency Helpdesk Bell',
    body: 'Keep Australia’s free, official recovery lines close: IDCARE 1800 595 160 · ReportCyber 1300 CYBER1 · Services Australia Scams 1800 941 126 · Scamwatch · OAIC.',
    links: [
      { label: 'IDCARE', url: 'https://www.idcare.org/' },
      { label: 'ReportCyber', url: 'https://www.cyber.gov.au/report-and-recover/report' },
      { label: 'OAIC', url: 'https://www.oaic.gov.au/' }
    ]
  }
];

const DOOR_THEMES = ['door-theme-pine', 'door-theme-cream', 'door-theme-crimson', 'door-theme-pine'];

const CATEGORY_LABELS = {
  breach: 'Data Breach',
  outage: 'Outage · No Leak',
  privacy: 'Privacy & Law',
  scam: 'Scams & AI'
};

const state = {
  tab: 'calendar',
  calendar: null,
  media: null,
  opened: loadSet(STORAGE.opened),
  rituals: loadSet(STORAGE.rituals),
  archiveFilter: 'all',
  archiveQuery: '',
  activeDay: null,
  lastFocused: null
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
  try {
    localStorage.setItem(key, JSON.stringify([...set]));
  } catch { /* ignore private mode */ }
}

function esc(v) {
  return String(v ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('is-visible');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove('is-visible'), 3000);
}

/* ---------- Ambient Starlight Canvas (respects reduced motion) ---------- */
function initStarlight() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const canvas = document.getElementById('starlight-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w = 0;
  let h = 0;
  let mouseX = 0;
  let mouseY = 0;

  const motes = Array.from({ length: 44 }, (_, i) => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.7 + Math.random() * 1.6,
    speed: 0.008 + Math.random() * 0.018,
    phase: Math.random() * Math.PI * 2,
    depth: 0.3 + (i % 5) * 0.2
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
  window.addEventListener('pointermove', (e) => {
    mouseX = (e.clientX / w - 0.5) * 14;
    mouseY = (e.clientY / h - 0.5) * 10;
  }, { passive: true });

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    const sec = t * 0.001;
    for (const m of motes) {
      const y = ((m.y - sec * m.speed * 0.06) % 1 + 1) % 1;
      const alpha = 0.22 + 0.52 * (0.5 + 0.5 * Math.sin(sec * 1.4 + m.phase));
      const px = m.x * w + mouseX * m.depth;
      const py = y * h + mouseY * m.depth;
      ctx.beginPath();
      ctx.arc(px, py, m.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(246, 222, 158, ${alpha.toFixed(3)})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }
  requestAnimationFrame(draw);
}

/* ---------- Animated Mechanical Split-Flap Counter ---------- */
function runSplitFlap(target = '00') {
  const digits = document.querySelectorAll('.flap-digit');
  if (digits.length < 2) return;
  const sequence = ['31', '14', '07', '03', '01', target];
  sequence.forEach((val, idx) => {
    setTimeout(() => {
      digits[0].textContent = val[0];
      digits[1].textContent = val[1];
      digits.forEach((d) => {
        d.classList.remove('is-flipping');
        void d.offsetWidth;
        d.classList.add('is-flipping');
      });
    }, 260 + idx * 145);
  });
}

/* ---------- View Transitions Tab Switching ---------- */
function switchTab(nextTab, pushHash = true) {
  if (!['calendar', 'archive', 'protect'].includes(nextTab)) return;
  const apply = () => {
    state.tab = nextTab;
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.setAttribute('aria-selected', btn.dataset.tab === nextTab ? 'true' : 'false');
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

/* ---------- Render Tab 1: 25-Day Advent Calendar ---------- */
function renderCalendar() {
  const grid = document.getElementById('calendar-grid');
  if (!grid || !state.calendar) return;

  const todayNum = state.calendar.meta.openThroughDay || 20;

  grid.innerHTML = state.calendar.days.map((item, idx) => {
    const isSealed = item.status === 'sealed';
    const isToday = item.day === todayNum;
    const isOpened = state.opened.has(item.day);

    if (isSealed) {
      return `
        <div class="door-slot is-sealed" data-slot="${item.day}">
          <button type="button" class="door-btn" data-sealed="${item.day}" aria-label="Day ${item.day} December 2026 — sealed until ${esc(item.dateLabel)}">
            <span class="ribbon-h" aria-hidden="true"></span>
            <span class="ribbon-v" aria-hidden="true"></span>
            <span class="wax-seal">${item.day}</span>
            <span class="seal-tag">Sealed · ${item.day} Dec</span>
          </button>
        </div>
      `;
    }

    const theme = isToday ? 'door-theme-pine' : DOOR_THEMES[idx % DOOR_THEMES.length];
    const tag = isToday
      ? '<span class="door-tag door-tag-today">Today</span>'
      : isOpened
        ? '<span class="door-tag">Opened</span>'
        : `<span class="door-tag">${esc(item.category === 'outage' ? 'Outage' : item.category)}</span>`;

    return `
      <div class="door-slot ${isToday ? 'is-today' : ''}" data-slot="${item.day}">
        <div class="door-cavity" aria-hidden="true">
          <span class="cavity-kicker">${esc(item.dateLabel)}</span>
          <span class="cavity-title">${esc(item.title)}</span>
        </div>
        <button type="button" class="door-btn ${theme}" data-open="${item.day}" aria-label="Open Day ${item.day}: ${esc(item.title)}">
          <div class="door-header">
            <span class="door-num">${String(item.day).padStart(2, '0')}</span>
            ${tag}
          </div>
          <div class="door-art-wrap">${getDoorArt(item.iconId)}</div>
          <div class="door-caption">${esc(item.tagline)}</div>
        </button>
      </div>
    `;
  }).join('');

  // Subtle magnetic 3D tilt on hover
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    grid.querySelectorAll('.door-btn[data-open]').forEach((btn) => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        btn.style.setProperty('--ry', `${(x * 9).toFixed(2)}deg`);
        btn.style.setProperty('--rx', `${(-y * 9).toFixed(2)}deg`);
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.setProperty('--ry', '0deg');
        btn.style.setProperty('--rx', '0deg');
      });
    });
  }
}

/* ---------- Open 3D Door -> Storybook Dossier Modal ---------- */
function triggerDoorOpen(dayNum) {
  const slot = document.querySelector(`.door-slot[data-slot="${dayNum}"]`);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (slot && !reduced && !state.opened.has(dayNum)) {
    slot.classList.add('is-swinging');
    setTimeout(() => {
      openDossier(dayNum);
      setTimeout(() => slot.classList.remove('is-swinging'), 350);
    }, 360);
  } else {
    openDossier(dayNum);
  }
}

function openDossier(dayNum) {
  if (!state.calendar) return;
  const item = state.calendar.days.find((d) => d.day === dayNum && d.status === 'openable');
  if (!item) return;

  const dialog = document.getElementById('dossier-dialog');
  if (!dialog) return;

  if (!dialog.open) state.lastFocused = document.activeElement;
  state.activeDay = dayNum;
  state.opened.add(dayNum);
  saveSet(STORAGE.opened, state.opened);
  renderCalendar();

  const catLabel = CATEGORY_LABELS[item.category] || item.category;
  const maxDay = state.calendar.meta.openThroughDay || 20;

  dialog.innerHTML = `
    <div class="dossier-inner">
      <div class="dossier-ribbon">Day ${String(item.day).padStart(2, '0')} · ${esc(item.dateLabel)}</div>
      <button type="button" class="dossier-close" id="dossier-close" aria-label="Close dossier">×</button>

      <div class="dossier-grid">
        <div class="dossier-art-frame">
          ${getDoorArt(item.iconId)}
          <div class="dossier-learn">Lesson: ${esc(item.learningPoint)}</div>
        </div>
        <div class="dossier-content">
          <span class="dossier-pill">${esc(catLabel)}${item.is2026Wave ? ' · 2026 Wave' : ''}</span>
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
            <span>60-Second Countermeasure · ${esc(item.countermeasureTitle)}</span>
            <p>${esc(item.countermeasureBody)}</p>
          </div>

          <div class="dossier-sources">
            ${item.sources.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.publisher)} ↗</a>`).join('')}
          </div>
        </div>
      </div>

      <div class="dossier-footer">
        <button type="button" class="dossier-nav-btn" id="prev-day" ${dayNum <= 1 ? 'disabled' : ''}>← Day ${String(dayNum - 1).padStart(2, '0')}</button>
        <button type="button" class="dossier-nav-btn" id="copy-day">Copy link</button>
        <button type="button" class="dossier-nav-btn" id="next-day" ${dayNum >= maxDay ? 'disabled' : ''}>Day ${String(dayNum + 1).padStart(2, '0')} →</button>
      </div>
    </div>
  `;

  if (!dialog.open) dialog.showModal();
  history.replaceState(null, '', `#day-${dayNum}`);

  document.getElementById('dossier-close').addEventListener('click', closeDossier);
  document.getElementById('prev-day').addEventListener('click', () => { if (dayNum > 1) openDossier(dayNum - 1); });
  document.getElementById('next-day').addEventListener('click', () => { if (dayNum < maxDay) openDossier(dayNum + 1); });
  document.getElementById('copy-day').addEventListener('click', async () => {
    const url = `${window.location.origin}${window.location.pathname}#day-${dayNum}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast(`Copied link to Day ${String(dayNum).padStart(2, '0')}.`);
    } catch {
      showToast(url);
    }
  });
}

function closeDossier() {
  const dialog = document.getElementById('dossier-dialog');
  if (dialog && dialog.open) dialog.close();
  state.activeDay = null;
  history.replaceState(null, '', `#${state.tab}`);
  if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
    state.lastFocused.focus();
  }
}

/* ---------- Render Tab 2: 2026-Only Media Archive by Day ---------- */
function renderArchive() {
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
    list.innerHTML = `<div class="archive-empty">No 2026 press entries match “${esc(state.archiveQuery)}”. Unlike breach disclosures, try clearing your search.</div>`;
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
          ${e.relatedDay ? `<button type="button" class="open-door-chip" data-jump-day="${e.relatedDay}">Open Door ${String(e.relatedDay).padStart(2, '0')} →</button>` : ''}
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
}

/* ---------- Render Tab 3: Illuminated Australian Cyber Survival Almanac ---------- */
function renderAlmanac() {
  const grid = document.getElementById('almanac-grid');
  const countEl = document.getElementById('ritual-count');
  const barEl = document.getElementById('ritual-bar');
  if (!grid) return;

  const doneCount = state.rituals.size;
  if (countEl) countEl.textContent = `${doneCount} of ${ALMANAC_PLATES.length} Completed`;
  if (barEl) barEl.style.width = `${Math.round((doneCount / ALMANAC_PLATES.length) * 100)}%`;

  grid.innerHTML = ALMANAC_PLATES.map((plate) => {
    const done = state.rituals.has(plate.id);
    return `
      <article class="almanac-plate ${done ? 'is-done' : ''}">
        <h3>${esc(plate.title)}</h3>
        ${getAlmanacArt(plate.id)}
        <p>${esc(plate.body)}</p>
        <div class="almanac-links">
          ${plate.links.map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join('')}
        </div>
        <button type="button" class="ritual-btn" data-ritual="${plate.id}" aria-pressed="${done ? 'true' : 'false'}">
          ${done ? '✓ Completed' : 'Mark Ritual Done'}
        </button>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-ritual]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.ritual;
      if (state.rituals.has(id)) state.rituals.delete(id);
      else state.rituals.add(id);
      saveSet(STORAGE.rituals, state.rituals);
      renderAlmanac();
    });
  });
}

function wireEvents() {
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  const plaque = document.getElementById('breach-plaque');
  if (plaque) {
    plaque.addEventListener('click', () => {
      runSplitFlap('00');
      showToast('Checked the news again. Still 00 days. Update your phone anyway.');
    });
  }

  const grid = document.getElementById('calendar-grid');
  if (grid) {
    grid.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open]');
      if (openBtn) {
        triggerDoorOpen(Number(openBtn.dataset.open));
        return;
      }
      const sealedBtn = e.target.closest('[data-sealed]');
      if (sealedBtn) {
        const dayNum = Number(sealedBtn.dataset.sealed);
        const slot = sealedBtn.closest('.door-slot');
        if (slot) {
          slot.classList.remove('is-rattling');
          void slot.offsetWidth;
          slot.classList.add('is-rattling');
        }
        const item = state.calendar?.days.find((d) => d.day === dayNum);
        showToast(item?.sealNote || `Sealed until ${dayNum} December 2026.`);
      }
    });
  }

  document.querySelectorAll('.filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.archiveFilter = pill.dataset.filter;
      document.querySelectorAll('.filter-pill').forEach((p) => {
        p.setAttribute('aria-pressed', p === pill ? 'true' : 'false');
      });
      renderArchive();
    });
  });

  const search = document.getElementById('archive-search');
  if (search) {
    search.addEventListener('input', (e) => {
      state.archiveQuery = e.target.value;
      renderArchive();
    });
  }

  const dialog = document.getElementById('dossier-dialog');
  if (dialog) {
    dialog.addEventListener('click', (e) => { if (e.target === dialog) closeDossier(); });
    dialog.addEventListener('cancel', (e) => { e.preventDefault(); closeDossier(); });
  }

  document.addEventListener('keydown', (e) => {
    if (!state.activeDay || !state.calendar) return;
    const maxDay = state.calendar.meta.openThroughDay || 20;
    if (e.key === 'ArrowLeft' && state.activeDay > 1) openDossier(state.activeDay - 1);
    if (e.key === 'ArrowRight' && state.activeDay < maxDay) openDossier(state.activeDay + 1);
  });
}

async function boot() {
  // Inject unified Australian native botanical garlands & title crest
  const frame = document.getElementById('botanical-frame');
  if (frame) frame.innerHTML = renderBotanicalCorner('left') + renderBotanicalCorner('right');
  const crestSlot = document.getElementById('title-crest-slot');
  if (crestSlot) crestSlot.innerHTML = renderTitleCrest();

  initStarlight();
  wireEvents();
  renderAlmanac();

  try {
    const [calRes, medRes] = await Promise.all([
      fetch('data/incidents.json'),
      fetch('data/media-2026.json')
    ]);
    if (!calRes.ok || !medRes.ok) throw new Error('Failed to load JSON data');
    state.calendar = await calRes.json();
    state.media = await medRes.json();

    renderCalendar();
    renderArchive();

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      runSplitFlap('00');
    }

    const hash = window.location.hash;
    const dayMatch = hash.match(/^#day-(\d+)$/);
    if (dayMatch) {
      switchTab('calendar', false);
      openDossier(Number(dayMatch[1]));
    } else if (hash === '#archive' || hash === '#protect' || hash === '#calendar') {
      switchTab(hash.slice(1), false);
    }
  } catch (err) {
    const grid = document.getElementById('calendar-grid');
    if (grid) {
      grid.innerHTML = `<div class="archive-empty" style="grid-column:1/-1">Could not load data (${esc(err.message)}). Serve locally with <code>python -m http.server 8000</code>.</div>`;
    }
  }
}

boot();
