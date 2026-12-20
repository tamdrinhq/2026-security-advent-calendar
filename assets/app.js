import { getDayIcon } from './icons.js';

const STORAGE_KEYS = {
  opened: 'au-advent-2026-opened',
  affected: 'au-advent-2026-affected',
  cisoMode: 'au-advent-2026-ciso-mode',
  theme: 'au-advent-2026-theme'
};

const CATEGORY_LABELS = {
  breach: 'Data Breach',
  outage: 'Outage / DDoS',
  privacy: 'Privacy & Law',
  scam: 'Scams & AI'
};

const SURVIVAL_KIT = [
  {
    id: 'credit-ban',
    num: 'Action 01',
    title: 'Place a free credit ban (Equifax + Experian)',
    summary: 'Stops scammers opening loans, credit cards, or mobile plans in your name—even if they hold a leaked copy of your licence or passport.',
    bullets: [
      'Initial credit ban is free and lasts 21 calendar days.',
      'Extend up to 12 months with a ReportCyber or police reference number.',
      'Following market consolidation, illion is incorporated with Experian—ban both Equifax and Experian.'
    ],
    links: [
      { label: 'Equifax credit ban', url: 'https://www.equifax.com.au/' },
      { label: 'Experian credit ban', url: 'https://www.experian.com.au/' },
      { label: 'IDCARE credit ban guide', url: 'https://www.idcare.org/' }
    ]
  },
  {
    id: 'passkeys',
    num: 'Action 02',
    title: 'Switch to passkeys, password managers & app MFA',
    summary: 'Kills credential stuffing (think AustralianSuper & Ticketek) and protects you when SMS codes are intercepted via SIM swaps.',
    bullets: [
      'Give email, banking, super, and myGov unique, generated passwords.',
      'Prefer passkeys or an authenticator app over SMS one-time codes.',
      'Ask your telco about extra port-out / SIM-swap verification.'
    ],
    links: [
      { label: 'ASD / ACSC MFA guide', url: 'https://www.cyber.gov.au/' },
      { label: 'Check Have I Been Pwned', url: 'https://haveibeenpwned.com/' }
    ]
  },
  {
    id: 'mygov',
    num: 'Action 03',
    title: 'Lock down myGov, ATO & Medicare',
    summary: 'Your myGov account connects tax, Medicare, and Centrelink. Compromising it turns one leaked record into full identity takeover.',
    bullets: [
      'Enable Digital ID (myID) or passkey sign-in inside myGov settings.',
      'Turn on SMS/email sign-in notifications so surprises show up instantly.',
      'Services Australia and the ATO will never text a direct sign-in link.'
    ],
    links: [
      { label: 'myGov security tips', url: 'https://my.gov.au/' },
      { label: 'Services Australia scams', url: 'https://www.servicesaustralia.gov.au/' }
    ]
  },
  {
    id: 'sms-filter',
    num: 'Action 04',
    title: 'Respect the "Unverified" SMS thread & AI vishing',
    summary: 'From 1 July 2026, ACMA’s SMS Sender ID Register stamps unregistered alphanumeric brand texts as "Unverified"—use that red flag.',
    bullets: [
      'Never tap links in Linkt, AusPost, ATO, or bank texts—open the official app directly.',
      'Set a quirky family code word to defeat AI voice-cloning calls.',
      'Hang up and call back on a number from the back of your card.'
    ],
    links: [
      { label: 'ACMA SMS Sender ID Register', url: 'https://www.acma.gov.au/sms-sender-id-register' },
      { label: 'Scamwatch alerts', url: 'https://www.scamwatch.gov.au/' }
    ]
  },
  {
    id: 'email-alias',
    num: 'Action 05',
    title: 'Use guest checkout & email aliases for retail',
    summary: 'When third-party platforms like Yotpo or loyalty systems leak, compartmentalised emails keep phishing out of your primary inbox.',
    bullets: [
      'Check out as a guest when you only buy from a store once.',
      'Use separate email aliases for retail, loyalty cards, and newsletters.',
      'Skip giving full dates of birth or gate codes unless strictly required.'
    ],
    links: [
      { label: 'ASD / ACSC phishing advice', url: 'https://www.cyber.gov.au/' },
      { label: 'NASC Targeting Scams', url: 'https://www.nasc.gov.au/' }
    ]
  },
  {
    id: 'id-replace',
    num: 'Action 06',
    title: 'Replace compromised IDs & exercise APP deletion rights',
    summary: 'When both licence number and card number leak, replacing the card rotates the document verification token used by lenders.',
    bullets: [
      'Use state/territory transport portals to reissue compromised driver’s licences.',
      'Stop emailing ID scans when an encrypted upload portal or in-person check exists.',
      'Under Privacy Act APP 11.2, ask organisations to destroy old IDs they no longer need.'
    ],
    links: [
      { label: 'OAIC privacy rights', url: 'https://www.oaic.gov.au/' },
      { label: 'IDCARE free support', url: 'https://www.idcare.org/' }
    ]
  }
];

const state = {
  data: null,
  filter: 'all',
  query: '',
  opened: loadSet(STORAGE_KEYS.opened),
  affected: loadSet(STORAGE_KEYS.affected),
  cisoMode: loadBool(STORAGE_KEYS.cisoMode),
  activeDay: null,
  lastFocused: null,
  unlockedToday: computeUnlockedToday()
};

function computeUnlockedToday() {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth() + 1;
  const d = now.getDate();
  if (y > 2026 || (y === 2026 && m > 12)) return 31;
  if (y === 2026 && m === 12) return Math.min(31, Math.max(1, d));
  return 20;
}

function loadSet(key) {
  try {
    const raw = localStorage.getItem(key);
    const parsed = raw ? JSON.parse(raw) : [];
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function saveSet(key, set) {
  try {
    localStorage.setItem(key, JSON.stringify([...set].sort((a, b) => a - b)));
  } catch {
    // Ignore storage errors (private browsing)
  }
}

function loadBool(key) {
  try {
    return localStorage.getItem(key) === 'true';
  } catch {
    return false;
  }
}

function saveBool(key, val) {
  try {
    localStorage.setItem(key, val ? 'true' : 'false');
  } catch {
    // Ignore
  }
}

function escapeHtml(str) {
  return String(str ?? '')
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
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove('is-visible'), 2400);
}

function applyTheme(theme) {
  const mode = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', mode);
  try { localStorage.setItem(STORAGE_KEYS.theme, mode); } catch { /* ignore */ }

  const btn = document.getElementById('theme-toggle');
  if (btn) {
    btn.textContent = mode === 'dark' ? 'Paper Light' : 'SOC Dark';
    btn.setAttribute('aria-pressed', mode === 'dark' ? 'true' : 'false');
  }

  const logo = document.getElementById('tamdrin-footer-logo');
  if (logo) {
    logo.src = mode === 'dark' ? 'brand/tamdrin-logo-dark.svg' : 'brand/tamdrin-logo.svg';
  }
}

function initTheme() {
  let saved = null;
  try { saved = localStorage.getItem(STORAGE_KEYS.theme); } catch { /* ignore */ }
  if (saved === 'dark' || saved === 'light') {
    applyTheme(saved);
  } else {
    applyTheme('light');
  }
}

function getExposureTier(count) {
  if (count === 0) {
    return {
      title: 'Off-Grid Bushranger (Unverified)',
      desc: 'Either you live in a Faraday cage with a landline, or you haven’t opened enough doors yet.'
    };
  }
  if (count <= 3) {
    return {
      title: 'Cautiously Optimistic Aussie',
      desc: 'Lightly grazed so far. Still worth switching on passkeys and checking Have I Been Pwned.'
    };
  }
  if (count <= 7) {
    return {
      title: 'Certified Australian Consumer',
      desc: 'Your contact details have definitely earned frequent-flyer status on someone’s spreadsheet.'
    };
  }
  return {
    title: 'National Data Treasure',
    desc: 'Your licence, email, and order history may belong to the public domain. Credit bans first!'
  };
}

function isDoorUnlocked(dayNum) {
  return state.cisoMode || dayNum <= state.unlockedToday || state.opened.has(dayNum);
}

function renderStats() {
  const openedCount = state.opened.size;
  const affectedCount = state.affected.size;
  const pct = Math.round((openedCount / 31) * 100);
  const tier = getExposureTier(affectedCount);

  const elOpened = document.getElementById('stat-opened');
  const elAffected = document.getElementById('stat-affected');
  const elFill = document.getElementById('progress-fill');
  const elTierTitle = document.getElementById('tier-title');
  const elTierDesc = document.getElementById('tier-desc');
  const elCiso = document.getElementById('ciso-toggle');
  const elHeroCiso = document.getElementById('hero-ciso-btn');

  if (elOpened) elOpened.textContent = `${openedCount} / 31`;
  if (elAffected) elAffected.textContent = `${affectedCount}`;
  if (elFill) elFill.style.width = `${pct}%`;
  if (elTierTitle) elTierTitle.textContent = tier.title;
  if (elTierDesc) elTierDesc.textContent = tier.desc;

  if (elCiso) {
    elCiso.setAttribute('aria-pressed', state.cisoMode ? 'true' : 'false');
    elCiso.textContent = state.cisoMode ? 'Doors 21–31 Unlocked (CISO Mode)' : 'Unlock Doors 21–31 (Spoil Me)';
  }
  if (elHeroCiso) {
    elHeroCiso.textContent = state.cisoMode ? 'Re-seal Future Doors' : 'Unlock Future Doors (CISO Mode)';
  }
}

function renderGrid() {
  const grid = document.getElementById('stamp-grid');
  if (!grid || !state.data) return;

  const q = state.query.trim().toLowerCase();
  const days = state.data.days.filter((item) => {
    const matchFilter =
      state.filter === 'all' ||
      (state.filter === 'wave2026' ? item.is2026Wave : item.category === state.filter);
    if (!matchFilter) return false;
    if (!q) return true;
    const hay = `${item.title} ${item.entity} ${item.tagline} ${item.story} ${item.scale} ${item.incidentDate}`.toLowerCase();
    return hay.includes(q);
  });

  if (days.length === 0) {
    grid.innerHTML = `<div class="empty-state">No doors match “${escapeHtml(state.query)}”. Unlike Australian breach notices, try clearing your filter.</div>`;
    return;
  }

  grid.innerHTML = days.map((item) => {
    const unlocked = isDoorUnlocked(item.day);
    const isToday = item.day === state.unlockedToday;
    const isOpened = state.opened.has(item.day);
    const isAffected = state.affected.has(item.day);

    const classes = ['stamp'];
    if (isToday) classes.push('is-today');
    if (isAffected) classes.push('is-affected');
    if (!unlocked) classes.push('is-locked');

    const catClass = `badge-${item.category}`;
    const badges = [];
    if (isToday) badges.push('<span class="badge badge-today">Today</span>');
    else badges.push(`<span class="badge ${catClass}">${escapeHtml(CATEGORY_LABELS[item.category] || item.category)}</span>`);

    if (isAffected) badges.push('<span class="badge badge-hit">Affected</span>');
    else if (isOpened) badges.push('<span class="badge badge-open">Opened</span>');

    if (!unlocked) {
      return `
        <button type="button" class="${classes.join(' ')}" data-day="${item.day}" aria-label="Day ${item.day} December 2026 — locked until ${item.day} Dec, click to peek anyway">
          <div class="stamp-top">
            <div>
              <span class="stamp-day">${String(item.day).padStart(2, '0')}</span>
              <span class="stamp-month">Dec 2026</span>
            </div>
            <div class="stamp-badges">
              <span class="badge badge-scam">Embargoed</span>
            </div>
          </div>
          <div class="stamp-body">
            <div class="stamp-art" aria-hidden="true">
              <svg class="stamp-svg" viewBox="0 0 48 48" width="48" height="48">
                <rect x="12" y="21" width="24" height="17" rx="2.5" fill="var(--stone-2)" stroke="var(--ink)" stroke-width="2.3"/>
                <path d="M17 21v-5a7 7 0 0 1 14 0v5" fill="none" stroke="var(--ink)" stroke-width="2.3"/>
                <circle cx="24" cy="29.5" r="2.2" fill="var(--accent-warm)"/>
              </svg>
            </div>
            <h3 class="stamp-title">Under Tinsel Embargo</h3>
            <p class="stamp-sub">Unlocks ${item.day} Dec — or click to peek early.</p>
          </div>
          <div class="stamp-lock-mark">Peek anyway →</div>
        </button>
      `;
    }

    return `
      <button type="button" class="${classes.join(' ')}" data-day="${item.day}" aria-label="Day ${item.day}: ${escapeHtml(item.title)}">
        <div class="stamp-top">
          <div>
            <span class="stamp-day">${String(item.day).padStart(2, '0')}</span>
            <span class="stamp-month">Dec 2026</span>
          </div>
          <div class="stamp-badges">${badges.join('')}</div>
        </div>
        <div class="stamp-art">${getDayIcon(item.iconId)}</div>
        <h3 class="stamp-title">${escapeHtml(item.title)}</h3>
        <p class="stamp-sub">${escapeHtml(item.tagline)}</p>
        <div class="stamp-foot-meta">
          <span>${escapeHtml(item.incidentDate)}</span>
          <span>Open →</span>
        </div>
      </button>
    `;
  }).join('');
}

function renderSurvivalKit() {
  const grid = document.getElementById('kit-grid');
  const banner = document.getElementById('priority-banner');
  if (!grid || !state.data) return;

  const tagCounts = {};
  for (const dayNum of state.affected) {
    const item = state.data.days.find((d) => d.day === dayNum);
    if (!item) continue;
    for (const tag of item.protectionTags || []) {
      tagCounts[tag] = (tagCounts[tag] || 0) + item.exposureWeight;
    }
  }

  const ranked = [...SURVIVAL_KIT].sort((a, b) => (tagCounts[b.id] || 0) - (tagCounts[a.id] || 0));
  const affectedTotal = state.affected.size;

  if (banner) {
    if (affectedTotal > 0) {
      const top = ranked.filter((k) => (tagCounts[k.id] || 0) > 0).slice(0, 2).map((k) => k.title.replace(/ \(.*\)/, ''));
      banner.innerHTML = `
        <div>
          <strong>Tailored to your ${affectedTotal} ticked incident${affectedTotal === 1 ? '' : 's'}</strong>
          <p>Prioritised first: ${escapeHtml(top.join(' · '))}. All tracking stays strictly in your browser.</p>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" id="reset-local-btn">Reset my browser data</button>
      `;
    } else {
      banner.innerHTML = `
        <div>
          <strong>Generic baseline order (tick doors above to personalise)</strong>
          <p>Tick “Yep, I’m a customer / affected” inside any calendar door and we’ll automatically float the exact steps you need to the top.</p>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" id="reset-local-btn">Reset my browser data</button>
      `;
    }
    const resetBtn = document.getElementById('reset-local-btn');
    if (resetBtn) resetBtn.addEventListener('click', resetLocalData);
  }

  grid.innerHTML = ranked.map((card) => {
    const score = tagCounts[card.id] || 0;
    const isPriority = score > 0;
    return `
      <article class="kit-card ${isPriority ? 'is-priority' : ''}">
        <div class="kit-top">
          <span class="kit-num">${escapeHtml(card.num)}</span>
          ${isPriority ? '<span class="badge badge-hit">Priority for you</span>' : '<span class="badge badge-privacy">Essential</span>'}
        </div>
        <h3>${escapeHtml(card.title)}</h3>
        <p>${escapeHtml(card.summary)}</p>
        <ul>
          ${card.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}
        </ul>
        <div class="kit-links">
          ${card.links.map((l) => `<a href="${escapeHtml(l.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(l.label)} ↗</a>`).join('')}
        </div>
      </article>
    `;
  }).join('');
}

function renderAuditTable() {
  const tbody = document.getElementById('audit-tbody');
  if (!tbody || !state.data) return;

  tbody.innerHTML = state.data.days.map((item) => `
    <tr>
      <td><strong>${item.day}</strong></td>
      <td><a href="#day-${item.day}" data-open-day="${item.day}">${escapeHtml(item.title)}</a><br><span class="src-meta">${escapeHtml(item.incidentDate)}</span></td>
      <td>${escapeHtml(CATEGORY_LABELS[item.category] || item.category)}</td>
      <td>${escapeHtml(item.scale)}</td>
      <td>${escapeHtml(item.regulatorStatus)}</td>
      <td>${item.sources.map((s) => `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.publisher)} ↗</a>`).join('')}</td>
    </tr>
  `).join('');

  tbody.querySelectorAll('[data-open-day]').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      openDay(Number(a.dataset.openDay));
    });
  });
}

function openDay(dayNum) {
  if (!state.data) return;
  const item = state.data.days.find((d) => d.day === dayNum);
  if (!item) return;

  const dialog = document.getElementById('dossier-dialog');
  if (!dialog) return;

  if (!dialog.open) {
    state.lastFocused = document.activeElement;
  }

  state.activeDay = dayNum;
  state.opened.add(dayNum);
  saveSet(STORAGE_KEYS.opened, state.opened);

  const isAffected = state.affected.has(dayNum);
  const catLabel = CATEGORY_LABELS[item.category] || item.category;

  dialog.innerHTML = `
    <div class="dossier-head">
      <div class="dossier-head-left">
        <div class="dossier-icon-wrap">${getDayIcon(item.iconId)}</div>
        <div>
          <div class="dossier-meta-line">
            <span class="badge ${item.day === state.unlockedToday ? 'badge-today' : `badge-${item.category}`}">Day ${item.day} · ${escapeHtml(item.dateLabel)}</span>
            <span class="badge badge-${item.category}">${escapeHtml(catLabel)}</span>
            ${item.is2026Wave ? '<span class="badge badge-scam">2026 Focus</span>' : ''}
          </div>
          <h2 id="dossier-title">${escapeHtml(item.title)}</h2>
        </div>
      </div>
      <button type="button" class="dossier-close" id="dossier-close" aria-label="Close dossier">×</button>
    </div>
    <div class="dossier-body">
      <p class="wit-headline">${escapeHtml(item.witHeadline)}</p>
      <p class="dossier-story">${escapeHtml(item.story)}</p>

      <div class="receipt-grid">
        <div class="receipt-cell"><span>Organisation / Scope</span><strong>${escapeHtml(item.entity)}</strong></div>
        <div class="receipt-cell"><span>Incident Date</span><strong>${escapeHtml(item.incidentDate)}</strong></div>
        <div class="receipt-cell"><span>Verified Scale</span><strong>${escapeHtml(item.scale)}</strong></div>
        <div class="receipt-cell"><span>Root Cause &amp; Status</span><strong>${escapeHtml(item.rootCause)} — ${escapeHtml(item.regulatorStatus)}</strong></div>
      </div>

      <label class="exposure-check" for="affected-checkbox">
        <input type="checkbox" id="affected-checkbox" ${isAffected ? 'checked' : ''} />
        <div>
          <strong>Yep, I’m a customer / affected</strong>
          <span>${escapeHtml(item.exposurePrompt)} (saved locally in your browser only — never sent anywhere).</span>
        </div>
      </label>

      <div class="countermeasure">
        <div class="label">Your 60-Second Countermeasure</div>
        <h3>${escapeHtml(item.countermeasureTitle)}</h3>
        <p>${escapeHtml(item.countermeasureBody)}</p>
      </div>

      <div class="citations">
        <h3>Show the Receipts (Verified ${escapeHtml(state.data.meta.lastAudited)})</h3>
        <ul>
          ${item.sources.map((s) => `
            <li>
              <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(s.label)} ↗</a>
              <span class="src-meta">— ${escapeHtml(s.publisher)} · Checked ${escapeHtml(s.verifiedDate)}</span>
            </li>
          `).join('')}
        </ul>
      </div>
    </div>
    <div class="dossier-foot">
      <div class="dossier-nav">
        <button type="button" class="btn btn-ghost btn-sm" id="prev-day" ${dayNum <= 1 ? 'disabled' : ''}>← Prev</button>
        <button type="button" class="btn btn-ghost btn-sm" id="next-day" ${dayNum >= 31 ? 'disabled' : ''}>Next →</button>
      </div>
      <div class="dossier-nav">
        <button type="button" class="btn btn-ghost btn-sm" id="copy-day-link">Copy link</button>
        <a href="#protect" class="btn btn-sm" id="jump-protect">See Protection Plan</a>
      </div>
    </div>
  `;

  if (!dialog.open) dialog.showModal();
  history.replaceState(null, '', `#day-${dayNum}`);

  document.getElementById('dossier-close').addEventListener('click', closeDialog);
  document.getElementById('prev-day').addEventListener('click', () => { if (dayNum > 1) openDay(dayNum - 1); });
  document.getElementById('next-day').addEventListener('click', () => { if (dayNum < 31) openDay(dayNum + 1); });
  document.getElementById('jump-protect').addEventListener('click', () => closeDialog());

  document.getElementById('affected-checkbox').addEventListener('change', (e) => {
    if (e.target.checked) state.affected.add(dayNum);
    else state.affected.delete(dayNum);
    saveSet(STORAGE_KEYS.affected, state.affected);
    renderStats();
    renderGrid();
    renderSurvivalKit();
  });

  document.getElementById('copy-day-link').addEventListener('click', async () => {
    const url = `${window.location.origin}${window.location.pathname}#day-${dayNum}`;
    try {
      await navigator.clipboard.writeText(url);
      showToast(`Copied link to Day ${dayNum}`);
    } catch {
      showToast(url);
    }
  });

  renderStats();
  renderGrid();
}

function closeDialog() {
  const dialog = document.getElementById('dossier-dialog');
  if (dialog && dialog.open) dialog.close();
  state.activeDay = null;
  if (window.location.hash.startsWith('#day-')) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  if (state.lastFocused && typeof state.lastFocused.focus === 'function') {
    state.lastFocused.focus();
  }
}

function resetLocalData() {
  state.opened.clear();
  state.affected.clear();
  state.cisoMode = false;
  saveSet(STORAGE_KEYS.opened, state.opened);
  saveSet(STORAGE_KEYS.affected, state.affected);
  saveBool(STORAGE_KEYS.cisoMode, false);
  renderStats();
  renderGrid();
  renderSurvivalKit();
  showToast('Local browser data cleared. Zero trace left.');
}

function wireEvents() {
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  const openTodayBtn = document.getElementById('open-today-btn');
  if (openTodayBtn) {
    openTodayBtn.textContent = `Open Today · ${state.unlockedToday} Dec`;
    openTodayBtn.addEventListener('click', () => openDay(state.unlockedToday));
  }

  const toggleCiso = () => {
    state.cisoMode = !state.cisoMode;
    saveBool(STORAGE_KEYS.cisoMode, state.cisoMode);
    renderStats();
    renderGrid();
    showToast(state.cisoMode ? 'CISO Mode on — all 31 doors unlocked.' : 'Tinsel embargo restored for future doors.');
  };

  const cisoBtn = document.getElementById('ciso-toggle');
  const heroCisoBtn = document.getElementById('hero-ciso-btn');
  if (cisoBtn) cisoBtn.addEventListener('click', toggleCiso);
  if (heroCisoBtn) heroCisoBtn.addEventListener('click', toggleCiso);

  document.querySelectorAll('.filter-group .pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.dataset.filter;
      document.querySelectorAll('.filter-group .pill').forEach((p) => {
        p.setAttribute('aria-pressed', p === btn ? 'true' : 'false');
      });
      renderGrid();
    });
  });

  const search = document.getElementById('search-input');
  if (search) {
    search.addEventListener('input', (e) => {
      state.query = e.target.value;
      renderGrid();
    });
  }

  const grid = document.getElementById('stamp-grid');
  if (grid) {
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-day]');
      if (!btn) return;
      openDay(Number(btn.dataset.day));
    });
  }

  const dialog = document.getElementById('dossier-dialog');
  if (dialog) {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) closeDialog();
    });
    dialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      closeDialog();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!state.activeDay) return;
    if (e.key === 'ArrowLeft' && state.activeDay > 1) openDay(state.activeDay - 1);
    if (e.key === 'ArrowRight' && state.activeDay < 31) openDay(state.activeDay + 1);
  });

  const breachPill = document.getElementById('breach-counter-pill');
  if (breachPill) {
    breachPill.addEventListener('click', () => {
      showToast('Checked again. Still 0 days. Update your phone anyway.');
    });
  }
}

async function boot() {
  initTheme();
  wireEvents();
  try {
    const res = await fetch('data/incidents.json');
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    state.data = await res.json();
    renderStats();
    renderGrid();
    renderSurvivalKit();
    renderAuditTable();

    const hashMatch = window.location.hash.match(/^#day-(\d+)$/);
    if (hashMatch) {
      const d = Number(hashMatch[1]);
      if (d >= 1 && d <= 31) openDay(d);
    }
  } catch (err) {
    const grid = document.getElementById('stamp-grid');
    if (grid) {
      grid.innerHTML = `<div class="empty-state">Could not load incident dataset (${escapeHtml(err.message)}). If opening locally via file://, serve with <code>python -m http.server 8000</code>.</div>`;
    }
  }
}

boot();
