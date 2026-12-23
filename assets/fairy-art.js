// Unified 1480s Flemish Book of Hours Australian illuminated manuscript artwork.
// Corners, all December 2026 doors & postcards, The 2026 Wave cards, and all
// 6 Protect Yourself plates use AI-generated pen-and-watercolor miniatures under assets/medieval/.
// © 2026 Tamdrin. All rights reserved (see LICENSE).

export function renderStorybookCorners() {
  return `
    <img class="corner-art corner-tl" src="assets/medieval/corner-tl.webp" alt="" width="720" height="720" decoding="async" />
    <img class="corner-art corner-tr" src="assets/medieval/corner-tr.webp" alt="" width="720" height="720" decoding="async" />
    <img class="corner-art corner-bl" src="assets/medieval/corner-bl.webp" alt="" width="720" height="720" loading="lazy" decoding="async" />
    <img class="corner-art corner-br" src="assets/medieval/corner-br.webp" alt="" width="720" height="720" loading="lazy" decoding="async" />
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
  'wreath-today': 'assets/medieval/doors/day-20.jpg',
  'lyrebird-ministry': 'assets/medieval/doors/day-21.jpg',
  'wombat-padlock': 'assets/medieval/doors/postcard-wombat.jpg',
  'wave-vic-education': 'assets/medieval/wave/vic-education.jpg',
  'wave-bunnings-art': 'assets/medieval/wave/bunnings-art.jpg',
  'wave-youx': 'assets/medieval/wave/youx.jpg',
  'wave-viq-courts': 'assets/medieval/wave/viq-courts.jpg',
  'wave-nsw-treasury': 'assets/medieval/wave/nsw-treasury.jpg',
  'wave-canvas-qlearn': 'assets/medieval/wave/canvas-qlearn.jpg',
  'wave-mackay-sugar': 'assets/medieval/wave/mackay-sugar.jpg',
  'wave-lifeline': 'assets/medieval/wave/lifeline.jpg',
  'wave-partnered-health': 'assets/medieval/wave/partnered-health.jpg',
  'wave-napoleon-perdis': 'assets/medieval/wave/napoleon-perdis.jpg',
  'wave-doordash': 'assets/medieval/wave/doordash.jpg',
  'wave-health-aged-care': 'assets/medieval/wave/health-aged-care.jpg',
  'wave-corrective-services-nsw': 'assets/medieval/wave/corrective-services-nsw.jpg',
  'petsure-coaster': 'assets/medieval/doors/day-05-petsure.jpg',
  'quiet-firewall-hearth': 'assets/medieval/doors/day-06-quiet-hearth.jpg',
  'bendigo-trumpet': 'assets/medieval/doors/day-07-bendigo.jpg',
  'market-shutdown': 'assets/medieval/doors/day-08-shutdown.jpg',
  'magpie-helpdesk': 'assets/medieval/doors/day-11-fake-it.jpg',
  'five-star-scrolls': 'assets/medieval/doors/day-14-yotpo.jpg',
  'nsw-three-doors': 'assets/medieval/doors/day-15-nsw-doors.jpg',
  'koala-trolley-2027': 'assets/medieval/doors/day-16-trolley-2027.jpg',
  'wardrobe-unions': 'assets/medieval/doors/day-17-wardrobe.jpg',
  'lorikeet-thongs': 'assets/medieval/doors/day-18-kmart-thongs.jpg',
  'wombat-decorative-lock': 'assets/medieval/doors/day-21-rolex-ikea.jpg',
  'council-mirrors': 'assets/medieval/doors/day-22-national-cabinet.jpg'
};

const SEALED_ART_MAP = {
  standard: 'assets/medieval/doors/sealed-standard.jpg',
  christmas: 'assets/medieval/doors/sealed-christmas.jpg',
  nye: 'assets/medieval/doors/sealed-nye.jpg'
};

const GUIDE_ART_MAP = {
  'credit-freeze': 'assets/medieval/guide/plate-1.jpg',
  'golden-passkey': 'assets/medieval/guide/plate-2.jpg',
  'mygov-hearth': 'assets/medieval/guide/plate-3.jpg',
  'unverified-texts': 'assets/medieval/guide/plate-4.jpg',
  'burner-alias': 'assets/medieval/guide/plate-5.jpg',
  'helpdesk-bell': 'assets/medieval/guide/plate-6.jpg'
};

export function getDoorArt(iconId) {
  const src = DOOR_ART_MAP[iconId] || DOOR_ART_MAP['kookaburra-sms'];
  return `<img class="door-vignette" src="${src}" alt="" width="420" height="420" loading="lazy" decoding="async" />`;
}

export function getSealedArt(dayNum) {
  const key = (dayNum === 24 || dayNum === 25) ? 'christmas' : (dayNum === 31 ? 'nye' : 'standard');
  const src = SEALED_ART_MAP[key];
  return `<img class="seal-shutter-img" src="${src}" alt="" width="420" height="420" loading="lazy" decoding="async" />`;
}

export function getGuideArt(plateId) {
  const src = GUIDE_ART_MAP[plateId] || GUIDE_ART_MAP['credit-freeze'];
  return `<img class="guide-miniature" src="${src}" alt="" width="420" height="420" loading="lazy" decoding="async" />`;
}

export function renderSwoopingMagpie() {
  return `<img class="egg-magpie-img" src="assets/medieval/eggs/magpie-swoop.webp" alt="" width="170" height="170" decoding="async" />`;
}

export function renderPeekingPossum() {
  return `<img class="egg-possum-img" src="assets/medieval/eggs/possum-peek.webp" alt="" width="112" height="112" decoding="async" />`;
}
