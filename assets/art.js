// Original illustrated Australian native botanical & storybook SVG artwork.
// Consistent antique gold, waratah crimson, eucalyptus pine, and cream palette across all 3 tabs.
// Licensed under CC BY 4.0 (see LICENSE-CONTENT).

export function renderTitleCrest() {
  return `<svg class="title-crest" viewBox="0 0 64 56" width="54" height="48" aria-hidden="true">
    <defs>
      <linearGradient id="crestGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F6DE9E"/>
        <stop offset="50%" stop-color="#D9A84E"/>
        <stop offset="100%" stop-color="#A6782B"/>
      </linearGradient>
    </defs>
    <!-- Wattle & Eucalyptus wreath sprays -->
    <g fill="none" stroke="url(#crestGold)" stroke-width="1.5" stroke-linecap="round">
      <path d="M18 44c-9-6-12-16-8-27"/>
      <path d="M46 44c9-6 12-16 8-27"/>
    </g>
    <g fill="#E6C073" opacity="0.9">
      <circle cx="9" cy="24" r="2.2"/><circle cx="7" cy="31" r="2.5"/><circle cx="11" cy="38" r="2"/>
      <circle cx="55" cy="24" r="2.2"/><circle cx="57" cy="31" r="2.5"/><circle cx="53" cy="38" r="2"/>
    </g>
    <g fill="#5C8B74">
      <ellipse cx="12" cy="18" rx="4" ry="2" transform="rotate(-48 12 18)"/>
      <ellipse cx="52" cy="18" rx="4" ry="2" transform="rotate(48 52 18)"/>
      <ellipse cx="15" cy="43" rx="4" ry="2" transform="rotate(24 15 43)"/>
      <ellipse cx="49" cy="43" rx="4" ry="2" transform="rotate(-24 49 43)"/>
    </g>
    <!-- Ornate central Australian shield -->
    <path d="M32 7l15 5.5v13.5c0 10.5-6.6 17.5-15 21.5-8.4-4-15-11-15-21.5V12.5L32 7z" fill="#133328" stroke="url(#crestGold)" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M32 10.5l12 4.4v11c0 8.5-5.3 14.3-12 17.7-6.7-3.4-12-9.2-12-17.7v-11l12-4.4z" fill="none" stroke="url(#crestGold)" stroke-width="0.9" opacity="0.6"/>
    <!-- 7-pointed Commonwealth Star -->
    <path d="M32 16l2.1 5.4 5.7-.9-3.6 4.5 2.7 5.1-5.4-1.8-4.5 3.6.3-5.8-5.1-2.7 5.5-1.6L32 16z" fill="url(#crestGold)" transform="translate(-0.6 -0.2) scale(0.92)" transform-origin="32 25"/>
    <circle cx="32" cy="36" r="2.2" fill="#A8242B"/>
    <circle cx="32" cy="36" r="0.8" fill="#F6DE9E"/>
  </svg>`;
}

export function renderBotanicalCorner(side = 'left') {
  const flip = side === 'right' ? ' transform="translate(360 0) scale(-1 1)"' : '';
  return `<svg class="botanical-corner botanical-${side}" viewBox="0 0 360 220" aria-hidden="true">
    <defs>
      <radialGradient id="fairyGlow-${side}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF2BD" stop-opacity="1"/>
        <stop offset="35%" stop-color="#F2C864" stop-opacity="0.7"/>
        <stop offset="100%" stop-color="#F2C864" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="waratahGrad-${side}" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#D43B40"/>
        <stop offset="65%" stop-color="#9E1F26"/>
        <stop offset="100%" stop-color="#6B1016"/>
      </linearGradient>
    </defs>
    <g${flip}>
      <!-- Delicate fairy-light cord -->
      <path d="M0 18 Q85 92 175 44 T345 12" fill="none" stroke="#C89E4C" stroke-width="1.2" opacity="0.7"/>
      <!-- Twinkling fairy bulbs -->
      <g class="fairy-bulb b1"><circle cx="42" cy="48" r="14" fill="url(#fairyGlow-${side})"/><circle cx="42" cy="48" r="3" fill="#FFF8DC"/></g>
      <g class="fairy-bulb b2"><circle cx="98" cy="64" r="13" fill="url(#fairyGlow-${side})"/><circle cx="98" cy="64" r="2.8" fill="#FFF8DC"/></g>
      <g class="fairy-bulb b3"><circle cx="152" cy="54" r="15" fill="url(#fairyGlow-${side})"/><circle cx="152" cy="54" r="3.2" fill="#FFF8DC"/></g>
      <g class="fairy-bulb b4"><circle cx="218" cy="28" r="13" fill="url(#fairyGlow-${side})"/><circle cx="218" cy="28" r="2.6" fill="#FFF8DC"/></g>
      <g class="fairy-bulb b5"><circle cx="288" cy="26" r="12" fill="url(#fairyGlow-${side})"/><circle cx="288" cy="26" r="2.5" fill="#FFF8DC"/></g>

      <!-- Eucalyptus branches -->
      <path d="M-8 10 C45 36, 98 66, 178 48 C220 38, 255 24, 300 10" fill="none" stroke="#5A4A36" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M12 42 C24 95, 22 142, 6 196" fill="none" stroke="#5A4A36" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M40 34 C95 78, 128 112, 162 126" fill="none" stroke="#5A4A36" stroke-width="1.8" stroke-linecap="round"/>

      <!-- Silver-green eucalyptus leaves (authentic Australian sickle & round juvenile shapes) -->
      <g fill="#4E7866" stroke="#2D4B3E" stroke-width="0.9">
        <path d="M72 44 C64 24, 84 10, 96 22 C88 32, 82 40, 72 44z"/>
        <path d="M108 58 C122 36, 146 34, 150 48 C134 52, 120 56, 108 58z"/>
        <path d="M138 48 C138 22, 158 10, 168 24 C156 34, 146 42, 138 48z"/>
        <path d="M182 44 C196 26, 220 26, 224 40 C208 42, 194 44, 182 44z"/>
        <path d="M236 28 C246 8, 270 6, 276 20 C262 24, 248 26, 236 28z"/>
        <path d="M16 96 C-4 106, -4 134, 14 138 C16 122, 16 108, 16 96z"/>
        <path d="M22 114 C44 108, 58 126, 46 142 C36 132, 28 122, 22 114z"/>
        <path d="M16 148 C34 152, 42 174, 26 186 C20 172, 18 160, 16 148z"/>
        <path d="M88 86 C78 106, 92 126, 108 118 C100 106, 94 96, 88 86z"/>
      </g>
      <g fill="#739B88" opacity="0.65">
        <path d="M46 28 C40 6, 62 2, 68 18 C58 22, 52 24, 46 28z"/>
        <path d="M166 28 C176 12, 196 14, 198 26 C186 28, 176 28, 166 28z"/>
        <path d="M126 100 C138 92, 156 102, 150 116 C140 110, 132 104, 126 100z"/>
      </g>

      <!-- Woody Gum Nuts (iconic Australiana) -->
      <g>
        <path d="M62 60 l-4 10 q6 5 12 0 l-4 -10z" fill="#8E724F" stroke="#4F3D29" stroke-width="0.9"/>
        <ellipse cx="64" cy="60" rx="5" ry="2.2" fill="#B5966C" stroke="#4F3D29" stroke-width="0.8"/>
        <path d="M108 82 l-3.5 9 q5.5 4.5 11 0 l-3.5 -9z" fill="#8E724F" stroke="#4F3D29" stroke-width="0.9"/>
        <ellipse cx="110" cy="82" rx="4.5" ry="2" fill="#B5966C" stroke="#4F3D29" stroke-width="0.8"/>
      </g>

      <!-- Crimson Bottlebrush (Callistemon) spike -->
      <g transform="translate(116 104) rotate(22)">
        <ellipse cx="26" cy="0" rx="24" ry="8" fill="#A8242B" opacity="0.9"/>
        <g stroke="#E3535A" stroke-width="1.2" stroke-linecap="round">
          <path d="M8 -8v16M14 -10v20M20 -11v22M26 -11v22M32 -11v22M38 -10v20M44 -7v14"/>
        </g>
        <g fill="#F6DE9E">
          <circle cx="8" cy="-8" r="1"/><circle cx="14" cy="-10" r="1"/><circle cx="20" cy="-11" r="1"/>
          <circle cx="26" cy="-11" r="1"/><circle cx="32" cy="-11" r="1"/><circle cx="38" cy="-10" r="1"/>
          <circle cx="14" cy="10" r="1"/><circle cx="26" cy="11" r="1"/><circle cx="38" cy="10" r="1"/>
        </g>
      </g>

      <!-- Golden Wattle (Acacia pycnantha) fluffy blossom sprays -->
      <g fill="#EFC34C" stroke="#A6782B" stroke-width="0.5">
        <circle cx="198" cy="58" r="4.2"/><circle cx="207" cy="52" r="4.6"/><circle cx="215" cy="59" r="3.9"/>
        <circle cx="204" cy="65" r="3.6"/><circle cx="222" cy="53" r="3.5"/><circle cx="192" cy="66" r="3.2"/>
        <circle cx="52" cy="122" r="4.2"/><circle cx="60" cy="130" r="4.6"/><circle cx="50" cy="136" r="3.8"/>
        <circle cx="68" cy="124" r="3.5"/><circle cx="64" cy="140" r="3.4"/><circle cx="42" cy="130" r="3.2"/>
        <circle cx="264" cy="40" r="3.6"/><circle cx="272" cy="34" r="3.8"/><circle cx="279" cy="42" r="3.2"/>
      </g>

      <!-- Hero Red Waratah (Telopea speciosissima) bloom -->
      <g transform="translate(52 54)">
        <g fill="url(#waratahGrad-${side})" stroke="#540D12" stroke-width="0.7">
          <path d="M0 -34 C8 -18, 12 -6, 0 0 C-12 -6, -8 -18, 0 -34z"/>
          <path d="M0 -34 C8 -18, 12 -6, 0 0 C-12 -6, -8 -18, 0 -34z" transform="rotate(36)"/>
          <path d="M0 -34 C8 -18, 12 -6, 0 0 C-12 -6, -8 -18, 0 -34z" transform="rotate(72)"/>
          <path d="M0 -34 C8 -18, 12 -6, 0 0 C-12 -6, -8 -18, 0 -34z" transform="rotate(108)"/>
          <path d="M0 -34 C8 -18, 12 -6, 0 0 C-12 -6, -8 -18, 0 -34z" transform="rotate(144)"/>
          <path d="M0 -34 C8 -18, 12 -6, 0 0 C-12 -6, -8 -18, 0 -34z" transform="rotate(180)"/>
          <path d="M0 -34 C8 -18, 12 -6, 0 0 C-12 -6, -8 -18, 0 -34z" transform="rotate(216)"/>
          <path d="M0 -34 C8 -18, 12 -6, 0 0 C-12 -6, -8 -18, 0 -34z" transform="rotate(252)"/>
          <path d="M0 -34 C8 -18, 12 -6, 0 0 C-12 -6, -8 -18, 0 -34z" transform="rotate(288)"/>
          <path d="M0 -34 C8 -18, 12 -6, 0 0 C-12 -6, -8 -18, 0 -34z" transform="rotate(324)"/>
        </g>
        <circle cx="0" cy="0" r="14" fill="#9B1C22" stroke="#E6C073" stroke-width="0.9"/>
        <g fill="#F6DE9E">
          <circle cx="-5" cy="-5" r="1.4"/><circle cx="2" cy="-7" r="1.4"/><circle cx="7" cy="-2" r="1.4"/>
          <circle cx="5" cy="5" r="1.4"/><circle cx="-2" cy="7" r="1.4"/><circle cx="-7" cy="2" r="1.4"/>
          <circle cx="0" cy="0" r="1.6"/>
        </g>
      </g>

      <!-- Crimson satin bow ribbon -->
      <path d="M18 36 C32 22, 46 38, 22 48 C10 52, 4 38, 18 36z" fill="#A8242B" stroke="#E6C073" stroke-width="0.8"/>
      <path d="M22 44 C18 66, 26 84, 38 96" fill="none" stroke="#A8242B" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M22 44 C10 66, 10 86, 16 102" fill="none" stroke="#851A20" stroke-width="4" stroke-linecap="round"/>
    </g>
  </svg>`;
}

const DOOR_ART = {
  'padlock-gum': `
    <g fill="#5C8B74" stroke="#1E382E" stroke-width="1.2">
      <path d="M36 66 C18 54, 18 32, 34 38 C38 48, 40 58, 36 66z"/>
      <path d="M84 66 C102 54, 102 32, 86 38 C82 48, 80 58, 84 66z"/>
      <path d="M32 76 C16 80, 18 98, 36 92 C38 84, 36 80, 32 76z"/>
      <path d="M88 76 C104 80, 102 98, 84 92 C82 84, 84 80, 88 76z"/>
    </g>
    <g fill="#EFC34C"><circle cx="28" cy="30" r="3.5"/><circle cx="34" cy="24" r="3"/><circle cx="90" cy="30" r="3.5"/><circle cx="84" cy="24" r="3"/></g>
    <path d="M44 50v-11a16 16 0 0 1 32 0v11" fill="none" stroke="#E6C073" stroke-width="6.5" stroke-linecap="round"/>
    <path d="M44 50v-11a16 16 0 0 1 32 0v11" fill="none" stroke="#8F6722" stroke-width="1.5" stroke-linecap="round"/>
    <rect x="36" y="48" width="48" height="44" rx="8" fill="url(#artGold)" stroke="#6B4A14" stroke-width="2"/>
    <rect x="41" y="53" width="38" height="34" rx="5" fill="none" stroke="#FFF1C2" stroke-width="1" opacity="0.55"/>
    <circle cx="60" cy="66" r="5.5" fill="#132C24"/>
    <path d="M57 69l-2 11h10l-2-11z" fill="#132C24"/>
    <circle cx="60" cy="96" r="3" fill="#A8242B"/>
  `,
  'drinks-holly': `
    <path d="M40 30h40l-4 28a16 16 0 0 1-32 0l-4-28z" fill="#FAF5EB" stroke="#E6C073" stroke-width="2.5" stroke-linejoin="round"/>
    <path d="M44 46h32l-3 12a13 13 0 0 1-26 0l-3-12z" fill="#A8242B"/>
    <path d="M60 74v22m-15 0h30" stroke="#E6C073" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M48 48c4 2 8 2 12 0" fill="none" stroke="#F6DE9E" stroke-width="1.6" stroke-linecap="round"/>
    <g transform="translate(80 28) rotate(18)">
      <path d="M0 0c8-8 18-6 18 4s-10 8-18-4z" fill="#4E7866" stroke="#183328" stroke-width="1.2"/>
      <path d="M0 0c-8-8-18-6-18 4s10 8 18-4z" fill="#4E7866" stroke="#183328" stroke-width="1.2"/>
      <circle cx="-2" cy="4" r="3.4" fill="#D43B40"/><circle cx="3" cy="5" r="3.4" fill="#B22A2F"/><circle cx="0" cy="0" r="3" fill="#E3535A"/>
    </g>
    <circle cx="30" cy="36" r="2.2" fill="#F6DE9E"/><circle cx="92" cy="64" r="2.4" fill="#F6DE9E"/>
  `,
  'wax-envelope': `
    <g transform="rotate(-7 60 60)">
      <rect x="20" y="34" width="80" height="54" rx="5" fill="#FAF2E1" stroke="#B89048" stroke-width="2.2"/>
      <path d="M20 38l40 28 40-28" fill="#EFE2C7" stroke="#B89048" stroke-width="2" stroke-linejoin="round"/>
      <path d="M22 86l28-23m48 23L70 63" stroke="#D5BC8B" stroke-width="1.5"/>
      <circle cx="60" cy="66" r="13" fill="#A8242B" stroke="#6B1016" stroke-width="1.8"/>
      <circle cx="60" cy="66" r="9.5" fill="none" stroke="#E6C073" stroke-width="1" stroke-dasharray="2 2"/>
      <path d="M60 60l4.5 2v4c0 3-2 4.8-4.5 6-2.5-1.2-4.5-3-4.5-6v-4l4.5-2z" fill="#E6C073"/>
    </g>
    <g fill="#5C8B74"><ellipse cx="22" cy="86" rx="10" ry="4.5" transform="rotate(-35 22 86)"/><ellipse cx="98" cy="34" rx="9" ry="4" transform="rotate(-25 98 34)"/></g>
  `,
  'trolley-postbox': `
    <!-- Glowing red AusPost pillar box with fairy lights -->
    <rect x="68" y="26" width="32" height="68" rx="10" fill="#B6262C" stroke="#5E1014" stroke-width="2"/>
    <rect x="66" y="42" width="36" height="5" rx="2" fill="#8C1A20"/>
    <rect x="74" y="51" width="20" height="5.5" rx="1.5" fill="#1B1D22"/>
    <path d="M66 64q18 12 36-4m-36 16q18 10 36-2" fill="none" stroke="#E6C073" stroke-width="1.5"/>
    <circle cx="72" cy="66" r="3" fill="#FFF3B8"/><circle cx="84" cy="70" r="3" fill="#FFF3B8"/><circle cx="96" cy="62" r="3" fill="#FFF3B8"/>
    <circle cx="76" cy="79" r="2.8" fill="#FFF3B8"/><circle cx="90" cy="78" r="2.8" fill="#FFF3B8"/>
    <!-- Festive supermarket trolley -->
    <path d="M16 44h10l7 32h32l6-22H28" fill="none" stroke="#E6C073" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M31 62h35m-32 7h32" stroke="#E6C073" stroke-width="1.5"/>
    <circle cx="38" cy="85" r="5" fill="#132C24" stroke="#E6C073" stroke-width="2.5"/>
    <circle cx="58" cy="85" r="5" fill="#132C24" stroke="#E6C073" stroke-width="2.5"/>
    <!-- Festive bow on trolley -->
    <path d="M30 48c-6-6-10 2-3 4 7 2 3-10 9-4z" fill="#A8242B" stroke="#F6DE9E" stroke-width="0.9"/>
    <rect x="42" y="42" width="14" height="12" rx="1.5" fill="#FAF5EB" stroke="#A8242B" stroke-width="1.5"/>
    <path d="M49 42v12m-7-6h14" stroke="#A8242B" stroke-width="1.8"/>
  `,
  'magpie-usb': `
    <!-- Cheeky Australian magpie stealing a golden USB flash drive -->
    <path d="M22 92h74" stroke="#6E5438" stroke-width="4" stroke-linecap="round"/>
    <ellipse cx="52" cy="64" rx="22" ry="16" fill="#1A2226" stroke="#0C1012" stroke-width="1.5" transform="rotate(-18 52 64)"/>
    <path d="M38 68c12-10 24-12 30-4-4 10-16 16-30 14z" fill="#FAF5EB"/>
    <path d="M24 80l18-12 4 6-18 12z" fill="#1A2226"/>
    <circle cx="66" cy="44" r="11" fill="#1A2226"/>
    <path d="M58 46c4 4 10 4 13 0" fill="none" stroke="#FAF5EB" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="69" cy="42" r="2.2" fill="#E3535A"/>
    <path d="M76 42l14 4-14 4z" fill="#C9CDD0" stroke="#4D5459" stroke-width="1"/>
    <!-- USB drive in beak -->
    <g transform="translate(86 46) rotate(22)">
      <rect x="0" y="-6" width="18" height="12" rx="2" fill="url(#artGold)" stroke="#6B4A14" stroke-width="1.4"/>
      <rect x="18" y="-4" width="8" height="8" rx="1" fill="#DCE1E5" stroke="#4D5459" stroke-width="1.1"/>
      <circle cx="9" cy="0" r="1.8" fill="#A8242B"/>
    </g>
    <path d="M50 78l-2 14m10-14l2 14" stroke="#4A4E52" stroke-width="2.4" stroke-linecap="round"/>
  `,
  'server-lights': `
    <rect x="34" y="20" width="52" height="78" rx="5" fill="#1C313A" stroke="#E6C073" stroke-width="2.2"/>
    <g fill="#0E1B21" stroke="#3B5561" stroke-width="1.2">
      <rect x="41" y="28" width="38" height="14" rx="2"/>
      <rect x="41" y="48" width="38" height="14" rx="2"/>
      <rect x="41" y="68" width="38" height="14" rx="2"/>
    </g>
    <g fill="#3DDC97"><circle cx="48" cy="35" r="2.2"/><circle cx="48" cy="55" r="2.2"/><circle cx="48" cy="75" r="2.2"/></g>
    <g fill="#E6C073"><circle cx="56" cy="35" r="2"/><circle cx="56" cy="55" r="2"/></g>
    <circle cx="56" cy="75" r="2.2" fill="#E3535A"/>
    <!-- Draped fairy lights -->
    <path d="M26 32q34 22 68-4M26 58q34 20 68-2M28 84q32 14 64-4" fill="none" stroke="#E6C073" stroke-width="1.6"/>
    <circle cx="38" cy="40" r="3.6" fill="#FFF3B8"/><circle cx="62" cy="42" r="3.6" fill="#E3535A"/><circle cx="84" cy="35" r="3.6" fill="#FFF3B8"/>
    <circle cx="42" cy="65" r="3.6" fill="#E3535A"/><circle cx="66" cy="67" r="3.6" fill="#FFF3B8"/><circle cx="86" cy="60" r="3.6" fill="#3DDC97"/>
    <circle cx="46" cy="90" r="3.2" fill="#FFF3B8"/><circle cx="72" cy="89" r="3.2" fill="#E3535A"/>
  `,
  'shield-kangaroo': `
    <!-- Charming kangaroo standing beside a gilded shield -->
    <path d="M24 88c10-2 16-8 18-16" fill="none" stroke="#B77B46" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="44" cy="68" rx="13" ry="18" fill="#C98B52" stroke="#6E4420" stroke-width="1.5" transform="rotate(-10 44 68)"/>
    <ellipse cx="49" cy="71" rx="7" ry="12" fill="#EED4B0"/>
    <circle cx="42" cy="42" r="8.5" fill="#C98B52" stroke="#6E4420" stroke-width="1.5"/>
    <ellipse cx="38" cy="30" rx="3" ry="8" fill="#C98B52" stroke="#6E4420" stroke-width="1.2" transform="rotate(-14 38 30)"/>
    <ellipse cx="46" cy="30" rx="3" ry="8" fill="#C98B52" stroke="#6E4420" stroke-width="1.2" transform="rotate(14 46 30)"/>
    <circle cx="45" cy="41" r="1.4" fill="#1B1D22"/>
    <path d="M36 46c-4 1-6 4-4 5 2 1 6 0 8-2" fill="#C98B52" stroke="#6E4420" stroke-width="1.2"/>
    <path d="M38 88h18" stroke="#6E4420" stroke-width="3.5" stroke-linecap="round"/>
    <!-- Gilded Australian shield -->
    <path d="M76 34l20 7v16c0 14-8.5 23-20 29-11.5-6-20-15-20-29V41l20-7z" fill="url(#artGold)" stroke="#6B4A14" stroke-width="2" stroke-linejoin="round"/>
    <path d="M76 41l13 4.8v11.5c0 9.5-5.6 15.8-13 20.2-7.4-4.4-13-10.7-13-20.2V45.8L76 41z" fill="#133328" opacity="0.9"/>
    <path d="M76 50v18m-9-9h18" stroke="#E6C073" stroke-width="3.8" stroke-linecap="round"/>
  `,
  'rotary-holly': `
    <path d="M26 42c18-16 50-16 68 0" fill="none" stroke="#8C6625" stroke-width="10" stroke-linecap="round"/>
    <path d="M26 42c18-16 50-16 68 0" fill="none" stroke="#E6C073" stroke-width="6.5" stroke-linecap="round"/>
    <rect x="20" y="39" width="16" height="12" rx="4" fill="#6B4A14"/>
    <rect x="84" y="39" width="16" height="12" rx="4" fill="#6B4A14"/>
    <path d="M32 62l12-16h32l12 16v24a6 6 0 0 1-6 6H38a6 6 0 0 1-6-6V62z" fill="#8E2228" stroke="#4D0E12" stroke-width="2"/>
    <circle cx="60" cy="69" r="16" fill="#FAF5EB" stroke="#E6C073" stroke-width="2.5"/>
    <text x="60" y="74" text-anchor="middle" font-family="Fraunces, serif" font-weight="700" font-size="13" fill="#8E2228">000</text>
    <g transform="translate(82 32) rotate(12)">
      <path d="M0 0c8-8 16-6 14 4s-12 6-14-4z" fill="#4E7866"/>
      <circle cx="0" cy="0" r="3" fill="#E3535A"/><circle cx="4" cy="3" r="3" fill="#B22A2F"/>
    </g>
    <path d="M26 88L94 34" stroke="#E6C073" stroke-width="3" stroke-linecap="round" opacity="0.85"/>
  `,
  'wrench-waratah': `
    <path d="M30 88l46-46" stroke="#D5DCE0" stroke-width="11" stroke-linecap="round"/>
    <path d="M30 88l46-46" stroke="#4D5C66" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="78" cy="40" r="13" fill="#E6C073" stroke="#6B4A14" stroke-width="2"/>
    <path d="M84 30l-8 8 6 6 8-8" fill="#133328"/>
    <!-- Red Waratah accent -->
    <g transform="translate(42 42) scale(0.55)">
      <circle cx="0" cy="0" r="24" fill="#A8242B" stroke="#F6DE9E" stroke-width="2"/>
      <circle cx="0" cy="0" r="10" fill="#F6DE9E"/>
    </g>
    <rect x="64" y="64" width="34" height="26" rx="4" fill="#1B3C30" stroke="#E6C073" stroke-width="2"/>
    <path d="M72 73h18m-18 7h12" stroke="#FAF5EB" stroke-width="2.4" stroke-linecap="round"/>
  `,
  'licence-frost': `
    <rect x="18" y="34" width="60" height="38" rx="5" fill="#E6C073" stroke="#6B4A14" stroke-width="2"/>
    <rect x="30" y="46" width="64" height="40" rx="5" fill="#FAF5EB" stroke="#133328" stroke-width="2"/>
    <rect x="38" y="54" width="16" height="22" rx="2" fill="#4E7866"/>
    <circle cx="46" cy="61" r="4" fill="#FAF5EB"/>
    <path d="M60 58h24m-24 7h18m-18 7h14" stroke="#A8242B" stroke-width="2.4" stroke-linecap="round"/>
    <g fill="none" stroke="#9EE2F5" stroke-width="2" stroke-linecap="round">
      <path d="M86 30v14m-7-7h14m-11-4l8 8m0-8l-8 8"/>
    </g>
  `,
  'container-gavel': `
    <rect x="18" y="52" width="68" height="36" rx="3" fill="#2A5B4C" stroke="#E6C073" stroke-width="2"/>
    <path d="M30 52v36m12-36v36m12-36v36m12-36v36m12-36v36" stroke="#163329" stroke-width="2.2"/>
    <g transform="translate(76 34) rotate(-25)">
      <rect x="-14" y="-8" width="28" height="16" rx="3" fill="url(#artGold)" stroke="#6B4A14" stroke-width="1.8"/>
      <path d="M0 8v28" stroke="#8C6625" stroke-width="5" stroke-linecap="round"/>
    </g>
    <path d="M22 92h74" stroke="#E6C073" stroke-width="2.5" stroke-linecap="round"/>
  `,
  'parmy-rx': `
    <rect x="24" y="34" width="42" height="54" rx="6" fill="#FAF5EB" stroke="#133328" stroke-width="2.2"/>
    <rect x="29" y="22" width="32" height="12" rx="3" fill="url(#artGold)" stroke="#6B4A14" stroke-width="1.8"/>
    <path d="M45 50v20m-10-10h20" stroke="#A8242B" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="80" cy="68" r="22" fill="#E6C073" stroke="#6B4A14" stroke-width="2"/>
    <circle cx="80" cy="68" r="15" fill="#B86B2B" stroke="#7A4212" stroke-width="1.5"/>
    <ellipse cx="80" cy="67" rx="10" ry="7" fill="#A8242B"/>
    <path d="M74 66c3-2 9-2 12 0" fill="none" stroke="#FAF5EB" stroke-width="2" stroke-linecap="round"/>
  `,
  'health-cross': `
    <path d="M60 18l32 12v24c0 20-13 33-32 42-19-9-32-22-32-42V30l32-12z" fill="#FAF5EB" stroke="#E6C073" stroke-width="3" stroke-linejoin="round"/>
    <path d="M60 27l24 9v17c0 14.5-9.5 24-24 31-14.5-7-24-16.5-24-31V36l24-9z" fill="#133328"/>
    <path d="M60 40v28m-14-14h28" stroke="#A8242B" stroke-width="7" stroke-linecap="round"/>
    <path d="M60 40v28m-14-14h28" stroke="#E3535A" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="60" cy="54" r="24" fill="none" stroke="#E6C073" stroke-width="1" stroke-dasharray="3 4"/>
  `,
  'ticket-pizza': `
    <g transform="rotate(-12 46 58)">
      <path d="M22 42h48v32H22V42z" fill="url(#artGold)" stroke="#6B4A14" stroke-width="2"/>
      <text x="46" y="62" text-anchor="middle" font-family="Fraunces, serif" font-weight="700" font-size="11" fill="#132C24">ADMIT</text>
    </g>
    <path d="M58 40l40 20-34 38L58 40z" fill="#EFC34C" stroke="#6B4A14" stroke-width="2" stroke-linejoin="round"/>
    <path d="M58 40l40 20-6 6-34-18z" fill="#B87A35"/>
    <circle cx="71" cy="64" r="4.2" fill="#A8242B"/><circle cx="78" cy="76" r="3.8" fill="#A8242B"/><circle cx="66" cy="78" r="3.2" fill="#A8242B"/>
  `,
  'kookaburra-key': `
    <!-- Charming kookaburra clutching a gleaming golden passkey -->
    <path d="M18 82l84-10" stroke="#6E5438" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="48" cy="62" rx="18" ry="22" fill="#FAF5EB" stroke="#4D3D2C" stroke-width="1.5" transform="rotate(-16 48 62)"/>
    <path d="M32 54c10-4 20 8 18 22-14-4-22-12-18-22z" fill="#6E5238"/>
    <path d="M36 58c4 4 8 4 10 0" stroke="#7BA4B8" stroke-width="3" fill="none" stroke-linecap="round"/>
    <circle cx="52" cy="36" r="12" fill="#FAF5EB" stroke="#4D3D2C" stroke-width="1.4"/>
    <path d="M44 30c6-4 14-4 16 2" fill="#6E5238"/>
    <circle cx="56" cy="35" r="2.2" fill="#1A2226"/>
    <path d="M62 34l18 4-18 6z" fill="#4E4237"/>
    <!-- Glowing golden passkey -->
    <g transform="translate(76 38) rotate(32)">
      <circle cx="0" cy="0" r="10" fill="none" stroke="#F6DE9E" stroke-width="4"/>
      <path d="M10 0h26m-6 0v8m-6-8v6" stroke="#E6C073" stroke-width="4" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="3.5" fill="#A8242B"/>
    </g>
  `,
  'headset-plane': `
    <path d="M28 60a32 32 0 0 1 64 0" fill="none" stroke="#E6C073" stroke-width="5.5" stroke-linecap="round"/>
    <rect x="20" y="54" width="16" height="26" rx="5" fill="#A8242B" stroke="#E6C073" stroke-width="2"/>
    <rect x="84" y="54" width="16" height="26" rx="5" fill="#A8242B" stroke="#E6C073" stroke-width="2"/>
    <path d="M90 80c0 12-10 16-26 16" fill="none" stroke="#E6C073" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M42 56l36-14-14 34-8-12-14-8z" fill="#FAF5EB" stroke="#133328" stroke-width="1.8" stroke-linejoin="round"/>
  `,
  'hearth-shield': `
    <rect x="22" y="34" width="76" height="58" rx="4" fill="#FAF5EB" stroke="#8C6625" stroke-width="2.2"/>
    <rect x="18" y="28" width="84" height="10" rx="2" fill="#8C6625"/>
    <path d="M36 92V60a24 24 0 0 1 48 0v32z" fill="#1B2A26"/>
    <path d="M60 48c10 12 16 20 12 30-4 8-20 8-24 0-4-10 2-18 12-30z" fill="#E06D2B"/>
    <path d="M60 58c6 8 8 14 6 20-2 5-10 5-12 0-2-6 0-12 6-20z" fill="#F6DE9E"/>
    <path d="M84 54l16 6v12c0 9-6 15-16 19-10-4-16-10-16-19V60l16-6z" fill="url(#artGold)" stroke="#6B4A14" stroke-width="1.8"/>
    <path d="M84 64v12m-6-6h12" stroke="#A8242B" stroke-width="3" stroke-linecap="round"/>
  `,
  'penalty-seal': `
    <g transform="rotate(-8 60 60)">
      <rect x="20" y="34" width="80" height="52" rx="6" fill="#FAF5EB" stroke="#A8242B" stroke-width="3.5"/>
      <rect x="26" y="40" width="68" height="40" rx="3" fill="none" stroke="#E6C073" stroke-width="1.4" stroke-dasharray="3 3"/>
      <text x="60" y="65" text-anchor="middle" font-family="Fraunces, serif" font-weight="700" font-size="22" fill="#A8242B">$5.8M</text>
      <text x="60" y="76" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="6.5" letter-spacing="1.4" fill="#133328">PRIVACY ACT PENALTY</text>
    </g>
  `,
  'cctv-scales': `
    <path d="M22 34l40-10 8 18-40 10-8-18z" fill="#FAF5EB" stroke="#133328" stroke-width="2.2" stroke-linejoin="round"/>
    <circle cx="66" cy="34" r="6.5" fill="#A8242B" stroke="#E6C073" stroke-width="2"/>
    <path d="M60 56v36m-22 0h44M32 62h56" stroke="#E6C073" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M32 62l-9 18h18l-9-18zm56 0l-9 18h18l-9-18z" fill="#5C8B74" stroke="#E6C073" stroke-width="1.8" stroke-linejoin="round"/>
  `,
  'golden-wreath': `
    <circle cx="60" cy="60" r="32" fill="none" stroke="#4E7866" stroke-width="12" stroke-dasharray="14 6"/>
    <circle cx="60" cy="60" r="32" fill="none" stroke="#E6C073" stroke-width="3" stroke-dasharray="6 10"/>
    <g fill="#F6DE9E">
      <circle cx="60" cy="27" r="4"/><circle cx="88" cy="43" r="4"/><circle cx="88" cy="77" r="4"/>
      <circle cx="60" cy="93" r="4"/><circle cx="32" cy="77" r="4"/><circle cx="32" cy="43" r="4"/>
    </g>
    <g fill="#A8242B">
      <circle cx="76" cy="31" r="3.5"/><circle cx="92" cy="60" r="3.5"/><circle cx="76" cy="89" r="3.5"/>
      <circle cx="44" cy="89" r="3.5"/><circle cx="28" cy="60" r="3.5"/><circle cx="44" cy="31" r="3.5"/>
    </g>
    <text x="60" y="57" text-anchor="middle" font-family="Fraunces, serif" font-weight="700" font-size="11" fill="#F6DE9E">TODAY</text>
    <text x="60" y="72" text-anchor="middle" font-family="Fraunces, serif" font-style="italic" font-size="13" fill="#FAF5EB">20 Dec</text>
  `
};

const ALMANAC_ART = {
  'credit-freeze': `
    <rect x="78" y="34" width="66" height="42" rx="5" fill="#133328" stroke="#E6C073" stroke-width="1.8"/>
    <text x="111" y="52" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.5" font-weight="700" letter-spacing="1" fill="#E6C073">EQUIFAX</text>
    <rect x="88" y="48" width="68" height="42" rx="5" fill="#2A4D75" stroke="#E6C073" stroke-width="1.8"/>
    <text x="122" y="68" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="7.5" font-weight="700" letter-spacing="1" fill="#FAF5EB">EXPERIAN</text>
    <text x="122" y="79" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="6" fill="#D4E4F2">+ ILLION</text>
    <path d="M44 48v-11a14 14 0 0 1 28 0v11" fill="none" stroke="#B89048" stroke-width="5.5" stroke-linecap="round"/>
    <rect x="36" y="46" width="44" height="40" rx="6" fill="url(#almanacGold)" stroke="#6B4A14" stroke-width="2"/>
    <circle cx="58" cy="63" r="4.5" fill="#132C24"/><path d="M55 66l-1.5 9h9l-1.5-9z" fill="#132C24"/>
    <g stroke="#8DD4E8" stroke-width="2" stroke-linecap="round"><path d="M24 62v14m-7-7h14m-11-4l8 8m0-8l-8 8"/></g>
  `,
  'golden-passkey': `
    <path d="M22 92l128-14" stroke="#6E5438" stroke-width="4.5" stroke-linecap="round"/>
    <ellipse cx="64" cy="64" rx="18" ry="22" fill="#E8DCC5" stroke="#4D3D2C" stroke-width="1.5" transform="rotate(-14 64 64)"/>
    <path d="M48 54c10-4 20 8 18 22-14-4-22-12-18-22z" fill="#6E5238"/>
    <circle cx="68" cy="38" r="12" fill="#FAF5EB" stroke="#4D3D2C" stroke-width="1.4"/>
    <circle cx="72" cy="37" r="2.2" fill="#1A2226"/>
    <path d="M78 36l16 4-16 5z" fill="#4E4237"/>
    <g transform="translate(94 40) rotate(26)">
      <circle cx="0" cy="0" r="11" fill="none" stroke="#D9A84E" stroke-width="4.5"/>
      <path d="M11 0h28m-6 0v8m-7-8v6" stroke="#D9A84E" stroke-width="4" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="3.5" fill="#A8242B"/>
    </g>
    <path d="M138 56l14 5v10c0 8-5 13-14 17-9-4-14-9-14-17V61l14-5z" fill="#133328" stroke="#E6C073" stroke-width="2"/>
    <path d="M132 71l4 4 8-8" fill="none" stroke="#3DDC97" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  `,
  'mygov-hearth': `
    <rect x="34" y="24" width="90" height="62" rx="4" fill="#D5C8B0" stroke="#6B5A44" stroke-width="2"/>
    <rect x="26" y="16" width="106" height="10" rx="2" fill="#8C6625"/>
    <path d="M52 86V54a27 27 0 0 1 54 0v32z" fill="#1B2A26"/>
    <path d="M79 44c10 12 16 20 12 30-4 8-20 8-24 0-4-10 2-18 12-30z" fill="#D96B27"/>
    <path d="M79 54c6 8 8 14 6 20-2 5-10 5-12 0-2-6 0-12 6-20z" fill="#F6DE9E"/>
    <path d="M126 42l20 7v15c0 12-8 19-20 25-12-6-20-13-20-25V49l20-7z" fill="url(#almanacGold)" stroke="#6B4A14" stroke-width="2"/>
    <path d="M126 54v18m-9-9h18" stroke="#133328" stroke-width="3.5" stroke-linecap="round"/>
    <g font-family="Plus Jakarta Sans, sans-serif" font-size="7" font-weight="700" fill="#133328">
      <rect x="28" y="88" width="38" height="16" rx="3" fill="#FAF5EB" stroke="#B89048"/><text x="47" y="99" text-anchor="middle">myGov</text>
      <rect x="71" y="88" width="32" height="16" rx="3" fill="#FAF5EB" stroke="#B89048"/><text x="87" y="99" text-anchor="middle">ATO</text>
      <rect x="108" y="88" width="44" height="16" rx="3" fill="#FAF5EB" stroke="#B89048"/><text x="130" y="99" text-anchor="middle">Medicare</text>
    </g>
  `,
  'unverified-texts': `
    <g transform="rotate(-8 82 54)">
      <rect x="34" y="24" width="94" height="60" rx="5" fill="#F0E4CC" stroke="#8C6625" stroke-width="2"/>
      <path d="M34 28l47 30 47-30" fill="none" stroke="#8C6625" stroke-width="1.8"/>
      <path d="M81 24v60M34 54h94" stroke="#A8242B" stroke-width="5"/>
      <rect x="48" y="42" width="66" height="18" rx="2" fill="#FAF5EB" stroke="#A8242B" stroke-width="1.8"/>
      <text x="81" y="54" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8.2" font-weight="700" letter-spacing="0.8" fill="#A8242B">UNVERIFIED</text>
    </g>
    <circle cx="122" cy="64" r="18" fill="rgba(255,250,235,0.45)" stroke="#B89048" stroke-width="3.5"/>
    <path d="M134 78l16 16" stroke="#6B4A14" stroke-width="5" stroke-linecap="round"/>
  `,
  'burner-alias': `
    <path d="M68 48h8l6 26h26l5-18H76" fill="none" stroke="#8C6625" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="84" cy="82" r="4" fill="#133328"/><circle cx="104" cy="82" r="4" fill="#133328"/>
    <g fill="#F0E4CC" stroke="#8C6625" stroke-width="1.3">
      <rect x="20" y="54" width="28" height="20" rx="2" transform="rotate(-38 34 64)"/>
      <rect x="38" y="28" width="28" height="20" rx="2" transform="rotate(-18 52 38)"/>
      <rect x="76" y="16" width="28" height="20" rx="2"/>
      <rect x="114" y="28" width="28" height="20" rx="2" transform="rotate(18 128 38)"/>
      <rect x="132" y="54" width="28" height="20" rx="2" transform="rotate(38 146 64)"/>
    </g>
    <g fill="#A8242B">
      <circle cx="34" cy="64" r="3.2"/><circle cx="52" cy="38" r="3.2"/><circle cx="90" cy="26" r="3.2"/>
      <circle cx="128" cy="38" r="3.2"/><circle cx="146" cy="64" r="3.2"/>
    </g>
  `,
  'helpdesk-bell': `
    <g fill="#4E7866">
      <ellipse cx="42" cy="80" rx="18" ry="6" transform="rotate(-18 42 80)"/>
      <ellipse cx="138" cy="80" rx="18" ry="6" transform="rotate(18 138 80)"/>
    </g>
    <path d="M40 76c14-12 86-12 100 0l-6 18H46l-6-18z" fill="#A8242B" stroke="#6B1016" stroke-width="2" stroke-linejoin="round"/>
    <path d="M52 72a38 34 0 0 1 76 0z" fill="url(#almanacGold)" stroke="#6B4A14" stroke-width="2"/>
    <rect x="46" y="72" width="88" height="7" rx="3" fill="#8C6625"/>
    <circle cx="90" cy="30" r="6" fill="url(#almanacGold)" stroke="#6B4A14" stroke-width="1.8"/>
    <path d="M74 18l4 4m28-4l-4 4m-12-8v6" stroke="#E6C073" stroke-width="2.2" stroke-linecap="round"/>
  `
};

export function getDoorArt(iconId) {
  const body = DOOR_ART[iconId] || DOOR_ART['padlock-gum'];
  return `<svg class="door-art-svg" viewBox="0 0 120 110" aria-hidden="true">
    <defs>
      <linearGradient id="artGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F6DE9E"/>
        <stop offset="55%" stop-color="#D9A84E"/>
        <stop offset="100%" stop-color="#9A6D22"/>
      </linearGradient>
    </defs>
    ${body}
  </svg>`;
}

export function getAlmanacArt(plateId) {
  const body = ALMANAC_ART[plateId] || ALMANAC_ART['credit-freeze'];
  return `<svg class="almanac-art-svg" viewBox="0 0 180 110" aria-hidden="true">
    <defs>
      <linearGradient id="almanacGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#F6DE9E"/>
        <stop offset="55%" stop-color="#D9A84E"/>
        <stop offset="100%" stop-color="#9A6D22"/>
      </linearGradient>
    </defs>
    ${body}
  </svg>`;
}
