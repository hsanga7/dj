/* neon, sunset, gold, noir, carnival, halloween.*/
const ACTIVE_THEME = "halloween";

const THEMES = {
  neon: {
    bg: "#0A0A0A", bg2: "#050505", ink: "#F2F0EC", inkSoft: "#A8A4A0", line: "#1E1C1C", line2: "#3A3838",
    accent: "#FF2A9D", accent2: "#4CE0E8", onAccent: "#0A0A0A", heroTop: "#14061F",
    fontDisplay: "'Unbounded', sans-serif", fontFamily: "Unbounded:wght@500;700;800",
    fwHead: "800", fwSub: "700", caps: "none",
    rBtn: "4px", rPill: "20px", rCard: "8px",
    glowText: true, glowBox: false, grid: true, grain: false, dots: false, frame: false,
    tint: "",
    photoTint: "linear-gradient(160deg, rgba(255,42,157,0.4), rgba(76,224,232,0.22))"
  },
  sunset: {
    bg: "#1B0F0A", bg2: "#120904", ink: "#FFF0DE", inkSoft: "#D0BBA6", line: "#3A2418", line2: "#6A4330",
    accent: "#FF8A3D", accent2: "#FFC857", onAccent: "#1B0F0A", heroTop: "#2B1208",
    fontDisplay: "'Syne', sans-serif", fontFamily: "Syne:wght@500;700;800",
    fwHead: "800", fwSub: "700", caps: "none",
    rBtn: "12px", rPill: "999px", rCard: "16px",
    glowText: true, glowBox: true, grid: false, grain: false, dots: false, frame: false,
    tint: "linear-gradient(180deg, rgba(255,138,61,0.08), rgba(150,40,70,0.08))",
    photoTint: "linear-gradient(160deg, rgba(255,138,61,0.4), rgba(150,40,70,0.25))"
  },
  gold: {
    bg: "#0B0B0C", bg2: "#060606", ink: "#F5EFE0", inkSoft: "#C0B7A3", line: "#2A2619", line2: "#5A4E33",
    accent: "#D4AF37", accent2: "#F1D98A", onAccent: "#0B0B0C", heroTop: "#15120A",
    fontDisplay: "'Playfair Display', serif", fontFamily: "Playfair+Display:wght@500;700;800",
    fwHead: "800", fwSub: "700", caps: "none",
    rBtn: "2px", rPill: "2px", rCard: "2px",
    glowText: false, glowBox: false, grid: false, grain: false, dots: false, frame: true,
    tint: "",
    photoTint: "linear-gradient(160deg, rgba(212,175,55,0.3), rgba(0,0,0,0))"
  },
  noir: {
    bg: "#0E0E0E", bg2: "#080808", ink: "#F4F4F4", inkSoft: "#B3B3B3", line: "#262626", line2: "#4A4A4A",
    accent: "#FFFFFF", accent2: "#A8A8A8", onAccent: "#0E0E0E", heroTop: "#141414",
    fontDisplay: "'Bebas Neue', sans-serif", fontFamily: "Bebas+Neue",
    fwHead: "400", fwSub: "400", caps: "uppercase",
    rBtn: "0px", rPill: "0px", rCard: "0px",
    glowText: false, glowBox: false, grid: false, grain: true, dots: false, frame: false,
    tint: "",
    photoTint: "linear-gradient(160deg, rgba(128,128,128,1), rgba(128,128,128,1))"
  },
  carnival: {
    bg: "#0B1B3A", bg2: "#07122A", ink: "#FFF8E7", inkSoft: "#C6D2EA", line: "#1F3563", line2: "#44609E",
    accent: "#FF3D81", accent2: "#FFD23F", onAccent: "#0B1B3A", heroTop: "#10204A",
    fontDisplay: "'Bungee', sans-serif", fontFamily: "Bungee",
    fwHead: "400", fwSub: "400", caps: "none",
    rBtn: "16px", rPill: "999px", rCard: "14px",
    glowText: true, glowBox: true, grid: false, grain: false, dots: true, frame: false,
    tint: "linear-gradient(135deg, rgba(255,61,129,0.07), rgba(255,210,63,0.05))",
    photoTint: "linear-gradient(160deg, rgba(255,61,129,0.35), rgba(255,210,63,0.2))"
  },
  halloween: {
    bg: "#0D0A12", bg2: "#08050C", ink: "#F3EAFB", inkSoft: "#C0B3CF", line: "#2A1C3D", line2: "#4F3770",
    accent: "#FF7A00", accent2: "#9B6BFF", onAccent: "#0D0A12", heroTop: "#1A0F26",
    fontDisplay: "'Creepster', cursive", fontFamily: "Creepster",
    fwHead: "400", fwSub: "400", caps: "none",
    rBtn: "8px", rPill: "999px", rCard: "10px",
    glowText: true, glowBox: true, grid: false, grain: false, dots: false, frame: false,
    tint: "radial-gradient(ellipse at 50% 100%, rgba(255,122,0,0.14), rgba(155,107,255,0.06) 60%, transparent 85%)",
    photoTint: "linear-gradient(160deg, rgba(255,122,0,0.35), rgba(155,107,255,0.25))"
  }
};
/* END EDIT */

(function () {
  const t = THEMES[ACTIVE_THEME] || THEMES.neon;
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const a = (h, o) => `rgba(${rgb(h).join(',')},${o})`;
  const root = document.documentElement.style;
  const set = (k, v) => root.setProperty(k, v);

  set('--bg', t.bg);
  set('--bg-2', t.bg2);
  set('--ink', t.ink);
  set('--ink-soft', t.inkSoft);
  set('--ink-body', a(t.ink, 0.88));
  set('--line', t.line);
  set('--line-strong', t.line2);
  set('--muted', a(t.ink, 0.4));
  set('--accent', t.accent);
  set('--accent-2', t.accent2);
  set('--on-accent', t.onAccent);
  set('--hero-top', t.heroTop);
  set('--hero-top-0', a(t.heroTop, 0));
  set('--bar-bg', a(t.bg, 0.85));
  set('--overlay-bg', a(t.bg, 0.96));
  set('--a-wash', a(t.accent, 0.15));
  set('--a2-wash', a(t.accent2, 0.12));
  set('--a-line', a(t.accent, 0.45));
  set('--a2-line', a(t.accent2, 0.35));
  set('--glow-text', t.glowText ? `0 0 40px ${a(t.accent, 0.32)}` : 'none');
  set('--glow-box', t.glowBox ? `0 0 18px ${a(t.accent, 0.45)}` : 'none');
  set('--glow-card', t.glowBox ? `0 0 30px ${a(t.accent, 0.25)}` : 'none');
  set('--grid-line', a(t.accent, 0.22));
  set('--grid-display', t.grid ? 'block' : 'none');
  set('--photo-tint', t.photoTint);
  set('--font-display', t.fontDisplay);
  set('--fw-head', t.fwHead);
  set('--fw-sub', t.fwSub);
  set('--caps', t.caps);
  set('--r-btn', t.rBtn);
  set('--r-pill', t.rPill);
  set('--r-card', t.rCard);

  const font = document.createElement('link');
  font.rel = 'stylesheet';
  font.href = `https://fonts.googleapis.com/css2?family=${t.fontFamily}&family=Inter:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap`;
  document.head.appendChild(font);

  document.addEventListener('DOMContentLoaded', () => {
    const layer = (css) => {
      const d = document.createElement('div');
      d.style.cssText = 'position:fixed;inset:0;pointer-events:none;' + css;
      document.body.appendChild(d);
    };
    if (t.tint) layer(`z-index:60;mix-blend-mode:screen;background:${t.tint}`);
    if (t.grain) layer('z-index:60;background-image:repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 3px)');
    if (t.dots) layer(`z-index:-1;background-size:40px 40px;background-image:radial-gradient(circle, ${a(t.accent2, 0.18)} 2px, transparent 3px)`);
    if (t.frame) layer(`z-index:60;inset:12px;border:1px solid ${a(t.accent, 0.55)}`);
  });
})();