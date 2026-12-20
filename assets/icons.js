// Original two-tone risograph editorial SVG pictograms (zero corporate logos).
// Licensed under CC BY 4.0 (see LICENSE-CONTENT).

const ICONS = {
  'census-island': `
    <path d="M9 32c3-7 9-11 15-11s12 4 15 11H9z" fill="var(--accent-gold)" opacity=".28"/>
    <path d="M8 33c4 0 5-2 8-2s4 2 8 2 4-2 8-2 4 2 8 2" fill="none" stroke="var(--accent-teal)" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="17" y="18" width="14" height="9" rx="2" fill="none" stroke="var(--ink)" stroke-width="2.4"/>
    <path d="M21 18v-5m6 5v-5m-9 10h2m4 0h2m-5-12c2-2 4-2 6 0" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M14 14l20 14" stroke="var(--accent-warm)" stroke-width="2.5" stroke-linecap="round"/>
  `,
  'blood-server': `
    <path d="M24 9c0 0-9 10.2-9 16.5a9 9 0 0 0 18 0C33 19.2 24 9 24 9z" fill="var(--accent-warm)" opacity=".88"/>
    <rect x="13" y="30" width="22" height="9" rx="2" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.4"/>
    <circle cx="18" cy="34.5" r="1.4" fill="var(--accent-teal)"/>
    <circle cx="22.5" cy="34.5" r="1.4" fill="var(--accent-gold)"/>
    <path d="M27 34.5h5" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>
  `,
  'pageup-briefcase': `
    <rect x="9" y="17" width="24" height="19" rx="2.5" fill="var(--accent-gold)" opacity=".28" stroke="var(--ink)" stroke-width="2.4"/>
    <path d="M16 17v-3a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" fill="none" stroke="var(--ink)" stroke-width="2.4"/>
    <circle cx="31" cy="27" r="6.5" fill="var(--paper)" stroke="var(--accent-warm)" stroke-width="2.4"/>
    <path d="M35.5 31.5l5 5" stroke="var(--accent-warm)" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M29 27h4m-2-2v4" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>
  `,
  'parliament-bug': `
    <path d="M10 34h28M13 34v-8h22v8" fill="none" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M18 26l6-11 6 11" fill="var(--accent-gold)" opacity=".35" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M24 15V7m0 0h7v4.5h-7" fill="var(--accent-warm)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="36" cy="18" r="4" fill="var(--accent-warm)"/>
    <path d="M32 18h-2m10 0h-2m-4.5-3.2l-1.5-1.5m6.5 1.5l1.5-1.5" stroke="var(--ink)" stroke-width="1.8" stroke-linecap="round"/>
  `,
  'anu-mortarboard': `
    <path d="M8 18l16-7 16 7-16 7-16-7z" fill="var(--accent-teal)" opacity=".32" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M14 21v7c0 2.5 4.5 4.5 10 4.5s10-2 10-4.5v-7" fill="none" stroke="var(--ink)" stroke-width="2.4"/>
    <path d="M37 19v9" stroke="var(--accent-gold)" stroke-width="2.4" stroke-linecap="round"/>
    <rect x="20" y="30" width="12" height="9" rx="1.8" fill="var(--paper)" stroke="var(--accent-warm)" stroke-width="2.3"/>
    <path d="M23 30v-3a3 3 0 0 1 6 0" fill="none" stroke="var(--accent-warm)" stroke-width="2.3" stroke-linecap="round"/>
  `,
  'canva-easel': `
    <path d="M24 9l-8 30m8-30l8 30" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="11" y="12" width="26" height="19" rx="2" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.4"/>
    <circle cx="19" cy="19" r="3" fill="var(--accent-teal)"/>
    <path d="M15 27l6-5 5 4 4-3 3 4" fill="none" stroke="var(--accent-gold)" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M31 15l4 4m0-4l-4 4" stroke="var(--accent-warm)" stroke-width="2.2" stroke-linecap="round"/>
  `,
  'service-inbox': `
    <rect x="9" y="19" width="30" height="18" rx="2.5" fill="var(--accent-gold)" opacity=".26" stroke="var(--ink)" stroke-width="2.4"/>
    <path d="M9 27h9l2 3h8l2-3h9" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/>
    <rect x="15" y="10" width="14" height="12" rx="1.5" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2" transform="rotate(-8 22 16)"/>
    <rect x="20" y="9" width="14" height="12" rx="1.5" fill="var(--paper)" stroke="var(--accent-warm)" stroke-width="2.2" transform="rotate(9 27 15)"/>
    <path d="M24 14h6m-6 3h4" stroke="var(--accent-warm)" stroke-width="1.8" stroke-linecap="round"/>
  `,
  'icare-plane': `
    <path d="M8 22l32-11-11 26-7-10-14-5z" fill="var(--accent-teal)" opacity=".3" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M40 11L22 27" stroke="var(--ink)" stroke-width="2.2"/>
    <circle cx="34" cy="34" r="6" fill="var(--accent-warm)"/>
    <path d="M34 31v3.2m0 2.6v.2" stroke="var(--paper)" stroke-width="2.4" stroke-linecap="round"/>
  `,
  'optus-api': `
    <path d="M12 16v20M36 16v20" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M12 16l9 5v14l-9-5M36 16l-9 5v14l9-5" fill="var(--accent-gold)" opacity=".26" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M21 12l3-4 3 4" fill="none" stroke="var(--accent-warm)" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M24 9v18" stroke="var(--accent-warm)" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="3 3"/>
    <circle cx="24" cy="31" r="2.6" fill="var(--accent-warm)"/>
  `,
  'medibank-folder': `
    <path d="M9 14h11l3 4h16v20H9V14z" fill="var(--accent-teal)" opacity=".26" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M24 22v10m-5-5h10" stroke="var(--accent-warm)" stroke-width="3.2" stroke-linecap="round"/>
    <circle cx="35" cy="14" r="5" fill="var(--accent-warm)"/>
    <path d="M33 14h4" stroke="var(--paper)" stroke-width="2.2" stroke-linecap="round"/>
  `,
  'mydeal-box': `
    <path d="M10 18l14-7 14 7v16l-14 7-14-7V18z" fill="var(--accent-gold)" opacity=".28" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M10 18l14 7 14-7M24 25v16" fill="none" stroke="var(--ink)" stroke-width="2.2"/>
    <circle cx="35" cy="15" r="5.5" fill="var(--accent-warm)"/>
    <path d="M35 12v3m0 2.5v.2" stroke="var(--paper)" stroke-width="2.2" stroke-linecap="round"/>
  `,
  'latitude-ids': `
    <rect x="8" y="13" width="24" height="16" rx="2.5" fill="var(--accent-gold)" opacity=".3" stroke="var(--ink)" stroke-width="2.3"/>
    <rect x="13" y="18" width="24" height="16" rx="2.5" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.3"/>
    <rect x="17" y="22" width="6" height="8" rx="1" fill="var(--accent-teal)" opacity=".7"/>
    <path d="M26 24h7m-7 4h5" stroke="var(--accent-warm)" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M33 11l7 7m0-7l-7 7" stroke="var(--accent-warm)" stroke-width="2.2" stroke-linecap="round"/>
  `,
  'hwl-gavel': `
    <rect x="18" y="10" width="14" height="8" rx="2" fill="var(--accent-gold)" opacity=".5" stroke="var(--ink)" stroke-width="2.4" transform="rotate(-30 25 14)"/>
    <path d="M25 18l9 14" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>
    <rect x="10" y="32" width="18" height="6" rx="1.5" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.3"/>
    <circle cx="35" cy="20" r="4.5" fill="var(--accent-warm)"/>
    <path d="M33.2 20h3.6" stroke="var(--paper)" stroke-width="2" stroke-linecap="round"/>
  `,
  'book-pizza': `
    <rect x="9" y="12" width="16" height="24" rx="2" fill="var(--accent-teal)" opacity=".28" stroke="var(--ink)" stroke-width="2.4"/>
    <path d="M13 17h8m-8 4h6" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>
    <path d="M27 14l13 8-12 15L27 14z" fill="var(--accent-gold)" opacity=".65" stroke="var(--ink)" stroke-width="2.3" stroke-linejoin="round"/>
    <circle cx="31.5" cy="23" r="1.8" fill="var(--accent-warm)"/>
    <circle cx="33" cy="28" r="1.5" fill="var(--accent-warm)"/>
  `,
  'dpworld-container': `
    <rect x="8" y="17" width="32" height="17" rx="1.5" fill="var(--accent-teal)" opacity=".28" stroke="var(--ink)" stroke-width="2.4"/>
    <path d="M14 17v17m6-17v17m6-17v17m6-17v17" stroke="var(--ink)" stroke-width="1.8" opacity=".6"/>
    <path d="M18 11h12" stroke="var(--accent-warm)" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M24 11v6" stroke="var(--accent-warm)" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="2.5 2.5"/>
    <path d="M12 37h24" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>
  `,
  'optus-phone': `
    <path d="M12 20c6-7 18-7 24 0" fill="none" stroke="var(--ink)" stroke-width="3.2" stroke-linecap="round"/>
    <rect x="9" y="20" width="8" height="6" rx="2" fill="var(--ink)"/>
    <rect x="31" y="20" width="8" height="6" rx="2" fill="var(--ink)"/>
    <text x="24" y="36" text-anchor="middle" font-family="Jost, sans-serif" font-weight="700" font-size="11" fill="var(--accent-warm)">000</text>
    <path d="M10 38l28-24" stroke="var(--accent-warm)" stroke-width="2.4" stroke-linecap="round"/>
  `,
  'medisecure-rx': `
    <rect x="13" y="16" width="22" height="21" rx="3" fill="var(--accent-teal)" opacity=".28" stroke="var(--ink)" stroke-width="2.4"/>
    <rect x="16" y="10" width="16" height="6" rx="1.5" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.3"/>
    <path d="M24 22v9m-4.5-4.5h9" stroke="var(--accent-warm)" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M31 12l6-4" stroke="var(--accent-warm)" stroke-width="2.2" stroke-linecap="round"/>
  `,
  'outabox-kiosk': `
    <rect x="13" y="8" width="22" height="26" rx="2.5" fill="var(--accent-gold)" opacity=".28" stroke="var(--ink)" stroke-width="2.4"/>
    <rect x="17" y="12" width="14" height="10" rx="1.5" fill="var(--paper)" stroke="var(--ink)" stroke-width="2"/>
    <circle cx="24" cy="17" r="2.2" fill="var(--accent-warm)"/>
    <path d="M18 28h12M19 34v5m10-5v5m-13 0h16" stroke="var(--ink)" stroke-width="2.3" stroke-linecap="round"/>
  `,
  'ticket-torn': `
    <path d="M8 16h14l2 4-3 4 2 4-1 4H8a2 2 0 0 1-2-2v-3a3 3 0 0 0 0-6v-3a2 2 0 0 1 2-2z" fill="var(--accent-gold)" opacity=".45" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M27 16h13a2 2 0 0 1 2 2v3a3 3 0 0 0 0 6v3a2 2 0 0 1-2 2H26l1-4-2-4 3-4-1-4z" fill="var(--accent-warm)" opacity=".3" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M12 24h6m14 0h4" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>
  `,
  'cctv-scales': `
    <path d="M9 17l17-5 4 9-17 5-4-9z" fill="var(--accent-gold)" opacity=".35" stroke="var(--ink)" stroke-width="2.3" stroke-linejoin="round"/>
    <circle cx="29" cy="17" r="3" fill="var(--accent-warm)"/>
    <path d="M24 27v11m-8 0h16M15 29h18" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M15 29l-3 5h6l-3-5zm18 0l-3 5h6l-3-5z" fill="var(--accent-teal)" opacity=".5" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/>
  `,
  'genea-shield': `
    <path d="M24 8l14 5v11c0 8.5-6 13.5-14 16-8-2.5-14-7.5-14-16V13l14-5z" fill="var(--accent-teal)" opacity=".28" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M18 16c0 4 12 4 12 8s-12 4-12 8" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M30 16c0 4-12 4-12 8s12 4 12 8" fill="none" stroke="var(--accent-warm)" stroke-width="2.2" stroke-linecap="round"/>
  `,
  'super-piggy': `
    <ellipse cx="23" cy="25" rx="12" ry="9" fill="var(--accent-gold)" opacity=".38" stroke="var(--ink)" stroke-width="2.4"/>
    <path d="M19 16v-3m8 3v-3M16 33v4m14-4v4" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>
    <circle cx="17" cy="23" r="1.5" fill="var(--ink)"/>
    <path d="M35 23l5-2v6l-5-2" fill="var(--accent-warm)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>
    <path d="M20 21h6" stroke="var(--accent-warm)" stroke-width="2.4" stroke-linecap="round"/>
  `,
  'qantas-headset': `
    <path d="M13 24a11 11 0 0 1 22 0" fill="none" stroke="var(--ink)" stroke-width="2.6"/>
    <rect x="10" y="22" width="6" height="10" rx="2" fill="var(--accent-warm)" stroke="var(--ink)" stroke-width="2"/>
    <rect x="32" y="22" width="6" height="10" rx="2" fill="var(--accent-warm)" stroke="var(--ink)" stroke-width="2"/>
    <path d="M34 32c0 4-4 6-10 6" fill="none" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M19 20l10-4-4 9-2-3-4-2z" fill="var(--accent-teal)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/>
  `,
  'modem-campus': `
    <rect x="9" y="26" width="30" height="11" rx="2" fill="var(--accent-teal)" opacity=".28" stroke="var(--ink)" stroke-width="2.4"/>
    <path d="M15 26V14m18 12V16" stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M11 12a5.5 5.5 0 0 1 8 0m10 2a5.5 5.5 0 0 1 8 0" fill="none" stroke="var(--accent-warm)" stroke-width="2.2" stroke-linecap="round"/>
    <circle cx="15" cy="31.5" r="1.5" fill="var(--accent-warm)"/>
    <circle cx="21" cy="31.5" r="1.5" fill="var(--accent-teal)"/>
    <path d="M27 31.5h7" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>
  `,
  'christmas-sms': `
    <rect x="9" y="10" width="30" height="20" rx="4" fill="var(--accent-warm)" opacity=".2" stroke="var(--accent-warm)" stroke-width="2.4"/>
    <path d="M16 30l-3 6 9-6" fill="var(--paper)" stroke="var(--accent-warm)" stroke-width="2.2" stroke-linejoin="round"/>
    <text x="24" y="23" text-anchor="middle" font-family="Jost, sans-serif" font-weight="700" font-size="6.4" letter-spacing=".4" fill="var(--accent-warm)">UNVERIFIED</text>
    <path d="M35 8l1.2 3 3 .5-2.2 2 .6 3L35 15l-2.6 1.5.6-3-2.2-2 3-.5L35 8z" fill="var(--accent-gold)"/>
  `,
  'acl-penalty': `
    <rect x="9" y="14" width="30" height="20" rx="2.5" fill="var(--paper)" stroke="var(--accent-warm)" stroke-width="2.6" transform="rotate(-6 24 24)"/>
    <text x="24" y="25" text-anchor="middle" font-family="Jost, sans-serif" font-weight="700" font-size="9.5" fill="var(--accent-warm)" transform="rotate(-6 24 24)">$5.8M</text>
    <text x="24" y="31.5" text-anchor="middle" font-family="Jost, sans-serif" font-weight="600" font-size="4.8" letter-spacing=".6" fill="var(--ink)" transform="rotate(-6 24 24)">PRIVACY ACT</text>
  `,
  'yotpo-dominoes': `
    <rect x="8" y="16" width="11" height="22" rx="1.8" fill="var(--accent-gold)" opacity=".45" stroke="var(--ink)" stroke-width="2.2" transform="rotate(-14 13 30)"/>
    <rect x="19" y="15" width="11" height="22" rx="1.8" fill="var(--accent-teal)" opacity=".38" stroke="var(--ink)" stroke-width="2.2" transform="rotate(-4 24 30)"/>
    <rect x="30" y="17" width="11" height="21" rx="1.8" fill="var(--accent-warm)" opacity=".4" stroke="var(--ink)" stroke-width="2.2" transform="rotate(14 35 31)"/>
  `,
  'wrench-wine': `
    <path d="M12 12l12 12" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>
    <circle cx="12" cy="12" r="4" fill="var(--accent-gold)" stroke="var(--ink)" stroke-width="2"/>
    <path d="M27 12h11l-1 10a5 5 0 0 1-9 0l-1-10z" fill="var(--accent-warm)" opacity=".45" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/>
    <path d="M32.5 26v10m-4.5 0h9" stroke="var(--ink)" stroke-width="2.3" stroke-linecap="round"/>
  `,
  'trolley-postbox': `
    <path d="M7 14h4l3 14h14l2-10H12" fill="none" stroke="var(--ink)" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="16" cy="33" r="2.2" fill="var(--ink)"/>
    <circle cx="26" cy="33" r="2.2" fill="var(--ink)"/>
    <rect x="31" y="13" width="10" height="22" rx="3" fill="var(--accent-warm)" stroke="var(--ink)" stroke-width="2"/>
    <path d="M33.5 20h5" stroke="var(--paper)" stroke-width="2.2" stroke-linecap="round"/>
  `,
  'health-pulse': `
    <path d="M8 25h7l3.5-8 5 16 4-11 2.5 3H40" fill="none" stroke="var(--accent-teal)" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="11" y="10" width="26" height="28" rx="3" fill="none" stroke="var(--ink)" stroke-width="2.2" opacity=".45"/>
    <path d="M24 12v6m-3-3h6" stroke="var(--accent-warm)" stroke-width="2.4" stroke-linecap="round"/>
  `,
  'nye-ai-santa': `
    <path d="M24 8l13 5v10c0 8-5.5 13-13 15.5C16.5 36 11 31 11 23V13l13-5z" fill="var(--accent-teal)" opacity=".28" stroke="var(--ink)" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M24 15l2 5.2 5.2 2-5.2 2-2 5.2-2-5.2-5.2-2 5.2-2L24 15z" fill="var(--accent-gold)" stroke="var(--ink)" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="M16 12c2-6 10-7 15-1" fill="var(--accent-warm)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>
    <circle cx="33" cy="11" r="2.6" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8"/>
  `
};

export function getDayIcon(iconId) {
  const body = ICONS[iconId] || ICONS['nye-ai-santa'];
  return `<svg class="stamp-svg" viewBox="0 0 48 48" width="48" height="48" aria-hidden="true">${body}</svg>`;
}
