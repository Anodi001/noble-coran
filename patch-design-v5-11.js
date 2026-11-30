const fs = require('fs');
const path = require('path');

const siteDir = path.join('site');
const indexFile = path.join(siteDir, 'index.html');
const versetCssFile = path.join(siteDir, 'assets', 'verset.css');
const versetJsFile = path.join(siteDir, 'assets', 'verset.js');

if (!fs.existsSync(indexFile)) {
  console.error('ERREUR : Fichier introuvable ->', indexFile);
  console.error('Lance ce script depuis C:\\Users\\anoua\\OneDrive\\Bureau\\site-coran');
  process.exit(1);
}

function backupOnce(filePath, suffix) {
  const bak = filePath + suffix;
  if (fs.existsSync(filePath) && !fs.existsSync(bak)) {
    fs.writeFileSync(bak, fs.readFileSync(filePath, 'utf8'), 'utf8');
  }
}

// =========================================================================
// 1. CORRECTIFS V5.11 SUR site/index.html (ZERO BLEU OLED + MOBILE iPHONE)
// =========================================================================
backupOnce(indexFile, '.bak-design-v5-11');
let html = fs.readFileSync(indexFile, 'utf8');

const indexV511Css = `
/* CT_V511_INDEX_PATCH_START */
/* Suppression du bleu residuel sur le bouton PWA (#appInstallBtnEl) en Mode Noir OLED */
html.ct-black-mode #appInstallBtnEl,
html.ct-black-mode .hero-bottom-bar #appInstallBtnEl,
html.ct-black-mode button#appInstallBtnEl,
html.ct-black-mode a#appInstallBtnEl {
  background: #111114 !important;
  background-color: #111114 !important;
  background-image: none !important;
  border: 1px solid rgba(255, 255, 255, 0.14) !important;
  color: #c8c8d0 !important;
  -webkit-text-fill-color: #c8c8d0 !important;
  box-shadow: none !important;
  text-shadow: none !important;
  animation: none !important;
}

/* Suppression de tout flash de tap iOS / hitbox visible sur les liens et boutons */
a, button, select, input {
  -webkit-tap-highlight-color: transparent !important;
}
a:focus:not(:focus-visible),
button:focus:not(:focus-visible) {
  outline: none !important;
  box-shadow: none !important;
}

/* Finitions iPhone / mobile (<= 480px) : pas de coupure sur Ascending (1-114) */
@media (max-width: 480px) {
  .kv5-plan-btn {
    font-size: 0.71rem !important;
    padding: 7px 11px !important;
    gap: 6px !important;
  }
  .kv5-plan-btn .kv5-plan-sum {
    white-space: nowrap !important;
    overflow: hidden !important;
    text-overflow: ellipsis !important;
    max-width: 58vw !important;
  }
}
/* CT_V511_INDEX_PATCH_END */
`;

html = html.replace(/\/\* CT_V511_INDEX_PATCH_START \*\/[\s\S]*?\/\* CT_V511_INDEX_PATCH_END \*\//g, '');
const styleEndIdx = html.indexOf('</style>', html.indexOf('ctV510Overrides') !== -1 ? html.indexOf('ctV510Overrides') : 0);
if (styleEndIdx !== -1) {
  html = html.slice(0, styleEndIdx) + '\n' + indexV511Css + '\n' + html.slice(styleEndIdx);
} else {
  const headClose = html.indexOf('</head>');
  html = html.slice(0, headClose) + '\n<style id="ctV511IndexStyle">' + indexV511Css + '</style>\n' + html.slice(headClose);
}
fs.writeFileSync(indexFile, html, 'utf8');
console.log('1/3 Correctifs V5.11 (zero bleu PWA + anti-tap-highlight iOS + mobile) appliques sur site/index.html.');

// =========================================================================
// 2. PAGES DE LECTURE (verset.css) : ZERO BLEU AUDIO, ZERO RGB, ZERO HITBOX RETOUR
// =========================================================================
const versetOledCssV511 = `
/* CT_NIGHT_OLED_V1_START */
#ctNightToggleBtn {
  position: fixed; top: 12px; right: 14px; z-index: 99999;
  display: inline-flex; align-items: center; gap: 6px; height: 34px; padding: 0 12px; border-radius: 999px;
  background: rgba(7, 16, 30, 0.88); border: 1px solid rgba(234, 179, 8, 0.38); color: #e2e8f0;
  font-family: inherit; font-size: 0.74rem; font-weight: 700; cursor: pointer;
  backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); box-shadow: 0 4px 16px rgba(0, 0, 0, 0.42);
  transition: all 0.2s ease; user-select: none; -webkit-tap-highlight-color: transparent;
}
#ctNightToggleBtn svg { width: 14px; height: 14px; flex-shrink: 0; color: #eab308; }
#ctNightToggleBtn:hover { border-color: rgba(234, 179, 8, 0.78); color: #fde68a; }

/* Suppression du carre/hitbox visible sur "Retour aux 114 sourates" (iOS & Desktop) */
a, button, select, input {
  -webkit-tap-highlight-color: transparent !important;
}
a:focus:not(:focus-visible),
button:focus:not(:focus-visible) {
  outline: none !important;
}
a[href="/"],
a[href="/index.html"],
a[href="./"],
a[class*="back"],
a[class*="retour"],
.back-btn,
.btn-back,
.retour-btn {
  display: inline-flex !important;
  align-items: center !important;
  gap: 6px !important;
  width: fit-content !important;
  max-width: max-content !important;
  outline: none !important;
  -webkit-tap-highlight-color: transparent !important;
  box-shadow: none !important;
}
a[href="/"]::before,
a[href="/"]::after,
a[class*="back"]::before,
a[class*="back"]::after,
a[class*="retour"]::before,
a[class*="retour"]::after {
  box-shadow: none !important;
  border: none !important;
}

/* =========================================================
   MODE NOIR PUR (OLED #000000) — ZERO BLEU, ZERO RGB
   ========================================================= */
html.ct-black-mode,
html.ct-black-mode body {
  background: #000000 !important;
  background-color: #000000 !important;
  background-image: none !important;
  color: #d4d4d8 !important;
}

/* Ciel noir pur + etoiles blanches discretes (sans lune ni soleil) */
html.ct-black-mode body .cosmos-exterior-wrapper {
  display: block !important; visibility: visible !important;
  background: #000000 !important; background-image: none !important;
}
html.ct-black-mode body #fullPageSkyCanvas {
  display: block !important; visibility: visible !important; z-index: 2 !important;
  opacity: 0.42 !important;
  filter: grayscale(100%) contrast(1.50) brightness(1.30) !important;
  mix-blend-mode: screen !important;
}
html.ct-black-mode body #flatEarthSun,
html.ct-black-mode body .flat-earth-sun,
html.ct-black-mode body #flatEarthMoon,
html.ct-black-mode body .flat-earth-moon {
  display: none !important; opacity: 0 !important; visibility: hidden !important; animation: none !important;
}

html.ct-black-mode #ctNightToggleBtn {
  background: #0d0d0f !important; border: 1px solid rgba(255, 255, 255, 0.14) !important;
  color: #b4b4bc !important; box-shadow: none !important; backdrop-filter: none !important;
}
html.ct-black-mode #ctNightToggleBtn svg { color: #cbb686 !important; }

/* Coupure TOTALE des bordures RGB, neons, halos bleus et animations lumineuses (repos ET lecture audio active) */
html.ct-black-mode *,
html.ct-black-mode *::before,
html.ct-black-mode *::after {
  box-shadow: none !important;
  text-shadow: none !important;
}

html.ct-black-mode header,
html.ct-black-mode main,
html.ct-black-mode section,
html.ct-black-mode article,
html.ct-black-mode nav,
html.ct-black-mode footer,
html.ct-black-mode [class*="card"],
html.ct-black-mode [class*="box"],
html.ct-black-mode [class*="panel"],
html.ct-black-mode [class*="verset"],
html.ct-black-mode [class*="ayah"],
html.ct-black-mode [class*="tafsir"],
html.ct-black-mode [class*="player"],
html.ct-black-mode [class*="toolbar"],
html.ct-black-mode [class*="bar"],
html.ct-black-mode [class*="border"],
html.ct-black-mode [class*="glow"],
html.ct-black-mode [class*="frame"],
html.ct-black-mode [class*="playing"],
html.ct-black-mode [class*="active"] {
  background-image: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  animation: none !important;
}

html.ct-black-mode [class*="card"]::before,
html.ct-black-mode [class*="card"]::after,
html.ct-black-mode [class*="verset"]::before,
html.ct-black-mode [class*="verset"]::after,
html.ct-black-mode [class*="ayah"]::before,
html.ct-black-mode [class*="ayah"]::after,
html.ct-black-mode [class*="box"]::before,
html.ct-black-mode [class*="box"]::after,
html.ct-black-mode [class*="panel"]::before,
html.ct-black-mode [class*="panel"]::after,
html.ct-black-mode [class*="glow"]::before,
html.ct-black-mode [class*="glow"]::after,
html.ct-black-mode [class*="rgb"]::before,
html.ct-black-mode [class*="rgb"]::after {
  display: none !important;
  content: none !important;
  animation: none !important;
  background: none !important;
  background-image: none !important;
}

/* Surfaces OLED mates #09090b — y compris pendant la lecture audio active (.playing / .is-playing) */
html.ct-black-mode [class*="card"],
html.ct-black-mode [class*="verset-block"],
html.ct-black-mode [class*="verset-box"],
html.ct-black-mode [class*="ayah-card"],
html.ct-black-mode [class*="tafsir"],
html.ct-black-mode [class*="asbab"],
html.ct-black-mode [class*="context"],
html.ct-black-mode .guide-box,
html.ct-black-mode .panel,
html.ct-black-mode .box {
  background: #09090b !important;
  background-color: #09090b !important;
  border-color: rgba(255, 255, 255, 0.08) !important;
  border-left-color: rgba(203, 182, 134, 0.28) !important;
  outline: none !important;
}

/* Etat lecture audio active : sobre (bordure sable tres douce, ZERO bleu/cyan) */
html.ct-black-mode .is-playing,
html.ct-black-mode .playing,
html.ct-black-mode [class*="playing"],
html.ct-black-mode [class*="active-verse"],
html.ct-black-mode [class*="verse-active"] {
  background: #0c0c0f !important;
  background-color: #0c0c0f !important;
  background-image: none !important;
  border-color: rgba(203, 182, 134, 0.30) !important;
}

html.ct-black-mode [class*="player"],
html.ct-black-mode [class*="sticky"],
html.ct-black-mode header {
  background: rgba(5, 5, 6, 0.96) !important;
  background-color: rgba(5, 5, 6, 0.96) !important;
  border-color: rgba(255, 255, 255, 0.08) !important;
}

/* Typographie douce nocturne */
html.ct-black-mode h1, html.ct-black-mode h2, html.ct-black-mode h3, html.ct-black-mode h4 {
  color: #dcdce0 !important; -webkit-text-fill-color: #dcdce0 !important; filter: none !important;
}
html.ct-black-mode p, html.ct-black-mode li,
html.ct-black-mode [class*="translation"], html.ct-black-mode [class*="trad"], html.ct-black-mode [class*="tafsir"] {
  color: #c8c8d0 !important;
}
html.ct-black-mode [class*="arabic"], html.ct-black-mode [class*="ar-text"],
html.ct-black-mode [class*="quran-text"], html.ct-black-mode [dir="rtl"], html.ct-black-mode [lang="ar"] {
  color: #e2d5b8 !important; -webkit-text-fill-color: #e2d5b8 !important;
}
html.ct-black-mode .is-playing [class*="arabic"],
html.ct-black-mode .playing [class*="arabic"],
html.ct-black-mode [class*="playing"] [dir="rtl"] {
  color: #f0e2c2 !important; -webkit-text-fill-color: #f0e2c2 !important;
}

/* Boutons & liens Retour/Navigation/PDF : 100% mats, ZERO bleu electrique ni jaune vif */
html.ct-black-mode button:not(#ctNightToggleBtn),
html.ct-black-mode a[class*="btn"],
html.ct-black-mode a[class*="nav"],
html.ct-black-mode a[href="/"],
html.ct-black-mode a[href="/index.html"],
html.ct-black-mode a[class*="back"],
html.ct-black-mode a[class*="retour"],
html.ct-black-mode select,
html.ct-black-mode input {
  background: #141418 !important;
  background-color: #141418 !important;
  background-image: none !important;
  border: 1px solid rgba(255, 255, 255, 0.13) !important;
  color: #d4d4d8 !important;
  -webkit-text-fill-color: #d4d4d8 !important;
  outline: none !important;
}
html.ct-black-mode button:not(#ctNightToggleBtn):hover,
html.ct-black-mode a[class*="btn"]:hover,
html.ct-black-mode a[class*="nav"]:hover,
html.ct-black-mode a[href="/"]:hover {
  background: #1d1d22 !important;
  border-color: rgba(203, 182, 134, 0.34) !important;
  color: #ece0c2 !important;
  -webkit-text-fill-color: #ece0c2 !important;
}
html.ct-black-mode a { color: #cbb686 !important; }
html.ct-black-mode [class*="wbw"]:hover, html.ct-black-mode [class*="word"]:hover,
html.ct-black-mode [class*="wbw"].active, html.ct-black-mode [class*="word"].active {
  background: #18181c !important;
  background-color: #18181c !important;
  border-color: rgba(203, 182, 134, 0.30) !important;
  color: #f0e2c2 !important;
}

@media (max-width: 600px) {
  #ctNightToggleBtn { top: 8px; right: 8px; height: 28px; padding: 0 9px; font-size: 0.68rem; gap: 5px; }
  #ctNightToggleBtn svg { width: 12px; height: 12px; }
}
/* CT_NIGHT_OLED_V1_END */
`;

if (fs.existsSync(versetCssFile)) {
  backupOnce(versetCssFile, '.bak-design-v5-11');
  let vcss = fs.readFileSync(versetCssFile, 'utf8');
  vcss = vcss.replace(/\/\* CT_NIGHT_OLED_V1_START \*\/[\s\S]*?\/\* CT_NIGHT_OLED_V1_END \*\//g, '');
  vcss = vcss.trimEnd() + '\n' + versetOledCssV511 + '\n';
  fs.writeFileSync(versetCssFile, vcss, 'utf8');
  console.log('2/3 Mode Noir OLED 100% sans bleu/RGB + fix hitbox Retour appliques dans site/assets/verset.css.');
} else {
  console.warn('2/3 ATTENTION : site/assets/verset.css introuvable.');
}

// =========================================================================
// 3. INCREMENTATION CACHE (_worker.js et sw.js)
// =========================================================================
const nowVer = String(Date.now());
const workerFile = path.join(siteDir, '_worker.js');
const swFile = path.join(siteDir, 'sw.js');

if (fs.existsSync(workerFile)) {
  backupOnce(workerFile, '.bak-design-v5-11');
  let w = fs.readFileSync(workerFile, 'utf8');
  const w2 = w.replace(/\?v=\d+/g, '?v=' + nowVer);
  if (w2 !== w) {
    fs.writeFileSync(workerFile, w2, 'utf8');
    console.log('3a/3 site/_worker.js incremente (?v=' + nowVer + ').');
  }
}

if (fs.existsSync(swFile)) {
  backupOnce(swFile, '.bak-design-v5-11');
  let sw = fs.readFileSync(swFile, 'utf8');
  let sw2 = sw.replace(/\?v=\d+/g, '?v=' + nowVer);
  sw2 = sw2.replace(/(CACHE_NAME\s*=\s*['"][^'"]*?)(?:-v\d+|_v\d+|-\d+)?(['"])/i, '$1-v' + nowVer.slice(-6) + '$2');
  if (sw2 !== sw) {
    fs.writeFileSync(swFile, sw2, 'utf8');
    console.log('3b/3 site/sw.js incremente (cache rafraichi).');
  }
}

console.log('>>> SUCCES : Patch Design V5.11 (OLED 100% zero bleu/RGB + fix hitbox Retour + iPhone) applique !');
