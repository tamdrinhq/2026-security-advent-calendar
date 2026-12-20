// Unified Australian Golden Age Fairy Tale pen-and-ink & watercolor SVG artwork.
// Arthur Rackham x May Gibbs x Ivan Bilibin aesthetic on aged vellum.
// Licensed under CC BY 4.0 (see LICENSE-CONTENT).

export function renderStorybookCorners() {
  const waratah = (x, y, s = 1) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <g fill="#B33236" stroke="#2D1B17" stroke-width="1">
        <path d="M0 -24 C6 -12, 9 -4, 0 0 C-9 -4, -6 -12, 0 -24z"/>
        <path d="M0 -24 C6 -12, 9 -4, 0 0 C-9 -4, -6 -12, 0 -24z" transform="rotate(40)"/>
        <path d="M0 -24 C6 -12, 9 -4, 0 0 C-9 -4, -6 -12, 0 -24z" transform="rotate(80)"/>
        <path d="M0 -24 C6 -12, 9 -4, 0 0 C-9 -4, -6 -12, 0 -24z" transform="rotate(120)"/>
        <path d="M0 -24 C6 -12, 9 -4, 0 0 C-9 -4, -6 -12, 0 -24z" transform="rotate(160)"/>
        <path d="M0 -24 C6 -12, 9 -4, 0 0 C-9 -4, -6 -12, 0 -24z" transform="rotate(200)"/>
        <path d="M0 -24 C6 -12, 9 -4, 0 0 C-9 -4, -6 -12, 0 -24z" transform="rotate(240)"/>
        <path d="M0 -24 C6 -12, 9 -4, 0 0 C-9 -4, -6 -12, 0 -24z" transform="rotate(280)"/>
        <path d="M0 -24 C6 -12, 9 -4, 0 0 C-9 -4, -6 -12, 0 -24z" transform="rotate(320)"/>
      </g>
      <circle cx="0" cy="0" r="10.5" fill="#8C1E22" stroke="#2D1B17" stroke-width="0.9"/>
      <g fill="#F0CF82">
        <circle cx="-3.5" cy="-3.5" r="1.2"/><circle cx="2" cy="-4.5" r="1.2"/><circle cx="4.8" cy="-0.5" r="1.2"/>
        <circle cx="3" cy="4.2" r="1.2"/><circle cx="-2.5" cy="4" r="1.2"/><circle cx="0" cy="0" r="1.4"/>
      </g>
    </g>`;

  const banksiaCandle = (x, y) => `
    <g transform="translate(${x} ${y})">
      <!-- Warm flickering flame glow -->
      <ellipse class="candle-flame" cx="0" cy="-32" rx="18" ry="18" fill="url(#banksiaGlow)"/>
      <path class="candle-flame" d="M0 -42 C5 -34, 6 -28, 0 -24 C-6 -28, -5 -34, 0 -42z" fill="#F2C864" stroke="#9A6818" stroke-width="0.8"/>
      <ellipse class="candle-flame" cx="0" cy="-31" rx="2.4" ry="4.5" fill="#FFF8DC"/>
      <!-- Golden banksia cone candle -->
      <rect x="-10" y="-22" width="20" height="36" rx="10" fill="#D5A64A" stroke="#3B2B1A" stroke-width="1.3"/>
      <g stroke="#7A561E" stroke-width="0.9" opacity="0.7">
        <path d="M-7 -12h14M-9 -4h18M-9 4h18M-7 11h14"/>
      </g>
      <!-- Banksia serrated leaves -->
      <path d="M-10 12 C-26 6, -34 18, -14 20z" fill="#6F896E" stroke="#2D392C" stroke-width="1"/>
      <path d="M10 12 C26 6, 34 18, 14 20z" fill="#6F896E" stroke="#2D392C" stroke-width="1"/>
    </g>`;

  const topLeft = `
    <svg class="corner-art corner-tl" viewBox="0 0 280 220" aria-hidden="true">
      <g fill="none" stroke="#3D3125" stroke-linecap="round">
        <!-- Gnarled ghost-gum branch (Rackham x Gibbs ink wash) -->
        <path d="M-8 190 C18 140, 26 92, 16 42 C10 18, 32 8, 66 12 C110 16, 152 38, 206 18 C228 10, 250 12, 268 6" stroke="#C5B69B" stroke-width="18"/>
        <path d="M-8 190 C18 140, 26 92, 16 42 C10 18, 32 8, 66 12 C110 16, 152 38, 206 18 C228 10, 250 12, 268 6" stroke="#4D3D2D" stroke-width="2"/>
        <path d="M22 86 C56 76, 86 94, 114 114" stroke="#B6A58A" stroke-width="8"/>
        <path d="M22 86 C56 76, 86 94, 114 114" stroke="#4D3D2D" stroke-width="1.5"/>
      </g>
      <!-- Watercolor eucalyptus leaves -->
      <g fill="#7C987F" stroke="#2D392C" stroke-width="1.1">
        <path d="M98 28 C110 6, 134 10, 130 24 C118 28, 108 28, 98 28z"/>
        <path d="M138 30 C152 46, 136 66, 126 52 C130 42, 134 36, 138 30z"/>
        <path d="M174 26 C188 8, 212 12, 208 26 C194 28, 184 28, 174 26z"/>
        <path d="M214 22 C230 38, 214 58, 204 44 C208 34, 210 28, 214 22z"/>
        <path d="M24 126 C44 120, 56 140, 42 152 C32 142, 28 134, 24 126z"/>
        <path d="M84 96 C94 74, 116 78, 112 94 C100 96, 92 96, 84 96z"/>
      </g>
      <!-- Golden wattle sprays -->
      <g fill="#E4BA4E" stroke="#7A5A18" stroke-width="0.6">
        <circle cx="152" cy="36" r="4"/><circle cx="161" cy="32" r="4.3"/><circle cx="168" cy="40" r="3.6"/>
        <circle cx="158" cy="44" r="3.3"/><circle cx="48" cy="112" r="4"/><circle cx="56" cy="118" r="3.8"/>
      </g>
      ${waratah(62, 62, 0.96)}
      <!-- Peeling bark & gumnuts -->
      <g fill="#9A7B52" stroke="#3D2E1E" stroke-width="1">
        <path d="M108 108 l-4 9 q6 5 12 0 l-4 -9z"/>
        <ellipse cx="110" cy="108" rx="4.5" ry="2" fill="#C4A272"/>
      </g>
    </svg>`;

  const topRight = topLeft.replace('corner-tl', 'corner-tr');

  const bottomLeft = `
    <svg class="corner-art corner-bl" viewBox="0 0 220 180" aria-hidden="true">
      <defs>
        <radialGradient id="banksiaGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#FFF5C4" stop-opacity="0.95"/>
          <stop offset="45%" stop-color="#E7B752" stop-opacity="0.45"/>
          <stop offset="100%" stop-color="#E7B752" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <g fill="#7C987F" stroke="#2D392C" stroke-width="1">
        <path d="M12 130 C28 110, 54 114, 48 134 C34 136, 22 134, 12 130z"/>
        <path d="M62 152 C82 132, 108 140, 100 158 C84 158, 72 156, 62 152z"/>
        <path d="M36 90 C22 68, 42 52, 52 72 C46 80, 42 86, 36 90z"/>
      </g>
      <g fill="#E4BA4E" stroke="#7A5A18" stroke-width="0.6">
        <circle cx="96" cy="128" r="3.6"/><circle cx="104" cy="122" r="4"/><circle cx="112" cy="130" r="3.4"/>
      </g>
      ${banksiaCandle(68, 108)}
      ${waratah(46, 134, 0.88)}
    </svg>`;

  const bottomRight = `
    <svg class="corner-art corner-br" viewBox="0 0 220 180" aria-hidden="true">
      <g transform="translate(220 0) scale(-1 1)">
        <g fill="#7C987F" stroke="#2D392C" stroke-width="1">
          <path d="M12 130 C28 110, 54 114, 48 134 C34 136, 22 134, 12 130z"/>
          <path d="M62 152 C82 132, 108 140, 100 158 C84 158, 72 156, 62 152z"/>
          <path d="M36 90 C22 68, 42 52, 52 72 C46 80, 42 86, 36 90z"/>
        </g>
        <g fill="#E4BA4E" stroke="#7A5A18" stroke-width="0.6">
          <circle cx="96" cy="128" r="3.6"/><circle cx="104" cy="122" r="4"/><circle cx="112" cy="130" r="3.4"/>
        </g>
        ${banksiaCandle(68, 108)}
        ${waratah(46, 134, 0.88)}
      </g>
    </svg>`;

  return topLeft + topRight + bottomLeft + bottomRight;
}

const INK = '#26211B';

const DOOR_ART = {
  'kookaburra-sms': `
    <!-- Laughing kookaburra mocking a glowing phishing smartphone -->
    <rect x="0" y="0" width="160" height="124" fill="#EFE6D2"/>
    <path d="M0 92 Q80 80 160 96 L160 124 L0 124z" fill="#D9CFB7"/>
    <path d="M8 94 C40 84, 72 78, 102 84" stroke="#6B5439" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M8 94 C40 84, 72 78, 102 84" stroke="${INK}" stroke-width="1.4" fill="none"/>
    <g fill="#7C987F" stroke="${INK}" stroke-width="1">
      <ellipse cx="40" cy="96" rx="14" ry="5" transform="rotate(24 40 96)"/>
      <ellipse cx="86" cy="96" rx="12" ry="4.5" transform="rotate(-18 86 96)"/>
    </g>
    <!-- Kookaburra -->
    <ellipse cx="52" cy="64" rx="17" ry="20" fill="#F8F1E2" stroke="${INK}" stroke-width="1.5" transform="rotate(-14 52 64)"/>
    <path d="M36 58 C46 52, 58 64, 54 78 C40 74, 34 66, 36 58z" fill="#8C6A4A" stroke="${INK}" stroke-width="1.3"/>
    <path d="M40 62 C44 65, 48 64, 50 61" stroke="#6A93A5" stroke-width="2.5" fill="none"/>
    <circle cx="57" cy="40" r="11.5" fill="#F8F1E2" stroke="${INK}" stroke-width="1.4"/>
    <path d="M47 36 C54 31, 63 32, 65 38" fill="#6F5137"/>
    <circle cx="61" cy="39" r="2" fill="${INK}"/>
    <!-- Wide laughing beak -->
    <path d="M66 36 L88 32 L68 41z" fill="#4B3E31" stroke="${INK}" stroke-width="1"/>
    <path d="M66 42 L86 48 L67 45z" fill="#6E5A46" stroke="${INK}" stroke-width="1"/>
    <!-- Floating phishing phone -->
    <g transform="translate(106 34) rotate(12)">
      <rect x="0" y="0" width="32" height="52" rx="5" fill="#3B4D46" stroke="${INK}" stroke-width="1.6"/>
      <rect x="3" y="6" width="26" height="38" rx="2" fill="#FAF5EB"/>
      <rect x="6" y="13" width="20" height="10" rx="2" fill="#9E2126"/>
      <text x="16" y="20" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="4.8" font-weight="700" fill="#FAF5EB">LINKT?</text>
      <path d="M7 28h18M7 33h13" stroke="#8C7E66" stroke-width="2" stroke-linecap="round"/>
    </g>
    <text x="90" y="24" font-family="Fraunces, serif" font-style="italic" font-size="11" fill="#9E2126">Ha! Ha!</text>
  `,
  'drinks-banksia': `
    <rect x="0" y="0" width="160" height="124" fill="#EFE6D2"/>
    <circle cx="80" cy="64" r="44" fill="#E6D8B8" opacity="0.7"/>
    <!-- Festive wine glass -->
    <path d="M56 26h48l-5 32a20 20 0 0 1-38 0l-5-32z" fill="#FAF5EB" stroke="${INK}" stroke-width="1.6"/>
    <path d="M61 48h38l-3 11a17 17 0 0 1-32 0l-3-11z" fill="#9E2126" opacity="0.88"/>
    <path d="M80 76v28m-18 0h36" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>
    <!-- Bottlebrush sprig -->
    <g transform="translate(96 34) rotate(26)">
      <ellipse cx="18" cy="0" rx="18" ry="6.5" fill="#A8242B" stroke="${INK}" stroke-width="1"/>
      <path d="M6 -6v12M12 -7v14M18 -8v16M24 -7v14M30 -5v10" stroke="#E8C26A" stroke-width="1.1"/>
    </g>
    <!-- Tiny exclamation tag -->
    <g transform="translate(30 48) rotate(-14)">
      <rect x="0" y="0" width="28" height="18" rx="2" fill="#FBF6EA" stroke="#9E2126" stroke-width="1.4"/>
      <text x="14" y="12" text-anchor="middle" font-family="Fraunces, serif" font-size="8" font-weight="700" fill="#9E2126">! DATA</text>
    </g>
  `,
  'inbox-possum': `
    <rect x="0" y="0" width="160" height="124" fill="#ECE2CC"/>
    <!-- Stack of overflowing wax-sealed letters -->
    <g stroke="${INK}" stroke-width="1.3">
      <rect x="20" y="64" width="66" height="42" rx="3" fill="#FAF5EB" transform="rotate(-12 53 85)"/>
      <rect x="74" y="60" width="68" height="42" rx="3" fill="#F4E8CF" transform="rotate(14 108 81)"/>
      <rect x="44" y="54" width="72" height="46" rx="3" fill="#FAF5EB"/>
      <path d="M44 58l36 22 36-22" fill="none"/>
      <circle cx="80" cy="80" r="7" fill="#9E2126"/>
    </g>
    <!-- Cheeky ringtail possum popping out behind letters -->
    <circle cx="80" cy="40" r="15" fill="#9A8F82" stroke="${INK}" stroke-width="1.4"/>
    <ellipse cx="67" cy="27" rx="5" ry="7" fill="#9A8F82" stroke="${INK}" stroke-width="1.3" transform="rotate(-20 67 27)"/>
    <ellipse cx="93" cy="27" rx="5" ry="7" fill="#9A8F82" stroke="${INK}" stroke-width="1.3" transform="rotate(20 93 27)"/>
    <circle cx="75" cy="39" r="2.2" fill="${INK}"/><circle cx="85" cy="39" r="2.2" fill="${INK}"/>
    <circle cx="80" cy="44" r="2.5" fill="#B5656A"/>
    <path d="M108 38 C126 30, 134 52, 118 58" fill="none" stroke="#9A8F82" stroke-width="5" stroke-linecap="round"/>
  `,
  'banksia-trolley': `
    <rect x="0" y="0" width="160" height="124" fill="#EFE4CC"/>
    <path d="M0 98 H160 V124 H0z" fill="#D5C8AE"/>
    <!-- Big Bad Banksia Man (May Gibbs nod!) -->
    <g transform="translate(46 58)">
      <ellipse cx="0" cy="0" rx="20" ry="26" fill="#A07E4A" stroke="${INK}" stroke-width="1.6"/>
      <!-- Spiky banksia tufts -->
      <path d="M-20 -10l-7-4 5 8M-19 6l-8 1 7 6M20 -10l7-4-5 8M19 6l8 1-7 6M-6 -25l-2-8 6 6M6 -25l2-8-6 6" fill="#8A6938" stroke="${INK}" stroke-width="1.1"/>
      <!-- Grumpy eyes & beard -->
      <path d="M-12 -8l8 4M12 -8l-8 4" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      <circle cx="-7" cy="-2" r="2.3" fill="${INK}"/><circle cx="7" cy="-2" r="2.3" fill="${INK}"/>
      <path d="M-9 10c4-4 14-4 18 0" fill="none" stroke="${INK}" stroke-width="1.8"/>
      <path d="M-10 24v18m20-18v18" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>
    </g>
    <!-- Trolley with bow -->
    <path d="M68 62h8l5 24h28l5-18H78" fill="none" stroke="${INK}" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="84" cy="94" r="4.5" fill="${INK}"/><circle cx="104" cy="94" r="4.5" fill="${INK}"/>
    <rect x="85" y="54" width="16" height="14" rx="2" fill="#FAF5EB" stroke="#9E2126" stroke-width="1.5"/>
    <path d="M93 54v14m-8-7h16" stroke="#9E2126" stroke-width="1.8"/>
    <!-- Red AusPost box with fairy lights -->
    <rect x="122" y="34" width="26" height="62" rx="8" fill="#A8242B" stroke="${INK}" stroke-width="1.5"/>
    <rect x="127" y="54" width="16" height="4.5" rx="1" fill="#1C2B24"/>
    <path d="M122 68q13 10 26-2" fill="none" stroke="#E6C073" stroke-width="1.3"/>
    <circle cx="128" cy="72" r="2.6" fill="#FFF3B8"/><circle cx="141" cy="70" r="2.6" fill="#FFF3B8"/>
  `,
  'magpie-passwords': `
    <rect x="0" y="0" width="160" height="124" fill="#EEE5D1"/>
    <g fill="#7C987F" opacity="0.5"><ellipse cx="28" cy="108" rx="34" ry="12"/><ellipse cx="136" cy="112" rx="30" ry="10"/></g>
    <!-- Swooping magpie -->
    <path d="M22 44 C40 24, 62 32, 72 48 C54 46, 36 52, 22 44z" fill="#1F2426" stroke="${INK}" stroke-width="1.3"/>
    <ellipse cx="78" cy="52" rx="22" ry="12" fill="#1F2426" stroke="${INK}" stroke-width="1.4" transform="rotate(-8 78 52)"/>
    <path d="M62 56c12-6 24-6 30 0-8 7-20 8-30 0z" fill="#FAF5EB"/>
    <path d="M74 36 C82 14, 106 16, 114 34 C98 38, 86 42, 74 36z" fill="#1F2426"/>
    <circle cx="98" cy="48" r="8.5" fill="#1F2426"/>
    <circle cx="101" cy="46" r="1.9" fill="#C93B3B"/>
    <path d="M106 46l14 3-14 3z" fill="#C8CDD0" stroke="${INK}" stroke-width="1"/>
    <!-- Crisp real-text PASSWORDS.TXT scroll -->
    <g transform="translate(36 74) rotate(-6)">
      <rect x="0" y="0" width="88" height="26" rx="4" fill="#FAF2DE" stroke="#6E5224" stroke-width="1.5"/>
      <ellipse cx="0" cy="13" rx="4" ry="13" fill="#E3CE9E" stroke="#6E5224" stroke-width="1.2"/>
      <ellipse cx="88" cy="13" rx="4" ry="13" fill="#E3CE9E" stroke="#6E5224" stroke-width="1.2"/>
      <text x="44" y="16" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" font-weight="700" letter-spacing="0.4" fill="#9E2126">PASSWORDS.TXT</text>
    </g>
    <path d="M76 62v14m10-14v13" stroke="${INK}" stroke-width="1.6"/>
  `,
  'koala-server': `
    <rect x="0" y="0" width="160" height="124" fill="#E8DEC7"/>
    <!-- Hollow gum tree trunk on right -->
    <path d="M88 0 H160 V124 H84 C88 86, 86 46, 88 0z" fill="#A68D6A" stroke="${INK}" stroke-width="1.5"/>
    <rect x="98" y="20" width="44" height="82" rx="14" fill="#2A231B"/>
    <rect x="104" y="30" width="32" height="62" rx="3" fill="#3B4D46" stroke="#C89B45" stroke-width="1.5"/>
    <g fill="#E6C073"><circle cx="112" cy="42" r="2.2"/><circle cx="112" cy="58" r="2.2"/><circle cx="112" cy="74" r="2.2"/></g>
    <path d="M120 42h10m-10 16h10m-10 16h10" stroke="#9AC2B0" stroke-width="2" stroke-linecap="round"/>
    <!-- Koala wearing May Gibbs gumnut cap unplugging cable -->
    <circle cx="48" cy="56" r="17" fill="#A4A097" stroke="${INK}" stroke-width="1.5"/>
    <circle cx="31" cy="48" r="8" fill="#A4A097" stroke="${INK}" stroke-width="1.3"/>
    <circle cx="65" cy="48" r="8" fill="#A4A097" stroke="${INK}" stroke-width="1.3"/>
    <ellipse cx="48" cy="58" rx="4.5" ry="6.5" fill="#3B3530"/>
    <path d="M39 53h5m8 0h5" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
    <!-- Gumnut hat! -->
    <path d="M36 42 C42 28, 54 28, 60 42z" fill="#8C6B43" stroke="${INK}" stroke-width="1.3"/>
    <ellipse cx="48" cy="42" rx="13" ry="3.5" fill="#6E5231" stroke="${INK}" stroke-width="1.2"/>
    <ellipse cx="48" cy="88" rx="19" ry="22" fill="#A4A097" stroke="${INK}" stroke-width="1.5"/>
    <!-- Unplugged power plug -->
    <path d="M104 82 C88 86, 84 74, 72 78" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <rect x="64" y="72" width="12" height="10" rx="2" fill="#FAF5EB" stroke="${INK}" stroke-width="1.4"/>
    <path d="M64 75h-5m5 4h-5" stroke="#9E2126" stroke-width="2" stroke-linecap="round"/>
  `,
  'kangaroo-shield': `
    <rect x="0" y="0" width="160" height="124" fill="#EFE6D2"/>
    <path d="M0 98 Q80 90 160 100 V124 H0z" fill="#D5C8AE"/>
    <path d="M22 92c12-2 20-8 24-18" fill="none" stroke="#B77D49" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="52" cy="70" rx="15" ry="21" fill="#C98E55" stroke="${INK}" stroke-width="1.5" transform="rotate(-10 52 70)"/>
    <ellipse cx="58" cy="73" rx="8" ry="13" fill="#EBD3B2"/>
    <circle cx="50" cy="40" r="10" fill="#C98E55" stroke="${INK}" stroke-width="1.4"/>
    <ellipse cx="45" cy="26" rx="3.5" ry="9" fill="#C98E55" stroke="${INK}" stroke-width="1.2" transform="rotate(-14 45 26)"/>
    <ellipse cx="55" cy="26" rx="3.5" ry="9" fill="#C98E55" stroke="${INK}" stroke-width="1.2" transform="rotate(14 55 26)"/>
    <circle cx="54" cy="39" r="1.6" fill="${INK}"/>
    <!-- Gilded medical shield -->
    <path d="M108 26l26 9v21c0 18-11 30-26 37-15-7-26-19-26-37V35l26-9z" fill="#D8AC52" stroke="${INK}" stroke-width="1.8"/>
    <path d="M108 35l18 6.5v15.5c0 12.5-7.5 21-18 26.5-10.5-5.5-18-14-18-26.5V41.5L108 35z" fill="#FAF5EB"/>
    <path d="M108 46v24m-12-12h24" stroke="#9E2126" stroke-width="5.5" stroke-linecap="round"/>
  `,
  'possum-000': `
    <rect x="0" y="0" width="160" height="124" fill="#EEE3CE"/>
    <!-- Vintage rotary 000 phone -->
    <path d="M36 44c22-18 66-18 88 0" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
    <path d="M36 44c22-18 66-18 88 0" fill="none" stroke="#C89B45" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M46 66l14-18h40l14 18v26a6 6 0 0 1-6 6H52a6 6 0 0 1-6-6V66z" fill="#8E2228" stroke="${INK}" stroke-width="1.6"/>
    <circle cx="80" cy="74" r="17" fill="#FAF5EB" stroke="#C89B45" stroke-width="2.5"/>
    <text x="80" y="79" text-anchor="middle" font-family="Fraunces, serif" font-weight="700" font-size="13" fill="#8E2228">000</text>
    <!-- Tangled cord -->
    <path d="M44 82 C16 86, 20 56, 36 58 C50 60, 26 98, 46 102" fill="none" stroke="${INK}" stroke-width="2.4"/>
    <g transform="translate(114 34) rotate(18)">
      <ellipse cx="0" cy="0" rx="10" ry="5" fill="#5D7E63" stroke="${INK}" stroke-width="1"/>
      <circle cx="-4" cy="4" r="3.2" fill="#9E2126"/><circle cx="2" cy="6" r="3.2" fill="#9E2126"/>
    </g>
  `,
  'wrench-ddos': `
    <rect x="0" y="0" width="160" height="124" fill="#EAE0CA"/>
    <!-- Bewildered wombat beside giant wrench & bot wave -->
    <ellipse cx="56" cy="78" rx="28" ry="20" fill="#8C7B6B" stroke="${INK}" stroke-width="1.5"/>
    <circle cx="38" cy="68" r="13" fill="#8C7B6B" stroke="${INK}" stroke-width="1.4"/>
    <circle cx="33" cy="66" r="2" fill="${INK}"/>
    <ellipse cx="28" cy="72" rx="4" ry="3" fill="#3B322A"/>
    <path d="M84 82l44-44" stroke="#6E7B7F" stroke-width="10" stroke-linecap="round"/>
    <path d="M84 82l44-44" stroke="${INK}" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="128" cy="36" r="12" fill="#D8AC52" stroke="${INK}" stroke-width="1.6"/>
    <text x="58" y="34" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8.5" font-weight="700" fill="#9E2126">DDoS ≠ LEAK</text>
    <path d="M16 106q18-10 36 0t36 0t36 0t36 0" fill="none" stroke="#5D808C" stroke-width="3"/>
  `,
  'echidna-chest': `
    <rect x="0" y="0" width="160" height="124" fill="#EFE6D2"/>
    <path d="M0 98 H160 V124 H0z" fill="#D8CBB2"/>
    <!-- Bespectacled echidna guarding locked ID chest -->
    <rect x="26" y="64" width="54" height="36" rx="4" fill="#A07544" stroke="${INK}" stroke-width="1.6"/>
    <path d="M26 76h54" stroke="#6E4D28" stroke-width="2.5"/>
    <rect x="48" y="70" width="10" height="14" rx="2" fill="#E6C073" stroke="${INK}" stroke-width="1.3"/>
    <ellipse cx="106" cy="78" rx="28" ry="20" fill="#6F563F" stroke="${INK}" stroke-width="1.5"/>
    <!-- Echidna quills -->
    <path d="M84 64l-8-10 12 4M96 58l-4-12 10 8M110 56l2-12 6 10M124 62l8-10-2 12" fill="#5A4532" stroke="${INK}" stroke-width="1"/>
    <circle cx="84" cy="78" r="10" fill="#B69571" stroke="${INK}" stroke-width="1.3"/>
    <circle cx="82" cy="75" r="4" fill="none" stroke="#E6C073" stroke-width="1.6"/>
    <path d="M74 80l-12 3" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>
  `,
  'wombat-container': `
    <rect x="0" y="0" width="160" height="124" fill="#ECE2CC"/>
    <rect x="22" y="50" width="90" height="48" rx="3" fill="#527664" stroke="${INK}" stroke-width="1.6"/>
    <path d="M38 50v48m16-48v48m16-48v48m16-48v48" stroke="#304A3D" stroke-width="2"/>
    <g transform="translate(114 34) rotate(-26)">
      <rect x="-14" y="-8" width="28" height="16" rx="3" fill="#D5A64A" stroke="${INK}" stroke-width="1.5"/>
      <path d="M0 8v34" stroke="#6E4D28" stroke-width="5" stroke-linecap="round"/>
    </g>
    <path d="M22 102h116" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
  `,
  'parmy-rx': `
    <rect x="0" y="0" width="160" height="124" fill="#F0E6D2"/>
    <rect x="26" y="34" width="44" height="58" rx="6" fill="#FAF5EB" stroke="${INK}" stroke-width="1.6"/>
    <rect x="32" y="22" width="32" height="12" rx="3" fill="#D5A64A" stroke="${INK}" stroke-width="1.4"/>
    <path d="M48 52v22m-11-11h22" stroke="#9E2126" stroke-width="5" stroke-linecap="round"/>
    <circle cx="108" cy="70" r="28" fill="#FAF5EB" stroke="${INK}" stroke-width="1.6"/>
    <circle cx="108" cy="70" r="20" fill="#C47835" stroke="${INK}" stroke-width="1.2"/>
    <ellipse cx="108" cy="69" rx="13" ry="9" fill="#9E2126"/>
    <text x="108" y="109" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7" font-weight="700" fill="${INK}">ID SCANNED</text>
  `,
  'clinic-hearth': `
    <rect x="0" y="0" width="160" height="124" fill="#ECE2CC"/>
    <path d="M80 18l38 14v28c0 24-16 39-38 48-22-9-38-24-38-48V32l38-14z" fill="#FAF5EB" stroke="#B88732" stroke-width="2.5"/>
    <path d="M80 28l29 11v20c0 17-12 28-29 36-17-8-29-19-29-36V39l29-11z" fill="#EFE4CE"/>
    <path d="M80 42v32m-16-16h32" stroke="#9E2126" stroke-width="7.5" stroke-linecap="round"/>
    <circle cx="116" cy="86" r="12" fill="#9E2126" stroke="${INK}" stroke-width="1.4"/>
    <text x="116" y="89" text-anchor="middle" font-family="Fraunces, serif" font-size="7" font-weight="700" fill="#FAF5EB">WRIT</text>
  `,
  'ticket-pizza': `
    <rect x="0" y="0" width="160" height="124" fill="#EFE6D2"/>
    <g transform="rotate(-10 56 62)">
      <rect x="20" y="40" width="72" height="40" rx="3" fill="#E3B95F" stroke="${INK}" stroke-width="1.6"/>
      <text x="56" y="64" text-anchor="middle" font-family="Fraunces, serif" font-weight="700" font-size="11" fill="${INK}">ADMIT ONE</text>
    </g>
    <path d="M86 38l52 24-44 46L86 38z" fill="#ECC055" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
    <circle cx="102" cy="68" r="4.5" fill="#9E2126"/><circle cx="112" cy="82" r="4" fill="#9E2126"/><circle cx="98" cy="84" r="3.4" fill="#9E2126"/>
  `,
  'passkey-glider': `
    <rect x="0" y="0" width="160" height="124" fill="#E9DFC9"/>
    <path d="M0 0 H68 V124 H0z" fill="#9F8663" stroke="${INK}" stroke-width="1.5"/>
    <ellipse cx="46" cy="64" rx="22" ry="30" fill="#2A2118"/>
    <!-- Cute sugar glider peeking with glowing golden passkey -->
    <circle cx="48" cy="62" r="14" fill="#D5D0C7" stroke="${INK}" stroke-width="1.3"/>
    <circle cx="43" cy="59" r="2.6" fill="${INK}"/><circle cx="54" cy="59" r="2.6" fill="${INK}"/>
    <circle cx="49" cy="64" r="2" fill="#B5656A"/>
    <g transform="translate(76 58) rotate(10)">
      <circle cx="12" cy="0" r="14" fill="none" stroke="#C8932F" stroke-width="5"/>
      <path d="M26 0h38m-8 0v11m-9-11v8" stroke="#C8932F" stroke-width="5" stroke-linecap="round"/>
      <circle cx="12" cy="0" r="5" fill="#9E2126"/>
    </g>
  `,
  'qantas-cockatoo': `
    <rect x="0" y="0" width="160" height="124" fill="#EFE6D2"/>
    <ellipse cx="78" cy="70" rx="20" ry="26" fill="#FAF5EB" stroke="${INK}" stroke-width="1.5"/>
    <!-- Sulphur crest -->
    <path d="M72 34 C60 12, 82 12, 84 34 C86 18, 100 18, 92 38" fill="#F0C74B" stroke="${INK}" stroke-width="1.3"/>
    <circle cx="80" cy="44" r="12" fill="#FAF5EB" stroke="${INK}" stroke-width="1.4"/>
    <circle cx="85" cy="42" r="2" fill="${INK}"/>
    <path d="M90 42l12 4-12 5z" fill="#3B3530"/>
    <!-- Call-centre headset -->
    <path d="M65 44a16 16 0 0 1 30 0" fill="none" stroke="#9E2126" stroke-width="3.5"/>
    <rect x="60" y="42" width="9" height="14" rx="3" fill="#9E2126" stroke="${INK}" stroke-width="1.2"/>
    <path d="M112 28l28-8-14 26-5-9-9-9z" fill="#FAF5EB" stroke="${INK}" stroke-width="1.4"/>
  `,
  'health-owlet': `
    <rect x="0" y="0" width="160" height="124" fill="#ECE2CC"/>
    <rect x="34" y="64" width="92" height="44" rx="4" fill="#FAF5EB" stroke="#B88732" stroke-width="2"/>
    <text x="80" y="90" text-anchor="middle" font-family="Fraunces, serif" font-weight="700" font-size="16" fill="#9E2126">11 &gt; 1M</text>
    <text x="80" y="102" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="6.5" font-weight="700" fill="${INK}">OAIC H1 2026</text>
    <!-- Owlet nightjar -->
    <ellipse cx="80" cy="42" rx="18" ry="20" fill="#7D7366" stroke="${INK}" stroke-width="1.5"/>
    <circle cx="73" cy="36" r="5" fill="#FAF5EB" stroke="${INK}" stroke-width="1.2"/><circle cx="87" cy="36" r="5" fill="#FAF5EB" stroke="${INK}" stroke-width="1.2"/>
    <circle cx="73" cy="36" r="2.2" fill="${INK}"/><circle cx="87" cy="36" r="2.2" fill="${INK}"/>
    <path d="M77 42l3 4 3-4z" fill="#3B322A"/>
  `,
  'platypus-judge': `
    <rect x="0" y="0" width="160" height="124" fill="#EFE6D2"/>
    <!-- Bench -->
    <rect x="0" y="80" width="160" height="44" fill="#8E6C47" stroke="${INK}" stroke-width="1.5"/>
    <!-- Platypus judge wearing curled horsehair wig -->
    <ellipse cx="64" cy="64" rx="20" ry="22" fill="#7B563A" stroke="${INK}" stroke-width="1.5"/>
    <path d="M44 48 C44 26, 84 26, 84 48 L88 58 L78 58 L78 44 C72 40, 56 40, 50 44 L50 58 L40 58z" fill="#EFECE6" stroke="${INK}" stroke-width="1.4"/>
    <circle cx="58" cy="48" r="2" fill="${INK}"/><circle cx="70" cy="48" r="2" fill="${INK}"/>
    <ellipse cx="64" cy="58" rx="15" ry="7" fill="#463E38" stroke="${INK}" stroke-width="1.3"/>
    <!-- Stamped $5.8M document -->
    <g transform="translate(86 84) rotate(-6)">
      <rect x="0" y="0" width="58" height="28" rx="3" fill="#FAF5EB" stroke="#9E2126" stroke-width="2"/>
      <text x="29" y="19" text-anchor="middle" font-family="Fraunces, serif" font-weight="700" font-size="14" fill="#9E2126">$5.8M</text>
    </g>
  `,
  'emu-cctv': `
    <rect x="0" y="0" width="160" height="124" fill="#ECE2CC"/>
    <!-- Gum tree on right -->
    <rect x="118" y="0" width="42" height="124" fill="#A68D6A" stroke="${INK}" stroke-width="1.5"/>
    <!-- CCTV strapped to tree -->
    <g transform="translate(84 36) rotate(-12)">
      <rect x="0" y="0" width="38" height="18" rx="3" fill="#E3D9C4" stroke="${INK}" stroke-width="1.6"/>
      <circle cx="4" cy="9" r="6" fill="#2A3330" stroke="${INK}" stroke-width="1.2"/>
      <circle cx="3" cy="8" r="2" fill="#9E2126"/>
    </g>
    <!-- Deadpan emu staring eye-to-lens -->
    <path d="M56 124 C54 88, 48 64, 54 44" fill="none" stroke="#5A4B3C" stroke-width="12" stroke-linecap="round"/>
    <circle cx="54" cy="40" r="11" fill="#5A4B3C" stroke="${INK}" stroke-width="1.4"/>
    <circle cx="59" cy="39" r="3" fill="#E6C073" stroke="${INK}" stroke-width="1"/>
    <circle cx="60" cy="39" r="1.4" fill="${INK}"/>
    <path d="M64 40l14 2-14 4z" fill="#3B322A"/>
    <path d="M40 30l4-6m8 4l2-8" stroke="${INK}" stroke-width="1.5" stroke-linecap="round"/>
  `,
  'wreath-today': `
    <rect x="0" y="0" width="160" height="124" fill="#F2E7CE"/>
    <circle cx="80" cy="62" r="42" fill="none" stroke="#5E8068" stroke-width="13" stroke-dasharray="16 6"/>
    <circle cx="80" cy="62" r="42" fill="none" stroke="#B88732" stroke-width="2.5" stroke-dasharray="6 10"/>
    <g fill="#E4BA4E">
      <circle cx="80" cy="18" r="5"/><circle cx="118" cy="40" r="5"/><circle cx="118" cy="84" r="5"/>
      <circle cx="80" cy="106" r="5"/><circle cx="42" cy="84" r="5"/><circle cx="42" cy="40" r="5"/>
    </g>
    <g fill="#9E2126">
      <circle cx="102" cy="24" r="4.5"/><circle cx="122" cy="62" r="4.5"/><circle cx="102" cy="100" r="4.5"/>
      <circle cx="58" cy="100" r="4.5"/><circle cx="38" cy="62" r="4.5"/><circle cx="58" cy="24" r="4.5"/>
    </g>
    <text x="80" y="57" text-anchor="middle" font-family="Fraunces, serif" font-weight="700" font-size="11" fill="#9E2126">TODAY</text>
    <text x="80" y="74" text-anchor="middle" font-family="Fraunces, serif" font-style="italic" font-size="15" fill="${INK}">20 Dec</text>
  `
};

const GUIDE_ART = {
  'credit-freeze': `
    <rect x="78" y="34" width="66" height="40" rx="5" fill="#1C2B24" stroke="#B88732" stroke-width="1.8"/>
    <text x="111" y="51" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.5" font-weight="700" fill="#E6C073">EQUIFAX</text>
    <rect x="88" y="48" width="68" height="40" rx="5" fill="#2A4D75" stroke="#B88732" stroke-width="1.8"/>
    <text x="122" y="67" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.5" font-weight="700" fill="#FAF5EB">EXPERIAN</text>
    <text x="122" y="78" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="6" fill="#D4E4F2">+ ILLION</text>
    <path d="M44 48v-11a14 14 0 0 1 28 0v11" fill="none" stroke="#9C7125" stroke-width="5.5" stroke-linecap="round"/>
    <rect x="36" y="46" width="44" height="40" rx="6" fill="#D8AC52" stroke="${INK}" stroke-width="1.8"/>
    <circle cx="58" cy="63" r="4.5" fill="${INK}"/><path d="M55 66l-1.5 9h9l-1.5-9z" fill="${INK}"/>
  `,
  'golden-passkey': `
    <path d="M18 92l128-14" stroke="#6E5438" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="62" cy="64" rx="18" ry="22" fill="#EFE4CE" stroke="${INK}" stroke-width="1.5" transform="rotate(-14 62 64)"/>
    <path d="M46 54c10-4 20 8 18 22-14-4-22-12-18-22z" fill="#7D5C3E"/>
    <circle cx="66" cy="38" r="12" fill="#FAF5EB" stroke="${INK}" stroke-width="1.4"/>
    <circle cx="70" cy="37" r="2.2" fill="${INK}"/>
    <path d="M76 36l16 4-16 5z" fill="#4E4237"/>
    <g transform="translate(92 40) rotate(24)">
      <circle cx="0" cy="0" r="11" fill="none" stroke="#C8932F" stroke-width="4.5"/>
      <path d="M11 0h28m-6 0v8m-7-8v6" stroke="#C8932F" stroke-width="4" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="3.5" fill="#9E2126"/>
    </g>
    <path d="M138 56l14 5v10c0 8-5 13-14 17-9-4-14-9-14-17V61l14-5z" fill="#1C2B24" stroke="#B88732" stroke-width="1.8"/>
    <path d="M132 71l4 4 8-8" fill="none" stroke="#3DDC97" stroke-width="2.5" stroke-linecap="round"/>
  `,
  'mygov-hearth': `
    <rect x="34" y="24" width="90" height="62" rx="4" fill="#D5C8B0" stroke="${INK}" stroke-width="1.6"/>
    <rect x="26" y="16" width="106" height="10" rx="2" fill="#8C6625"/>
    <path d="M52 86V54a27 27 0 0 1 54 0v32z" fill="#1C2B24"/>
    <path d="M79 44c10 12 16 20 12 30-4 8-20 8-24 0-4-10 2-18 12-30z" fill="#C95922"/>
    <path d="M79 54c6 8 8 14 6 20-2 5-10 5-12 0-2-6 0-12 6-20z" fill="#F2CA66"/>
    <path d="M126 42l20 7v15c0 12-8 19-20 25-12-6-20-13-20-25V49l20-7z" fill="#D8AC52" stroke="${INK}" stroke-width="1.6"/>
    <g font-family="Plus Jakarta Sans, sans-serif" font-size="7" font-weight="700" fill="${INK}">
      <rect x="28" y="88" width="38" height="16" rx="3" fill="#FAF5EB" stroke="#B88732"/><text x="47" y="99" text-anchor="middle">myGov</text>
      <rect x="71" y="88" width="32" height="16" rx="3" fill="#FAF5EB" stroke="#B88732"/><text x="87" y="99" text-anchor="middle">ATO</text>
      <rect x="108" y="88" width="44" height="16" rx="3" fill="#FAF5EB" stroke="#B88732"/><text x="130" y="99" text-anchor="middle">Medicare</text>
    </g>
  `,
  'unverified-texts': `
    <g transform="rotate(-8 82 54)">
      <rect x="34" y="24" width="94" height="60" rx="5" fill="#F0E4CC" stroke="${INK}" stroke-width="1.6"/>
      <path d="M34 28l47 30 47-30" fill="none" stroke="${INK}" stroke-width="1.4"/>
      <path d="M81 24v60M34 54h94" stroke="#9E2126" stroke-width="5"/>
      <rect x="48" y="42" width="66" height="18" rx="2" fill="#FAF5EB" stroke="#9E2126" stroke-width="1.8"/>
      <text x="81" y="54" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" font-weight="700" fill="#9E2126">UNVERIFIED</text>
    </g>
    <circle cx="122" cy="64" r="18" fill="rgba(250,245,235,0.45)" stroke="#9A6D22" stroke-width="3.2"/>
    <path d="M134 78l16 16" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
  `,
  'burner-alias': `
    <path d="M68 48h8l6 26h26l5-18H76" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="84" cy="82" r="4" fill="${INK}"/><circle cx="104" cy="82" r="4" fill="${INK}"/>
    <g fill="#F0E4CC" stroke="${INK}" stroke-width="1.2">
      <rect x="20" y="54" width="28" height="20" rx="2" transform="rotate(-38 34 64)"/>
      <rect x="38" y="28" width="28" height="20" rx="2" transform="rotate(-18 52 38)"/>
      <rect x="76" y="16" width="28" height="20" rx="2"/>
      <rect x="114" y="28" width="28" height="20" rx="2" transform="rotate(18 128 38)"/>
      <rect x="132" y="54" width="28" height="20" rx="2" transform="rotate(38 146 64)"/>
    </g>
    <g fill="#9E2126">
      <circle cx="34" cy="64" r="3"/><circle cx="52" cy="38" r="3"/><circle cx="90" cy="26" r="3"/>
      <circle cx="128" cy="38" r="3"/><circle cx="146" cy="64" r="3"/>
    </g>
  `,
  'helpdesk-bell': `
    <g fill="#6F896E"><ellipse cx="42" cy="80" rx="18" ry="6" transform="rotate(-18 42 80)"/><ellipse cx="138" cy="80" rx="18" ry="6" transform="rotate(18 138 80)"/></g>
    <path d="M40 76c14-12 86-12 100 0l-6 18H46l-6-18z" fill="#9E2126" stroke="${INK}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M52 72a38 34 0 0 1 76 0z" fill="#D8AC52" stroke="${INK}" stroke-width="1.6"/>
    <rect x="46" y="72" width="88" height="7" rx="3" fill="#8C6625"/>
    <circle cx="90" cy="30" r="6" fill="#D8AC52" stroke="${INK}" stroke-width="1.4"/>
  `
};

export function getDoorArt(iconId) {
  const body = DOOR_ART[iconId] || DOOR_ART['kookaburra-sms'];
  return `<svg class="door-vignette" viewBox="0 0 160 124" aria-hidden="true">${body}</svg>`;
}

export function getGuideArt(plateId) {
  const body = GUIDE_ART[plateId] || GUIDE_ART['credit-freeze'];
  return `<svg class="guide-svg" viewBox="0 0 180 110" aria-hidden="true">${body}</svg>`;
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
