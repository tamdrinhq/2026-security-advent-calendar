// Maps each iconId in data/ to its picture under assets/medieval/, and returns the <img> tags.
// All of it is AI-generated artwork in one 1480s Flemish Book of Hours style.
// © 2026 Tamdrin. All rights reserved (see LICENSE).

export function renderStorybookCorners() {
  return `
    <img class="corner-art corner-tl" src="assets/medieval/corner-tl.webp" alt="" width="720" height="720" decoding="async" />
    <img class="corner-art corner-tr" src="assets/medieval/corner-tr.webp" alt="" width="720" height="720" decoding="async" />
    <img class="corner-art corner-bl" src="assets/medieval/corner-bl.webp" alt="" width="720" height="720" loading="lazy" decoding="async" />
    <img class="corner-art corner-br" src="assets/medieval/corner-br.webp" alt="" width="720" height="720" loading="lazy" decoding="async" />
  `;
}

// Stand-ins until bespoke pictures arrive: unused doors and guide plates from the same set.
// To replace one, add the new picture, point its line at it, and move the line into
// DOOR_ART_MAP. Delete a stand-in file once nothing uses it.
const PLACEHOLDER_ART_MAP = {};

const DOOR_ART_MAP = {
  'kookaburra-sms': 'assets/medieval/doors/day-01.jpg',
  'drinks-banksia': 'assets/medieval/doors/day-02.jpg',
  'inbox-possum': 'assets/medieval/doors/day-03.jpg',
  'banksia-trolley': 'assets/medieval/doors/day-04.jpg',
  'magpie-passwords': 'assets/medieval/doors/day-05.jpg',
  'koala-server': 'assets/medieval/doors/day-06.jpg',
  'kangaroo-shield': 'assets/medieval/doors/day-07.jpg',
  'wrench-ddos': 'assets/medieval/doors/day-09.jpg',
  'clinic-hearth': 'assets/medieval/doors/day-13.jpg',
  'qantas-cockatoo': 'assets/medieval/doors/day-16.jpg',
  'health-owlet': 'assets/medieval/doors/day-17.jpg',
  'platypus-judge': 'assets/medieval/doors/day-18.jpg',
  'lyrebird-ministry': 'assets/medieval/doors/day-21.jpg',
  'wave-vic-education': 'assets/medieval/wave/vic-education.jpg',
  'wave-bunnings-art': 'assets/medieval/wave/bunnings-art.jpg',
  'wave-youx': 'assets/medieval/wave/youx.jpg',
  'wave-viq-courts': 'assets/medieval/wave/viq-courts.jpg',
  'wave-nsw-treasury': 'assets/medieval/wave/nsw-treasury.jpg',
  'wave-canvas-qlearn': 'assets/medieval/wave/canvas-qlearn.jpg',
  'wave-mackay-sugar': 'assets/medieval/wave/mackay-sugar.jpg',
  'wave-acma-sms': 'assets/medieval/wave/acma-sms.jpg',
  'wave-lifeline': 'assets/medieval/wave/lifeline.jpg',
  'wave-partnered-health': 'assets/medieval/wave/partnered-health.jpg',
  'wave-acma-optus': 'assets/medieval/wave/acma-optus.jpg',
  'wave-origin-energy': 'assets/medieval/wave/origin-energy.jpg',
  'wave-services-au-ai': 'assets/medieval/wave/services-au-ai.jpg',
  'wave-napoleon-perdis': 'assets/medieval/wave/napoleon-perdis.jpg',
  'wave-coles-incident': 'assets/medieval/wave/coles-incident.jpg',
  'wave-flight-centre': 'assets/medieval/wave/flight-centre.jpg',
  'wave-oaic-h1': 'assets/medieval/wave/oaic-h1.jpg',
  'wave-doordash': 'assets/medieval/wave/doordash.jpg',
  'wave-health-aged-care': 'assets/medieval/wave/health-aged-care.jpg',
  'wave-corrective-services-nsw': 'assets/medieval/wave/corrective-services-nsw.jpg',
  'wave-december-wave': 'assets/medieval/wave/december-wave.jpg',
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
  'council-mirrors': 'assets/medieval/doors/day-22-national-cabinet.jpg',
  'service-shutdown': 'assets/medieval/doors/day-23-service-shutdown.jpg',
  'card-skimmer': 'assets/medieval/doors/day-24-card-skimmer.jpg',
  'christmas-skimmer': 'assets/medieval/doors/day-25-christmas-skimmer.jpg',
  'boxing-day-bell': 'assets/medieval/doors/day-26-boxing-day-bell.jpg',
  'counting-ledger': 'assets/medieval/doors/day-27-counting-ledger.jpg',
  'borrowed-key': 'assets/medieval/doors/day-28-borrowed-key.jpg',
  'wombat-padlock': 'assets/medieval/doors/day-29-quiet-postcard.jpg',
  'aldi-middle-aisle': 'assets/medieval/doors/day-19-aldi-aisle.jpg',
  'culture-kings-yotpo': 'assets/medieval/doors/day-30-culture-kings.jpg'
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

// The pictures are decorative (alt=""): the text beside each one carries the meaning
const picture = (className, src) =>
  `<img class="${className}" src="${src}" alt="" width="420" height="420" loading="lazy" decoding="async" />`;

export const getDoorArt = (iconId) => picture('door-vignette', DOOR_ART_MAP[iconId] ?? PLACEHOLDER_ART_MAP[iconId]);

export const getGuideArt = (plateId) => picture('guide-miniature', GUIDE_ART_MAP[plateId]);

export function getSealedArt(dayNum) {
  const key = { 24: 'christmas', 25: 'christmas', 31: 'nye' }[dayNum] ?? 'standard';
  return picture('seal-shutter-img', SEALED_ART_MAP[key]);
}

export function renderSwoopingMagpie() {
  return `<img class="egg-magpie-img" src="assets/medieval/eggs/magpie-swoop.webp" alt="" width="170" height="170" decoding="async" />`;
}

export function renderPeekingPossum() {
  return `<img class="egg-possum-img" src="assets/medieval/eggs/possum-peek.webp" alt="" width="112" height="112" decoding="async" />`;
}
