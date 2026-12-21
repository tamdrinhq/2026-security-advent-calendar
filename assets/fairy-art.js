// Unified 1480s Flemish Book of Hours Australian illuminated manuscript artwork.
// Corners, all 20 openable doors, and all 6 Protect Yourself plates use bespoke
// hand-inked pen-and-watercolor miniatures under assets/medieval/.
// Licensed under CC BY 4.0 (see LICENSE-CONTENT).

export function renderStorybookCorners() {
  return `
    <img class="corner-art corner-tl" src="assets/medieval/corner-tl.png" alt="" width="720" height="720" decoding="async" />
    <img class="corner-art corner-tr" src="assets/medieval/corner-tr.png" alt="" width="720" height="720" decoding="async" />
    <img class="corner-art corner-bl" src="assets/medieval/corner-bl.png" alt="" width="720" height="720" decoding="async" />
    <img class="corner-art corner-br" src="assets/medieval/corner-br.png" alt="" width="720" height="720" decoding="async" />
  `;
}

const DOOR_ART_MAP = {
  'kookaburra-sms': 'assets/medieval/doors/day-01.jpg',
  'drinks-banksia': 'assets/medieval/doors/day-02.jpg',
  'inbox-possum': 'assets/medieval/doors/day-03.jpg',
  'banksia-trolley': 'assets/medieval/doors/day-04.jpg',
  'magpie-passwords': 'assets/medieval/doors/day-05.jpg',
  'koala-server': 'assets/medieval/doors/day-06.jpg',
  'kangaroo-shield': 'assets/medieval/doors/day-07.jpg',
  'possum-000': 'assets/medieval/doors/day-08.jpg',
  'wrench-ddos': 'assets/medieval/doors/day-09.jpg',
  'echidna-chest': 'assets/medieval/doors/day-10.jpg',
  'wombat-container': 'assets/medieval/doors/day-11.jpg',
  'parmy-rx': 'assets/medieval/doors/day-12.jpg',
  'clinic-hearth': 'assets/medieval/doors/day-13.jpg',
  'ticket-pizza': 'assets/medieval/doors/day-14.jpg',
  'passkey-glider': 'assets/medieval/doors/day-15.jpg',
  'qantas-cockatoo': 'assets/medieval/doors/day-16.jpg',
  'health-owlet': 'assets/medieval/doors/day-17.jpg',
  'platypus-judge': 'assets/medieval/doors/day-18.jpg',
  'emu-cctv': 'assets/medieval/doors/day-19.jpg',
  'wreath-today': 'assets/medieval/doors/day-20.jpg'
};

const GUIDE_ART_MAP = {
  'credit-freeze': 'assets/medieval/guide/plate-1.jpg',
  'golden-passkey': 'assets/medieval/guide/plate-2.jpg',
  'mygov-hearth': 'assets/medieval/guide/plate-3.jpg',
  'unverified-texts': 'assets/medieval/guide/plate-4.jpg',
  'burner-alias': 'assets/medieval/guide/plate-5.jpg',
  'helpdesk-bell': 'assets/medieval/guide/plate-6.jpg'
};

const INK = '#26211B';

export function getDoorArt(iconId) {
  const src = DOOR_ART_MAP[iconId] || DOOR_ART_MAP['kookaburra-sms'];
  return `<img class="door-vignette" src="${src}" alt="" width="420" height="420" loading="lazy" decoding="async" />`;
}

export function getGuideArt(plateId) {
  const src = GUIDE_ART_MAP[plateId] || GUIDE_ART_MAP['credit-freeze'];
  return `<img class="guide-miniature" src="${src}" alt="" width="420" height="420" loading="lazy" decoding="async" />`;
}

export function renderSwoopingMagpieSVG() {
  return `<svg viewBox="0 0 150 90" width="150" height="90" aria-hidden="true">
    <path d="M12 36 C32 14, 58 22, 68 42 C48 38, 28 46, 12 36z" fill="#1F2426"/>
    <ellipse cx="76" cy="46" rx="26" ry="14" fill="#1F2426"/>
    <path d="M58 50c14-8 28-8 36 0-10 8-24 10-36 0z" fill="#FAF5EB"/>
    <circle cx="102" cy="40" r="10" fill="#1F2426"/><circle cx="105" cy="38" r="2.2" fill="#D43B40"/>
    <path d="M112 38l18 4-18 4z" fill="#C9CDD0"/>
    <rect x="34" y="62" width="82" height="20" rx="3" fill="#F6E9C8" stroke="#6E5224" stroke-width="1.6"/>
    <text x="75" y="75" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="700" fill="#9E2126">PASSWORDS.TXT</text>
  </svg>`;
}

export function renderPeekingPossumSVG() {
  return `<svg viewBox="0 0 88 92" width="88" height="92" aria-hidden="true">
    <circle cx="42" cy="44" r="22" fill="#9A8F82" stroke="${INK}" stroke-width="1.8"/>
    <ellipse cx="26" cy="24" rx="7" ry="10" fill="#9A8F82" stroke="${INK}" stroke-width="1.6" transform="rotate(-18 26 24)"/>
    <ellipse cx="56" cy="24" rx="7" ry="10" fill="#9A8F82" stroke="${INK}" stroke-width="1.6" transform="rotate(18 56 24)"/>
    <circle cx="35" cy="42" r="3" fill="${INK}"/><circle cx="50" cy="42" r="3" fill="${INK}"/>
    <circle cx="43" cy="50" r="3.4" fill="#B5656A"/>
    <g transform="translate(58 58) rotate(20)">
      <circle cx="0" cy="0" r="8" fill="none" stroke="#D8AC52" stroke-width="3.5"/>
      <path d="M8 0h18m-4 0v6" stroke="#D8AC52" stroke-width="3" stroke-linecap="round"/>
    </g>
  </svg>`;
}
