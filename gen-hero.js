const fs = require("fs");

function seededRng(seed) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

function starfield(seed, count, w, h, palette) {
  const rnd = seededRng(seed);
  const out = [];
  for (let i = 0; i < count; i++) {
    const x = (rnd() * w).toFixed(1);
    const y = (rnd() * h).toFixed(1);
    const r = (0.2 + rnd() * 0.9).toFixed(1);
    const c = palette[Math.floor(rnd() * palette.length)];
    const o = (0.05 + rnd() * 0.45).toFixed(2);
    out.push(`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" opacity="${o}"/>`);
  }
  return out.join("");
}

const MONO = "ui-monospace, 'SF Mono', Menlo, Consolas, monospace";
const SANS = "'Helvetica Neue', 'Segoe UI', ui-sans-serif, -apple-system, Helvetica, Arial, sans-serif";

const repos = [
  { name: "student-companion", lang: "Dart · Flutter", color: "#3fb950", side: "end", x: 250, y: 145 },
  { name: "Project-Halo-Sehat", lang: "Kotlin", color: "#a97bff", side: "end", x: 380, y: 92 },
  { name: "Menfess-Instagram-Analitics", lang: "TS · Vercel", color: "#3178c6", side: "start", x: 820, y: 110 },
  { name: "Sistem_Pakar_Medis", lang: "Django", color: "#3fb950", side: "start", x: 875, y: 198 },
  { name: "Aniverse_API", lang: "TypeScript", color: "#3178c6", side: "start", x: 770, y: 250 },
];

const themes = {
  dark: {
    bgFrom: "#0a0d18", bgTo: "#04050a",
    starPalette: ["#ffffff"],
    accent: "#7dd3fc",
    text: "#f5f3ee",
    sub: "#8b91a2",
    faint: "#a7adbf",
    topbar: "#010204",
    coreGlow: "#7c4a1c",
    discInner: "#ffe4b0",
    discOuter: "#2a1a0c",
    ring1: "#000000",
    rim1: "#fff6e4",
    rim2: "#ffc47a",
    starWarm: ["#e0954a", "#ffe4b0", "#7c4a1c", "#ffffff"],
    labelMain: "#f5f3ee",
    labelSub: "#8b91a2",
  },
  light: {
    bgFrom: "#f6f4ee", bgTo: "#e9e5da",
    starPalette: ["#141210", "#453f37", "#7a7166", "#ffffff"],
    accent: "#0b5cad",
    text: "#15171e",
    sub: "#5b6170",
    faint: "#4a4f5c",
    topbar: "#010204",
    coreGlow: "#d8cfc0",
    discInner: "#141210",
    discOuter: "#c9c2b4",
    ring1: "#ffffff",
    rim1: "#ffffff",
    rim2: "#7a7166",
    starWarm: ["#453f37", "#141210", "#7a7166", "#ffffff"],
    labelMain: "#15171e",
    labelSub: "#5b6170",
  },
};

function buildHero(variant) {
  const t = themes[variant];
  const W = 1200, H = 500;

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
<defs>
  <linearGradient id="bgg" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${t.bgFrom}"/>
    <stop offset="1" stop-color="${t.bgTo}"/>
  </linearGradient>
  <radialGradient id="disc" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="${t.discInner}" stop-opacity="0.85"/>
    <stop offset="1" stop-color="${t.discOuter}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="neb1" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="${t.accent}" stop-opacity="0.10"/>
    <stop offset="1" stop-color="${t.accent}" stop-opacity="0"/>
  </radialGradient>
  <radialGradient id="neb2" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="#a97bff" stop-opacity="0.07"/>
    <stop offset="1" stop-color="#a97bff" stop-opacity="0"/>
  </radialGradient>
  <filter id="blur8" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
  <filter id="blur14" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="blur28" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="28"/></filter>
</defs>

<rect width="${W}" height="${H}" fill="url(#bgg)"/>

<!-- nebulosity -->
<ellipse cx="240" cy="140" rx="420" ry="240" fill="url(#neb1)" filter="url(#blur28)"/>
<ellipse cx="960" cy="300" rx="460" ry="260" fill="url(#neb2)" filter="url(#blur28)"/>

<!-- starfields -->
<g>${starfield(42, 240, W, H, t.starPalette)}</g>
<ellipse cx="600" cy="170" rx="310" ry="88" fill="url(#disc)" filter="url(#blur14)" opacity="${variant === "dark" ? 0.4 : 0.25}"/>
<g>${starfield(7, 80, W, H, t.starWarm)}</g>

<!-- upper orbit arcs -->
<g fill="none" stroke="${t.accent}" stroke-width="1.1" stroke-dasharray="4 7">
  <path d="M 430 170 A 170 42 0 0 1 770 170" opacity="0.5"/>
  <path d="M 360 170 A 240 58 0 0 1 840 170" opacity="0.42"/>
  <path d="M 290 170 A 310 74 0 0 1 910 170" opacity="0.34"/>
  <path d="M 220 170 A 380 90 0 0 1 980 170" opacity="0.26"/>
</g>

<!-- accretion glow -->
<g opacity="0.75" filter="url(#blur8)">
  <path d="M 390 162 Q 600 30 810 162" fill="none" stroke="${t.discInner}" stroke-width="22" stroke-linecap="round" opacity="0.35"/>
  <path d="M 430 168 Q 600 68 770 168" fill="none" stroke="${t.discInner}" stroke-width="10" stroke-linecap="round" opacity="0.55"/>
  <path d="M 410 184 Q 600 264 790 184" fill="none" stroke="${t.coreGlow}" stroke-width="16" stroke-linecap="round" opacity="0.25"/>
</g>

<!-- singularity -->
<circle cx="600" cy="170" r="76" fill="${t.coreGlow}" opacity="0.28" filter="url(#blur14)"/>
<circle cx="600" cy="170" r="62" fill="${t.ring1}"/>
<circle cx="600" cy="170" r="62" fill="none" stroke="${t.rim1}" stroke-width="1.5" opacity="0.8"/>
<circle cx="600" cy="170" r="67" fill="none" stroke="${t.rim2}" stroke-width="0.8" opacity="0.4"/>
<circle cx="600" cy="170" r="71" fill="none" stroke="${t.accent}" stroke-width="0.6" opacity="0.35" stroke-dasharray="30 200"/>

<!-- lower orbit arcs -->
<g fill="none" stroke="${t.accent}" stroke-width="1.1" stroke-dasharray="4 7">
  <path d="M 430 170 A 170 42 0 0 0 770 170" opacity="0.5"/>
  <path d="M 360 170 A 240 58 0 0 0 840 170" opacity="0.42"/>
  <path d="M 290 170 A 310 74 0 0 0 910 170" opacity="0.34"/>
  <path d="M 220 170 A 380 90 0 0 0 980 170" opacity="0.26"/>
</g>

<!-- repo nodes -->
${repos.map((r) => {
  const lx = r.side === "end" ? r.x - 14 : r.x + 14;
  const anchor = r.side === "end" ? "end" : "start";
  return `
      <g>
        <circle cx="${r.x}" cy="${r.y}" r="7" fill="${r.color}" opacity="0.28" filter="url(#blur8)"/>
        <circle cx="${r.x}" cy="${r.y}" r="3.5" fill="${r.color}"/>
        <circle cx="${r.x}" cy="${r.y}" r="1.4" fill="#ffffff" opacity="0.9"/>
        <line x1="${r.x}" y1="${r.y}" x2="${lx}" y2="${r.y}" stroke="${r.color}" stroke-width="0.7" opacity="0.5"/>
        <text x="${lx}" y="${r.y - 3}" text-anchor="${anchor}" font-family="${MONO}" font-size="10" font-weight="600" fill="${t.labelMain}">${r.name}</text>
        <text x="${lx}" y="${r.y + 10}" text-anchor="${anchor}" font-family="${MONO}" font-size="8" fill="${t.labelSub}">REPO // ${r.lang}</text>
      </g>`;
}).join("")}

<!-- title block (centered, perfectly scaled) -->
<text x="600" y="295" text-anchor="middle" font-family="${MONO}" font-weight="400" font-size="11" letter-spacing="6" fill="${t.accent}" opacity="0.85">HORIZON I · MISSION LOG</text>
<text x="600" y="348" text-anchor="middle" font-family="${SANS}" font-weight="700" font-size="34" letter-spacing="4" fill="${t.text}">AHMAD RIFAI</text>
<text x="600" y="380" text-anchor="middle" font-family="${SANS}" font-weight="300" font-size="13" letter-spacing="2" fill="${t.sub}">Cyber Enthusiast · Building things in the neon grid</text>

<!-- top status strip -->
<rect x="0" y="0" width="${W}" height="40" fill="${t.topbar}"/>
<text x="36" y="25" font-family="${MONO}" font-size="11" letter-spacing="4" fill="${t.faint}">MISSION LOG // HORIZON I</text>
<text x="1164" y="25" text-anchor="end" font-family="${MONO}" font-size="11" letter-spacing="2" fill="${t.accent}">T+ 1 YR · @AHMADRIFAI19</text>
<circle cx="1172" cy="21" r="3" fill="#3fb950"><animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite"/></circle>

<!-- bottom strip -->
<rect y="460" width="${W}" height="40" fill="${t.topbar}"/>
<text x="600" y="485" text-anchor="middle" font-family="${MONO}" font-size="10" letter-spacing="4" fill="${t.faint}">SCROLL FOR TELEMETRY</text>
</svg>`;
}

for (const v of ["dark", "light"]) {
  const p = `/tmp/opencode/ahmad-redesign/assets/orbital-hero-${v}.svg`;
  fs.writeFileSync(p, buildHero(v));
  console.log(`wrote ${p}`);
}
