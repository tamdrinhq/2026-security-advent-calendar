import {
  renderStorybookCorners,
  getDoorArt,
  getGuideArt,
  renderSwoopingMagpieSVG,
  renderPeekingPossumSVG
} from './fairy-art.js';

const STORAGE = {
  opened: 'au-advent-2026-opened-v4'
};

// Purely visual & informational guide (no checkboxes or progress buttons)
const GUIDE_PLATES = [
  {
    id: 'credit-freeze',
    num: 'Plate I',
    title: 'The Velvet Credit Freeze',
    body: 'Block fraudulent loans and mobile plans in your name—even if a breached lender kept your 2009 licence. Free 21-day ban (extendable to 12 months with a ReportCyber ref).',
    links: [
      { label: 'Equifax', url: 'https://www.equifax.com.au/' },
      { label: 'Experian (+ illion)', url: 'https://www.experian.com.au/' }
    ]
  },
  {
    id: 'golden-passkey',
    num: 'Plate II',
    title: 'The Golden Passkey',
    body: 'Defeat credential stuffing by retiring reused passwords across email, banking, and super. Use a password manager, passkeys, or authenticator-app MFA.',
    links: [
      { label: 'ASD / ACSC MFA', url: 'https://www.cyber.gov.au/' },
      { label: 'Have I Been Pwned', url: 'https://haveibeenpwned.com/' }
    ]
  },
  {
    id: 'mygov-hearth',
    num: 'Plate III',
    title: 'Guarding the myGov Hearth',
    body: 'Your myGov connects tax, Medicare, and Centrelink. Enable Digital ID (myID) or passkey sign-in and alerts. Agencies will never text direct sign-in links.',
    links: [
      { label: 'myGov Security', url: 'https://my.gov.au/' },
      { label: 'Services Australia', url: 'https://www.servicesaustralia.gov.au/' }
    ]
  },
  {
    id: 'unverified-texts',
    num: 'Plate IV',
    title: 'Unwrapping ‘Unverified’ Texts',
    body: 'Since 1 July 2026, ACMA’s SMS Sender ID Register stamps unregistered alphanumeric brand texts as ‘Unverified’. Quarantine them—and set a quirky family code word against AI voice clones.',
    links: [
      { label: 'ACMA Register', url: 'https://www.acma.gov.au/sms-sender-id-register' },
      { label: 'Scamwatch', url: 'https://www.scamwatch.gov.au/' }
    ]
  },
  {
    id: 'burner-alias',
    num: 'Plate V',
    title: 'The Art of the Burner Alias',
    body: 'When product-review or loyalty vendors leak, guest checkout and separate email aliases keep purchase-history phishing far away from your primary inbox.',
    links: [
      { label: 'ACSC Phishing Guide', url: 'https://www.cyber.gov.au/' },
      { label: 'OAIC Privacy Rights', url: 'https://www.oaic.gov.au/' }
    ]
  },
  {
    id: 'helpdesk-bell',
    num: 'Plate VI',
    title: 'The Emergency Helpdesk Bell',
    body: 'Free, official Australian support: IDCARE 1800 595 160 · ReportCyber 1300 CYBER1 · Services Australia Scams 1800 941 126 · Scamwatch · OAIC.',
    links: [
      { label: 'IDCARE', url: 'https://www.idcare.org/' },
      { label: 'ReportCyber', url: 'https://www.cyber.gov.au/report-and-recover/report' },
      { label: 'OAIC', url: 'https://www.oaic.gov.au/' }
    ]
  }
];

const CATEGORY_LABELS = {
  breach: 'Data Breach',
  outage: 'Outage · No Leak',
  privacy: 'Privacy & Law',
  scam: 'Scams & AI'
};

const POSSUM_FORTUNES = [
  'Possum wisdom: never put your gate PIN inside a pizza delivery note.',
  'Possum wisdom: if a text says “Linkt overdue $2.95”, the possum says nah.',
  'Possum wisdom: update your phone tonight. Threat actors don’t take boxing day off.',
  'Possum wisdom: a password manager beats a sticky note under the keyboard.',
  'Possum wisdom: you’re allowed to ask a pub why it still stores a photo of your licence.'
];

const state = {
  tab: 'calendar',
  calendar: null,
  media: null,
  opened: loadSet(STORAGE.opened),
  archiveFilter: 'all',
  archiveQuery: '',
  activeDay: null,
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

/* ---------- Split-Flap Counter ---------- */
function runSplitFlap(target = '00', seq = ['31', '14', '07', '03', '01']) {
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

/* ---------- View Transitions Tab Switch ---------- */
function switchTab(nextTab, pushHash = true) {
  if (!['calendar', 'archives', 'protect'].includes(nextTab)) return;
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

/* ---------- Render Tab 1: 31-Day Advent Calendar ---------- */
function renderCalendar() {
  const grid = document.getElementById('calendar-grid');
  if (!grid || !state.calendar) return;
  const todayNum = state.calendar.meta.openThroughDay || 20;

  grid.innerHTML = state.calendar.days.map((item) => {
    if (item.status === 'sealed') {
      return `
        <div class="door-slot is-sealed" data-slot="${item.day}">
          <button type="button" class="door-btn" data-sealed="${item.day}" aria-label="Day ${item.day} December 2026 — sealed until ${esc(item.dateLabel)}">
            <span class="seal-ribbon" aria-hidden="true"></span>
            <span class="wax-seal">${item.day}</span>
            <span class="seal-date">Sealed · ${item.day} Dec</span>
          </button>
        </div>
      `;
    }

    const isToday = item.day === todayNum;
    const isOpened = state.opened.has(item.day);

    return `
      <div class="door-slot ${isToday ? 'is-today' : ''}" data-slot="${item.day}">
        <div class="door-cavity" aria-hidden="true">
          <small>${esc(item.dateLabel)}</small>
          <strong>${esc(item.title)}</strong>
        </div>
        <button type="button" class="door-btn" data-open="${item.day}" aria-label="Open Day ${item.day}: ${esc(item.title)}">
          <span class="door-medallion">${item.day}</span>
          ${isToday ? '<span class="door-state-dot">Today</span>' : isOpened ? '<span class="door-state-dot">Read</span>' : ''}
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

  const maxDay = state.calendar.meta.openThroughDay || 20;
  const catLabel = CATEGORY_LABELS[item.category] || item.category;

  dialog.innerHTML = `
    <div class="dossier-inner">
      <div class="dossier-ribbon">Day ${String(item.day).padStart(2, '0')} · ${esc(item.dateLabel)}</div>
      <button type="button" class="dossier-close" id="dossier-close" aria-label="Close dossier">×</button>

      <div class="dossier-grid">
        <div class="dossier-art-frame">
          ${getDoorArt(item.iconId)}
          <div class="dossier-learn">Lesson: ${esc(item.learningPoint)}</div>
          ${item.day === 1 ? '<button type="button" class="island-btn" id="island-egg-btn">Simulate ‘Island Australia’ (3s)</button>' : ''}
        </div>
        <div class="dossier-content">
          <span class="dossier-pill">${esc(catLabel)}${item.is2026Wave ? ' · 2026 Wave' : ''}</span>
          <h2 id="dossier-title">${esc(item.title)}</h2>
          <p class="dossier-wit">${esc(item.witHeadline)}</p>
          <p class="dossier-story">${esc(item.story)}</p>

          <div class="receipts-box">
            <div class="receipts-heading">The Receipts · Verified ${esc(state.calendar.meta.lastAudited)}</div>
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
    try { await navigator.clipboard.writeText(url); showToast(`Copied link to Day ${String(dayNum).padStart(2, '0')}.`); }
    catch { showToast(url); }
  });

  // Easter Egg #5: Island Australia (Census Night 2016)
  const islandBtn = document.getElementById('island-egg-btn');
  if (islandBtn) {
    islandBtn.addEventListener('click', () => {
      document.body.classList.add('is-island-australia');
      showToast('Island Australia engaged. No personal data was harmed.');
      setTimeout(() => document.body.classList.remove('is-island-australia'), 3000);
    });
  }
}

function closeDossier() {
  const dialog = document.getElementById('dossier-dialog');
  if (dialog && dialog.open) dialog.close();
  state.activeDay = null;
  history.replaceState(null, '', `#${state.tab}`);
  if (state.lastFocused && typeof state.lastFocused.focus === 'function') state.lastFocused.focus();
}

/* ---------- Render Tab 2: Media Archives (Strictly 2026) ---------- */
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
    list.innerHTML = `<div class="archive-empty">No 2026 entries match “${esc(state.archiveQuery)}”.</div>`;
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

/* ---------- Render Tab 3: Protect Yourself (Informational Only) ---------- */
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
  // Easter Egg #1: Swooping Magpie on 3 clicks of the illuminated 'T' drop-cap
  const magpie = document.getElementById('magpie-flyer');
  if (magpie) magpie.innerHTML = renderSwoopingMagpieSVG();
  const dropcap = document.getElementById('dropcap-t');
  if (dropcap && magpie) {
    dropcap.addEventListener('click', () => {
      state.dropcapHits += 1;
      if (state.dropcapHits >= 3) {
        state.dropcapHits = 0;
        magpie.classList.remove('is-swooping');
        void magpie.offsetWidth;
        magpie.classList.add('is-swooping');
        showToast('Swooped! Even the magpie knows not to keep PASSWORDS.TXT.');
      }
    });
  }

  // Easter Egg #2: 5-Click Breach Counter Glitch ("01" -> "00")
  const plaque = document.getElementById('breach-plaque');
  if (plaque) {
    plaque.addEventListener('click', () => {
      state.plaqueClicks += 1;
      if (state.plaqueClicks >= 5) {
        state.plaqueClicks = 0;
        runSplitFlap('00', ['01', '01', '00']);
        showToast('WAIT—brief illusion of 01! Sorry, checked the ASX again: still 00.');
      } else {
        runSplitFlap('00');
        showToast('Checked the news again. Still 00 days. Update your phone anyway.');
      }
    });
  }

  // Easter Egg #4: Southern Cross Constellation Connect
  const scLayer = document.getElementById('southern-cross-layer');
  if (scLayer) {
    scLayer.querySelectorAll('.star-btn').forEach((star) => {
      star.addEventListener('click', () => {
        star.classList.add('is-lit');
        state.litStars.add(star.dataset.star);
        if (state.litStars.size >= 5) {
          scLayer.classList.add('is-complete');
          showToast('Southern Cross aligned! Your passkeys are officially blessed.');
        }
      });
    });
  }

  // Easter Egg #6: Peeking Ringtail Possum
  const possum = document.getElementById('peeking-possum');
  if (possum) {
    possum.innerHTML = renderPeekingPossumSVG();
    possum.addEventListener('click', () => {
      showToast(POSSUM_FORTUNES[state.possumIndex % POSSUM_FORTUNES.length], 4200);
      state.possumIndex += 1;
      possum.classList.remove('is-peeking');
    });
    const peek = () => {
      possum.classList.add('is-peeking');
      setTimeout(() => possum.classList.remove('is-peeking'), 5000);
    };
    setTimeout(peek, 14000);
    setInterval(peek, 42000);
  }

  // Easter Egg #7: DevTools Console Secret
  console.log(
    '%c   __   __\n  ( o) (o )   The 2026 Australian Security Advent Calendar\n   \\  ^  /    Zero trackers · Zero cookies · 100% honest\n   /`---`\\    If you are inspecting source, consider yourself\n  /       \\   awarded one Honorary Magpie Hygiene Badge.',
    'color:#1C2B24;background:#F6EFE0;padding:8px 12px;border:1px solid #B88732;font-family:monospace;font-size:12px;'
  );
}

function wireEvents() {
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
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
        showToast('Ha ha ha—the kookaburra heard that password and wept.');
      }
      renderArchives();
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
  const frame = document.getElementById('botanical-frame');
  if (frame) frame.innerHTML = renderStorybookCorners();

  initMotes();
  wireEvents();
  initEasterEggs();
  renderGuide();

  try {
    const [calRes, medRes] = await Promise.all([
      fetch('data/incidents.json'),
      fetch('data/media-2026.json')
    ]);
    if (!calRes.ok || !medRes.ok) throw new Error('Failed to load JSON data');
    state.calendar = await calRes.json();
    state.media = await medRes.json();

    renderCalendar();
    renderArchives();

    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      runSplitFlap('00');
    }

    const hash = window.location.hash;
    const dayMatch = hash.match(/^#day-(\d+)$/);
    if (dayMatch) {
      switchTab('calendar', false);
      openDossier(Number(dayMatch[1]));
    } else if (hash === '#archives' || hash === '#protect' || hash === '#calendar') {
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
