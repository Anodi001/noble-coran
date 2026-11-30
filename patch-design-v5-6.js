const fs = require('fs');
const path = require('path');

const siteDir = path.join('site');
const indexFile = path.join(siteDir, 'index.html');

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

function walkFiles(dir, exts, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'node_modules') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, exts, out);
    } else if (exts.some(e => entry.name.toLowerCase().endsWith(e)) && !entry.name.includes('.bak')) {
      out.push(full);
    }
  }
  return out;
}

// =========================================================================
// 1. CORRECTION GLOBALE DE LA COQUILLE MEDINOISE DANS TOUS LES FICHIERS DE site/
// =========================================================================
const allSiteFiles = walkFiles(siteDir, ['.html', '.js', '.json']);
let typoFilesFixed = 0;

function fixMedinanTypoInText(content) {
  let out = content;
  // Formes directes, multi-lignes, avec balises HTML, entites ou escapes unicode
  out = out.replace(
    /devient(?:\s|&nbsp;|<[^>]+>)+nombreuse(?:\s|&nbsp;|,|;|:|<[^>]+>)*entre(?:\s|&nbsp;|<[^>]+>)+[aà](?:\s|&nbsp;|<[^>]+>)+M(?:é|e|\\u00e9|&eacute;)dine/gi,
    "s'établit à Médine"
  );
  out = out.replace(
    /nombreuse(?:\s|&nbsp;|<[^>]+>)*,(?:\s|&nbsp;|<[^>]+>)*entre(?:\s|&nbsp;|<[^>]+>)+[aà](?:\s|&nbsp;|<[^>]+>)+M(?:é|e|\\u00e9|&eacute;)dine/gi,
    "nombreuse à Médine"
  );
  out = out.replace(
    /,\s*entre\s+[aà]\s+M(?:é|e|\\u00e9|&eacute;)dine/gi,
    " à Médine"
  );
  return out;
}

for (const f of allSiteFiles) {
  const raw = fs.readFileSync(f, 'utf8');
  if (/nombreuse[\s\S]{0,60}entre[\s\S]{0,30}M(?:é|e|\\u00e9|&eacute;)dine/i.test(raw)) {
    const fixed = fixMedinanTypoInText(raw);
    if (fixed !== raw) {
      fs.writeFileSync(f, fixed, 'utf8');
      typoFilesFixed++;
      console.log('1/7 Coquille Medinoise corrigee dans :', f);
    }
  }
}
if (typoFilesFixed === 0) {
  console.log('1/7 Coquille Medinoise non trouvee en clair dans site/ (correctif DOM dynamique renforce actif).');
}

// =========================================================================
// 2. SNIPPET ANTI-FLASH MODE NOIR (OLED) POUR <head>
// =========================================================================
const earlyOledHeadSnippet = `<!-- CT_OLED_EARLY_START -->
<script id="ctOledEarlyScript">(function(){try{if(localStorage.getItem('corantafsir_oled_night')==='1'){document.documentElement.classList.add('ct-black-mode');}}catch(e){}})();</script>
<style id="ctOledEarlyCss">html.ct-black-mode,html.ct-black-mode body{background:#000000!important;background-image:none!important;color:#d4d4d8!important;}</style>
<!-- CT_OLED_EARLY_END -->`;

// =========================================================================
// 3. CSS DESIGN V5.6 + MODE NOIR PUR (OLED) AVEC LOUPE CONSERVEE
// =========================================================================
backupOnce(indexFile, '.bak-design-v5-6');
let html = fs.readFileSync(indexFile, 'utf8');

const cssV56 = `
/* UI_DESIGN_V5_START */
:root {
  --v5-gold: #f2c65e;
  --v5-gold-soft: #f5d88c;
  --v5-gold-bright: #fde68a;
  --v5-cyan: #38bdf8;
  --v5-emerald: #34d399;
  --v5-glass: linear-gradient(155deg, rgba(10, 21, 39, 0.92) 0%, rgba(4, 10, 21, 0.97) 100%);
  --v5-border: rgba(148, 163, 184, 0.16);
  --v5-border-gold: rgba(242, 198, 94, 0.48);
}

html, body {
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.wrapper.interface-layer,
*:has(> #guideGridEl) {
  margin-left: auto !important;
  margin-right: auto !important;
  max-width: 1120px !important;
  width: calc(100% - 32px) !important;
  box-sizing: border-box !important;
  position: relative;
  z-index: 10;
}

header.hero,
header.panneau-opaque-v77,
header:has(#khatmPlannerWidgetV77),
header:has(#appInstallBtnEl) {
  position: relative !important;
  background: transparent !important;
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  border-radius: 20px !important;
  padding: 20px 8px 10px 8px !important;
  margin-bottom: 6px !important;
}
header.hero::before,
header.hero::after,
header.panneau-opaque-v77::before,
header.panneau-opaque-v77::after {
  display: none !important;
  content: none !important;
  border: none !important;
  background: none !important;
}

.hero-ornament-top {
  color: var(--v5-gold-soft) !important;
  -webkit-text-fill-color: var(--v5-gold-soft) !important;
  text-shadow: 0 2px 10px rgba(2, 6, 15, 0.98), 0 0 22px rgba(2, 6, 15, 0.92), 0 0 24px rgba(242, 198, 94, 0.34) !important;
}
#heroTitleEl {
  filter:
    drop-shadow(0 2px 6px rgba(2, 6, 15, 0.98))
    drop-shadow(0 0 18px rgba(2, 6, 15, 0.96))
    drop-shadow(0 0 34px rgba(2, 8, 20, 0.88)) !important;
}
.hero-glow-line {
  background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.55), rgba(242, 198, 94, 0.90), rgba(52, 211, 153, 0.55), transparent) !important;
  height: 1px !important;
  opacity: 0.88 !important;
}

@media (min-width: 769px) {
  .hero-bottom-bar:has(#appInstallBtnEl),
  div:has(> #appInstallBtnEl),
  #appInstallBtnEl {
    display: none !important;
  }
}

.lang-switcher-group,
:has(> [data-lang]) {
  background: rgba(7, 16, 30, 0.82) !important;
  border: 1px solid rgba(148, 163, 184, 0.18) !important;
  backdrop-filter: blur(14px) !important;
  -webkit-backdrop-filter: blur(14px) !important;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.07) !important;
  padding: 4px !important;
  user-select: none !important;
}
.lang-switcher-group > button > span:first-child:not(:only-child),
:has(> [data-lang]) > button > span:first-child:not(:only-child),
:has(> [data-lang]) > a > span:first-child:not(:only-child) {
  display: none !important;
}
.lang-switcher-group > button,
:has(> [data-lang]) > button,
:has(> [data-lang]) > a {
  padding: 5px 11px !important;
  min-height: 30px !important;
  font-size: 0.74rem !important;
  font-weight: 700 !important;
  letter-spacing: 0.06em !important;
  color: #94a3b8 !important;
  border-radius: 999px !important;
  transition: all 0.2s ease !important;
}
.lang-switcher-group > button:hover,
:has(> [data-lang]) > button:hover,
:has(> [data-lang]) > a:hover {
  color: #f8fafc !important;
  background: rgba(255, 255, 255, 0.06) !important;
}
.lang-switcher-group > button.active,
.lang-switcher-group > button.active-ext-v77,
:has(> [data-lang]) > button.active,
:has(> [data-lang]) > button.active-ext-v77 {
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.28), rgba(14, 165, 233, 0.34)) !important;
  border: 1px solid rgba(56, 189, 248, 0.55) !important;
  color: #ffffff !important;
  box-shadow: 0 0 14px rgba(56, 189, 248, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.22) !important;
}

/* CARTE KHATM V5.6 */
#khatmPlannerWidgetV77 {
  max-width: 800px !important;
  min-height: 234px !important;
  margin: 18px auto 6px auto !important;
  padding: 0 !important;
  border: none !important;
  background: transparent !important;
  text-align: left !important;
  user-select: none !important;
}
.kv5-card {
  position: relative;
  overflow: hidden;
  border-radius: 22px;
  padding: 20px 24px;
  background:
    radial-gradient(ellipse 65% 90% at 8% 0%, rgba(56, 189, 248, 0.14) 0%, transparent 62%),
    radial-gradient(ellipse 52% 85% at 96% 100%, rgba(242, 198, 94, 0.12) 0%, transparent 60%),
    linear-gradient(160deg, rgba(10, 22, 40, 0.93) 0%, rgba(4, 10, 21, 0.97) 100%);
  border: 1px solid rgba(242, 198, 94, 0.24);
  box-shadow:
    0 20px 48px rgba(0, 0, 0, 0.56),
    0 0 0 1px rgba(255, 255, 255, 0.03) inset,
    0 1px 0 rgba(255, 255, 255, 0.12) inset;
  backdrop-filter: blur(18px) saturate(135%);
  -webkit-backdrop-filter: blur(18px) saturate(135%);
}
.kv5-card[dir="rtl"] {
  text-align: right;
}
.kv5-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 10%;
  right: 10%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.6), rgba(242, 198, 94, 0.92), rgba(52, 211, 153, 0.6), transparent);
  pointer-events: none;
}
.kv5-top { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 16px; }
.kv5-plan-btn {
  display: inline-flex; align-items: center; gap: 8px;
  background: linear-gradient(135deg, rgba(242, 198, 94, 0.17), rgba(56, 189, 248, 0.09));
  border: 1px solid rgba(242, 198, 94, 0.54);
  color: #f8e5b0; padding: 6px 13px; border-radius: 999px;
  font-size: 0.75rem; font-weight: 700; cursor: pointer;
  box-shadow: 0 4px 16px rgba(242, 198, 94, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.14);
  transition: all 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}
.kv5-plan-btn .kv5-gear { width: 14px; height: 14px; color: var(--v5-gold-bright); flex-shrink: 0; transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1); }
.kv5-plan-btn .kv5-plan-cta { color: var(--v5-gold-bright); letter-spacing: 0.01em; }
.kv5-plan-btn .kv5-plan-sep { opacity: 0.45; }
.kv5-plan-btn .kv5-plan-sum { color: #e2e8f0; font-weight: 600; }
.kv5-plan-btn .kv5-chev { width: 13px; height: 13px; color: var(--v5-gold); flex-shrink: 0; transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1); }
.kv5-plan-btn:hover { transform: translateY(-1px); background: linear-gradient(135deg, rgba(242, 198, 94, 0.26), rgba(56, 189, 248, 0.14)); border-color: rgba(253, 230, 138, 0.85); color: #ffffff; box-shadow: 0 6px 20px rgba(242, 198, 94, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.22); }
.kv5-plan-btn.open { background: linear-gradient(135deg, rgba(242, 198, 94, 0.22), rgba(14, 165, 233, 0.16)); border-color: rgba(242, 198, 94, 0.70); color: #ffffff; }
.kv5-plan-btn.open .kv5-gear { transform: rotate(65deg); }
.kv5-plan-btn.open .kv5-chev { transform: rotate(180deg); }
.kv5-meta { display: inline-flex; align-items: center; gap: 8px; font-size: 0.75rem; font-variant-numeric: tabular-nums; color: #94a3b8; font-weight: 500; }
.kv5-meta-pct { color: var(--v5-gold); font-weight: 700; background: rgba(242, 198, 94, 0.12); border: 1px solid rgba(242, 198, 94, 0.32); padding: 2px 8px; border-radius: 999px; }
.kv5-main { display: flex; align-items: center; justify-content: space-between; gap: 24px; }
.kv5-info { flex: 1; min-width: 0; }
.kv5-kicker { display: inline-flex; align-items: center; gap: 6px; font-size: 0.67rem; font-weight: 700; letter-spacing: 0.11em; text-transform: uppercase; color: var(--v5-gold); margin-bottom: 5px; opacity: 0.94; }
.kv5-kicker-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--v5-emerald); box-shadow: 0 0 8px rgba(52, 211, 153, 0.9); }
.kv5-title-row { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; min-height: 36px; margin-bottom: 6px; }
.kv5-surah { font-size: 1.46rem; font-weight: 800; color: #ffffff; letter-spacing: -0.02em; line-height: 1.15; text-shadow: 0 2px 14px rgba(56, 189, 248, 0.20); }
.kv5-badge { background: linear-gradient(135deg, rgba(242, 198, 94, 0.20), rgba(56, 189, 248, 0.14)); border: 1px solid rgba(242, 198, 94, 0.46); color: var(--v5-gold-soft); padding: 3px 10px; border-radius: 999px; font-size: 0.78rem; font-weight: 700; font-variant-numeric: tabular-nums; }
.kv5-goal { font-size: 0.84rem; color: #94a3b8; margin-bottom: 14px; }
.kv5-goal strong { color: #e2e8f0; font-weight: 600; }
.kv5-track { width: 100%; height: 7px; background: rgba(2, 8, 18, 0.88); border-radius: 999px; overflow: hidden; border: 1px solid rgba(255, 255, 255, 0.08); box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.7); }
.kv5-fill { height: 100%; border-radius: 999px; background: linear-gradient(90deg, #0ea5e9 0%, #2dd4bf 52%, #f2c65e 100%); box-shadow: 0 0 14px rgba(45, 212, 191, 0.55); transition: width 0.50s cubic-bezier(0.22, 1, 0.36, 1); }
.kv5-acts { display: flex; flex-direction: column; gap: 10px; flex-shrink: 0; min-width: 228px; }
.kv5-pri {
  position: relative; display: inline-flex; align-items: center; justify-content: center; gap: 9px;
  min-height: 46px; padding: 0 20px; border-radius: 13px;
  background: linear-gradient(135deg, #34d399 0%, #0ea5e9 100%); color: #03131d !important;
  font-size: 0.88rem; font-weight: 800; font-variant-numeric: tabular-nums; letter-spacing: -0.01em;
  text-decoration: none !important; border: none; cursor: pointer;
  box-shadow: 0 10px 26px rgba(14, 165, 233, 0.34), 0 1px 0 rgba(255, 255, 255, 0.44) inset;
  transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.18s ease, filter 0.18s ease;
}
.kv5-pri:hover { transform: translateY(-2px); filter: brightness(1.07); box-shadow: 0 14px 32px rgba(16, 185, 129, 0.40), 0 1px 0 rgba(255, 255, 255, 0.55) inset; }
.kv5-pri:active { transform: translateY(0) scale(0.99); }
.kv5-sec {
  display: inline-flex; align-items: center; justify-content: center; gap: 7px;
  min-height: 40px; padding: 0 15px; border-radius: 12px;
  background: rgba(255, 255, 255, 0.04); border: 1px solid rgba(148, 163, 184, 0.22);
  color: #e2e8f0 !important; font-size: 0.79rem; font-weight: 600; font-variant-numeric: tabular-nums;
  cursor: pointer; transition: all 0.2s ease;
}
.kv5-sec:hover { background: rgba(242, 198, 94, 0.11); border-color: rgba(242, 198, 94, 0.48); color: #ffffff !important; }
.kv5-sec.is-done { background: rgba(16, 185, 129, 0.24) !important; border-color: rgba(52, 211, 153, 0.75) !important; color: #6ee7b7 !important; box-shadow: 0 0 16px rgba(16, 185, 129, 0.28); }
.kv5-drawer { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease, margin-top 0.24s ease; margin-top: 0; }
.kv5-drawer.open { grid-template-rows: 1fr; opacity: 1; margin-top: 15px; }
.kv5-drawer-inner { overflow: hidden; }
.kv5-set { display: flex; flex-wrap: nowrap; align-items: center; justify-content: space-between; gap: 8px; padding: 10px 12px; border-radius: 13px; background: rgba(2, 8, 18, 0.48); border: 1px solid rgba(242, 198, 94, 0.18); box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04); }
.kv5-setl { display: flex; flex: 1 1 auto; min-width: 0; flex-wrap: nowrap; gap: 8px; align-items: center; }
#khatmPlannerWidgetV77 select {
  color-scheme: dark !important; background-color: rgba(8, 19, 36, 0.96) !important;
  border: 1px solid rgba(148, 163, 184, 0.28) !important; border-radius: 10px !important;
  height: 36px !important; color: #f1f5f9 !important; font-size: 0.77rem !important; font-weight: 500 !important;
  padding: 0 26px 0 10px !important; flex: 1 1 0 !important; min-width: 0 !important; max-width: 215px !important;
  overflow: hidden !important; text-overflow: ellipsis !important; white-space: nowrap !important; cursor: pointer !important;
  transition: border-color 0.18s ease, box-shadow 0.18s ease !important;
}
#khatmPlannerWidgetV77 select:hover,
#khatmPlannerWidgetV77 select:focus { border-color: rgba(242, 198, 94, 0.65) !important; box-shadow: 0 0 0 2px rgba(242, 198, 94, 0.16) !important; }
.kv5-rst {
  flex-shrink: 0; white-space: nowrap; height: 36px;
  background: rgba(239, 68, 68, 0.08); border: 1px solid rgba(248, 113, 113, 0.30); color: #fca5a5;
  padding: 0 13px; border-radius: 10px; font-size: 0.75rem; font-weight: 600; cursor: pointer; transition: all 0.18s ease;
}
.kv5-rst:hover { background: rgba(239, 68, 68, 0.24); border-color: rgba(248, 113, 113, 0.65); color: #ffffff; }

/* ACCORDEON MECQUOISE / MEDINOISE */
.ui-v4-guide-toggle-wrap { display: flex; justify-content: center; margin: 10px auto 12px auto; }
.ui-v4-guide-toggle {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(9, 20, 38, 0.78); border: 1px solid rgba(148, 163, 184, 0.20); color: #cbd5e1;
  padding: 7px 16px; border-radius: 999px; font-size: 0.77rem; font-weight: 600;
  cursor: pointer; user-select: none; backdrop-filter: blur(10px); transition: all 0.2s ease;
}
.ui-v4-guide-toggle:hover,
.ui-v4-guide-toggle.is-open { background: rgba(242, 198, 94, 0.11); border-color: rgba(242, 198, 94, 0.44); color: var(--v5-gold-soft); }
.ui-v4-guide-toggle .ui-v4-chev { display: inline-block; font-size: 0.74rem; color: var(--v5-gold); transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1); }
.ui-v4-guide-toggle.is-open .ui-v4-chev { transform: rotate(180deg); }
#guideGridEl {
  max-height: 0 !important; opacity: 0 !important; overflow: hidden !important;
  margin-top: 0 !important; margin-bottom: 0 !important; padding-top: 0 !important; padding-bottom: 0 !important;
  transform: translateY(-6px); pointer-events: none;
  transition: max-height 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.20s ease, transform 0.24s ease, margin 0.24s ease !important;
}
#guideGridEl.ui-v4-open { max-height: 520px !important; opacity: 1 !important; margin-top: 4px !important; margin-bottom: 16px !important; transform: translateY(0); pointer-events: auto; }
#guideGridEl .guide-box { background: var(--v5-glass) !important; border: 1px solid var(--v5-border) !important; border-radius: 18px !important; padding: 14px 18px !important; box-shadow: 0 12px 30px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important; backdrop-filter: blur(14px) !important; }

/* DOCK D'ONGLETS + BARRE DE RECHERCHE */
.controls {
  display: flex !important; flex-wrap: wrap !important; justify-content: center !important; align-items: center !important;
  width: fit-content !important; max-width: 100% !important; margin: 10px auto 16px auto !important; padding: 5px !important; gap: 6px !important;
  border-radius: 16px !important; background: rgba(7, 17, 32, 0.85) !important; border: 1px solid rgba(148, 163, 184, 0.18) !important;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.06) !important; backdrop-filter: blur(14px) !important; user-select: none !important;
}
.controls .sort-btn { background: transparent !important; border: 1px solid transparent !important; border-radius: 12px !important; color: #94a3b8 !important; font-size: 0.80rem !important; font-weight: 600 !important; padding: 9px 15px !important; box-shadow: none !important; transition: all 0.2s cubic-bezier(0.22, 1, 0.36, 1) !important; }
.controls .sort-btn:hover { color: #f8fafc !important; background: rgba(255, 255, 255, 0.06) !important; transform: none !important; }
.controls .sort-btn.active { background: linear-gradient(135deg, rgba(14, 165, 233, 0.26), rgba(16, 185, 129, 0.18)) !important; border: 1px solid rgba(56, 189, 248, 0.48) !important; color: #ffffff !important; box-shadow: 0 4px 16px rgba(14, 165, 233, 0.20), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important; }
.controls .sort-btn.miracle-tab-btn { color: #e6d5a8 !important; }
.controls .sort-btn.miracle-tab-btn:hover,
.controls .sort-btn.miracle-tab-btn.active { background: linear-gradient(135deg, rgba(242, 198, 94, 0.22), rgba(217, 119, 6, 0.14)) !important; border: 1px solid rgba(242, 198, 94, 0.55) !important; color: var(--v5-gold-soft) !important; box-shadow: 0 4px 16px rgba(242, 198, 94, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.16) !important; }

#searchInput.search-box {
  display: block !important; width: 100% !important; max-width: 800px !important; margin: 0 auto 24px auto !important;
  min-height: 48px !important; padding: 0 18px 0 46px !important; border-radius: 15px !important; color: #f8fafc !important; font-size: 0.88rem !important;
  background-color: rgba(7, 16, 30, 0.90) !important;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%23f2c65e' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cline x1='21' y1='21' x2='16.65' y2='16.65'/%3E%3C/svg%3E") !important;
  background-repeat: no-repeat !important; background-position: 16px center !important; background-size: 17px 17px !important;
  border: 1px solid rgba(148, 163, 184, 0.22) !important; box-shadow: 0 10px 26px rgba(0, 0, 0, 0.34), inset 0 2px 6px rgba(0, 0, 0, 0.35) !important;
  backdrop-filter: blur(12px) !important; box-sizing: border-box !important; transition: all 0.2s ease !important;
}
#searchInput.search-box::placeholder { color: #7c8ea6 !important; }
#searchInput.search-box:hover { border-color: rgba(242, 198, 94, 0.38) !important; }
#searchInput.search-box:focus { border-color: rgba(242, 198, 94, 0.68) !important; background-color: rgba(9, 21, 38, 0.96) !important; box-shadow: 0 0 0 3px rgba(242, 198, 94, 0.14), 0 12px 30px rgba(0, 0, 0, 0.45) !important; outline: none !important; }

/* GRILLE DES SOURATES */
#grid { gap: 14px !important; }
#grid > * {
  position: relative !important; min-height: 96px !important; padding: 14px 16px !important; border-radius: 18px !important;
  background: var(--v5-glass) !important; border: 1px solid var(--v5-border) !important;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
  backdrop-filter: blur(12px) !important; -webkit-backdrop-filter: blur(12px) !important;
  user-select: none !important; -webkit-user-select: none !important;
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.22s ease, box-shadow 0.22s ease, background 0.22s ease !important;
}
#grid > *[class*="miracle"] {
  background: radial-gradient(ellipse 60% 80% at 100% 0%, rgba(242, 198, 94, 0.10) 0%, transparent 65%), var(--v5-glass) !important;
  border: 1px solid rgba(242, 198, 94, 0.24) !important;
  box-shadow: 0 8px 22px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(242, 198, 94, 0.14) !important;
}
#grid > *:hover {
  transform: translateY(-3px) !important; border-color: var(--v5-border-gold) !important;
  background: radial-gradient(ellipse 75% 90% at 100% 0%, rgba(242, 198, 94, 0.13) 0%, transparent 65%), linear-gradient(155deg, rgba(14, 30, 54, 0.96) 0%, rgba(6, 15, 30, 0.98) 100%) !important;
  box-shadow: 0 16px 34px rgba(0, 0, 0, 0.54), 0 0 24px rgba(242, 198, 94, 0.11), inset 0 1px 0 rgba(255, 255, 255, 0.15) !important;
}
#grid > * > :first-child,
#grid > *:hover > :first-child { background: transparent !important; background-image: none !important; border: none !important; outline: none !important; box-shadow: none !important; border-radius: 0 !important; min-width: 0 !important; }
#grid > * > :first-child > :first-child {
  background: linear-gradient(145deg, rgba(56, 189, 248, 0.16), rgba(10, 22, 42, 0.92)) !important;
  border: 1px solid rgba(56, 189, 248, 0.30) !important; border-radius: 12px !important; color: #7dd3fc !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10) !important; flex-shrink: 0 !important; transition: all 0.22s ease !important;
}
#grid > *:hover > :first-child > :first-child {
  background: linear-gradient(145deg, rgba(242, 198, 94, 0.25), rgba(14, 165, 233, 0.18)) !important;
  border-color: rgba(242, 198, 94, 0.65) !important; color: var(--v5-gold-bright) !important; box-shadow: 0 0 14px rgba(242, 198, 94, 0.24) !important;
}
#grid > * > :first-child > :last-child { min-width: 0 !important; overflow: hidden !important; }
#grid > * > :first-child > :last-child > :first-child { font-size: 0.89rem !important; line-height: 1.28 !important; white-space: nowrap !important; overflow: hidden !important; text-overflow: ellipsis !important; }

#grid > * [class*="meta"],
#grid > * [class*="sub"],
#grid > * [class*="badges"],
#grid > * div:has(> .revelation-pill) { display: flex !important; flex-wrap: nowrap !important; align-items: center !important; gap: 5px !important; white-space: nowrap !important; }
#grid > * .revelation-pill { font-size: 0.58rem !important; padding: 2px 6px !important; letter-spacing: 0.03em !important; white-space: nowrap !important; flex-shrink: 0 !important; }
#grid > * .revelation-pill.miracle-pill,
#grid > * [class*="miracle"]:not(#grid > *) {
  font-size: 0.56rem !important; padding: 2px 6px !important; border-radius: 999px !important; white-space: nowrap !important; flex-shrink: 0 !important;
  border: 1px solid rgba(242, 198, 94, 0.44) !important; background: rgba(242, 198, 94, 0.10) !important;
  color: var(--v5-gold) !important; -webkit-text-fill-color: var(--v5-gold) !important; box-shadow: none !important;
}

/* =========================================================
   BOUTON & THEME MODE NOIR PUR (OLED — CONFORT NOCTURNE)
   ========================================================= */
#ctNightToggleBtn {
  position: fixed;
  top: 14px;
  right: 16px;
  z-index: 99999;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  height: 36px;
  padding: 0 13px;
  border-radius: 999px;
  background: rgba(7, 16, 30, 0.86);
  border: 1px solid rgba(242, 198, 94, 0.36);
  color: #e2e8f0;
  font-family: inherit;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  cursor: pointer;
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.42);
  transition: all 0.2s ease;
  user-select: none;
}
#ctNightToggleBtn:hover {
  border-color: rgba(242, 198, 94, 0.75);
  color: #fde68a;
  transform: translateY(-1px);
}
#ctNightToggleBtn svg {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  color: #f2c65e;
}

/* ETAT ACTIF : MODE NOIR PUR (#000000 OLED, ZERO DISTRACTION) */
html.ct-black-mode,
html.ct-black-mode body {
  background: #000000 !important;
  background-color: #000000 !important;
  background-image: none !important;
  color: #d4d4d8 !important;
}

html.ct-black-mode [data-ct-oled-hidden="1"],
html.ct-black-mode .moon-white-core,
html.ct-black-mode .hero-glow-line,
html.ct-black-mode [class*="flat-earth"]:not(.interface-layer):not(#ctNightToggleBtn),
html.ct-black-mode [class*="starfield"],
html.ct-black-mode [class*="stars-bg"],
html.ct-black-mode [class*="sky-layer"],
html.ct-black-mode [class*="cosmic"],
html.ct-black-mode [class*="nebula"],
html.ct-black-mode [class*="aurora"],
html.ct-black-mode .sun,
html.ct-black-mode .moon,
html.ct-black-mode .stars {
  display: none !important;
  opacity: 0 !important;
  visibility: hidden !important;
  animation: none !important;
}

html.ct-black-mode #ctNightToggleBtn {
  background: #0d0d0f !important;
  border: 1px solid rgba(255, 255, 255, 0.14) !important;
  color: #a1a1aa !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
}
html.ct-black-mode #ctNightToggleBtn svg { color: #cbb686 !important; }
html.ct-black-mode #ctNightToggleBtn:hover { border-color: rgba(255, 255, 255, 0.28) !important; color: #e4e4e7 !important; }

html.ct-black-mode .hero-ornament-top {
  color: #cbb686 !important;
  -webkit-text-fill-color: #cbb686 !important;
  text-shadow: none !important;
}
html.ct-black-mode #heroTitleEl,
html.ct-black-mode h1,
html.ct-black-mode h2,
html.ct-black-mode h3 {
  color: #dcdce0 !important;
  -webkit-text-fill-color: #dcdce0 !important;
  text-shadow: none !important;
  filter: none !important;
}

/* Barre de langues, Dock, Accordeon en noir mat (sans ecraser background-image de #searchInput) */
html.ct-black-mode .lang-switcher-group,
html.ct-black-mode :has(> [data-lang]),
html.ct-black-mode .controls,
html.ct-black-mode .ui-v4-guide-toggle,
html.ct-black-mode #guideGridEl .guide-box {
  background: #0a0a0c !important;
  background-color: #0a0a0c !important;
  border: 1px solid rgba(255, 255, 255, 0.09) !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}

/* CORRECTIF V5.6 : Barre de recherche en mode noir AVEC loupe sable visible */
html.ct-black-mode #searchInput.search-box {
  background-color: #0a0a0c !important;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%239a875d' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cline x1='21' y1='21' x2='16.65' y2='16.65'/%3E%3C/svg%3E") !important;
  background-repeat: no-repeat !important;
  background-position: 16px center !important;
  background-size: 17px 17px !important;
  border: 1px solid rgba(255, 255, 255, 0.10) !important;
  color: #e4e4e7 !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
html.ct-black-mode #searchInput.search-box:focus {
  border-color: rgba(203, 182, 134, 0.42) !important;
  background-color: #0f0f12 !important;
}

html.ct-black-mode .lang-switcher-group > button.active,
html.ct-black-mode .lang-switcher-group > button.active-ext-v77,
html.ct-black-mode :has(> [data-lang]) > button.active,
html.ct-black-mode :has(> [data-lang]) > button.active-ext-v77,
html.ct-black-mode .controls .sort-btn.active,
html.ct-black-mode .controls .sort-btn.miracle-tab-btn.active {
  background: #1a1a1f !important;
  border: 1px solid rgba(255, 255, 255, 0.22) !important;
  color: #e4e4e7 !important;
  box-shadow: none !important;
}

/* Carte Khatm en noir pur mat */
html.ct-black-mode .kv5-card {
  background: #09090b !important;
  border: 1px solid rgba(255, 255, 255, 0.10) !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
html.ct-black-mode .kv5-card::before { display: none !important; }
html.ct-black-mode .kv5-plan-btn {
  background: #121215 !important;
  border: 1px solid rgba(255, 255, 255, 0.14) !important;
  color: #c8c8d0 !important;
  box-shadow: none !important;
}
html.ct-black-mode .kv5-plan-btn .kv5-plan-cta,
html.ct-black-mode .kv5-plan-btn .kv5-gear,
html.ct-black-mode .kv5-plan-btn .kv5-chev,
html.ct-black-mode .kv5-kicker,
html.ct-black-mode .kv5-meta-pct,
html.ct-black-mode .kv5-badge {
  color: #cbb686 !important;
  border-color: rgba(203, 182, 134, 0.25) !important;
  background: rgba(203, 182, 134, 0.08) !important;
}
html.ct-black-mode .kv5-kicker { background: transparent !important; border: none !important; }
html.ct-black-mode .kv5-kicker-dot { background: #529b7a !important; box-shadow: none !important; }
html.ct-black-mode .kv5-surah { color: #e4e4e7 !important; text-shadow: none !important; }
html.ct-black-mode .kv5-goal { color: #8e8e98 !important; }
html.ct-black-mode .kv5-goal strong { color: #c4c4cc !important; }
html.ct-black-mode .kv5-track { background: #141417 !important; border-color: rgba(255, 255, 255, 0.06) !important; box-shadow: none !important; }
html.ct-black-mode .kv5-fill { background: linear-gradient(90deg, #3b6f75 0%, #9a875d 100%) !important; box-shadow: none !important; }
html.ct-black-mode .kv5-pri {
  background: #183630 !important;
  border: 1px solid #2b5c52 !important;
  color: #d6efe9 !important;
  box-shadow: none !important;
}
html.ct-black-mode .kv5-pri:hover { background: #1f453e !important; filter: none !important; }
html.ct-black-mode .kv5-sec {
  background: #111114 !important;
  border: 1px solid rgba(255, 255, 255, 0.12) !important;
  color: #c4c4cc !important;
}
html.ct-black-mode .kv5-set {
  background: #050506 !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
}
html.ct-black-mode #khatmPlannerWidgetV77 select {
  background-color: #111114 !important;
  border-color: rgba(255, 255, 255, 0.14) !important;
  color: #d4d4d8 !important;
}
html.ct-black-mode .kv5-rst {
  background: #160c0c !important;
  border-color: rgba(248, 113, 113, 0.22) !important;
  color: #cf8a8a !important;
}

/* Cartes de la grille en noir OLED ultra-reposant */
html.ct-black-mode #grid > *,
html.ct-black-mode #grid > *[class*="miracle"] {
  background: #09090b !important;
  background-image: none !important;
  border: 1px solid rgba(255, 255, 255, 0.08) !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
html.ct-black-mode #grid > *:hover {
  background: #111114 !important;
  background-image: none !important;
  border-color: rgba(203, 182, 134, 0.34) !important;
  box-shadow: none !important;
}
html.ct-black-mode #grid > * > :first-child > :first-child {
  background: #121215 !important;
  border: 1px solid rgba(255, 255, 255, 0.10) !important;
  color: #a1a1aa !important;
  box-shadow: none !important;
}
html.ct-black-mode #grid > *:hover > :first-child > :first-child {
  background: #18181c !important;
  border-color: rgba(203, 182, 134, 0.40) !important;
  color: #d9c89e !important;
  box-shadow: none !important;
}
html.ct-black-mode #grid > * > :first-child > :last-child > :first-child {
  color: #d4d4d8 !important;
}
html.ct-black-mode #grid .revelation-pill {
  background: #131316 !important;
  border-color: rgba(255, 255, 255, 0.12) !important;
  color: #9a9aa4 !important;
  -webkit-text-fill-color: #9a9aa4 !important;
}

@media (max-width: 719px) {
  #ctNightToggleBtn {
    top: 10px;
    right: 10px;
    height: 34px;
    padding: 0 10px;
    font-size: 0.72rem;
  }
  #khatmPlannerWidgetV77 { min-height: 235px !important; }
  .kv5-card { padding: 17px 16px; border-radius: 18px; }
  .kv5-top { flex-direction: column; align-items: flex-start; gap: 10px; }
  .kv5-plan-btn { width: 100%; justify-content: space-between; padding: 8px 13px; }
  .kv5-main { flex-direction: column; align-items: stretch; gap: 16px; }
  .kv5-surah { font-size: 1.32rem; }
  .kv5-acts { width: 100%; min-width: 0; }
  .kv5-pri { width: 100%; min-height: 48px; }
  .kv5-sec { width: 100%; min-height: 42px; }
  .kv5-set { flex-wrap: wrap; padding: 10px; }
  .kv5-setl { flex-wrap: wrap; width: 100%; }
  #khatmPlannerWidgetV77 select { flex: 1 1 100% !important; max-width: 100% !important; width: 100% !important; }
  .kv5-rst { width: 100%; }
  .controls { border-radius: 14px !important; width: 100% !important; }
  .controls .sort-btn { flex: 1 1 calc(50% - 6px); text-align: center; padding: 8px 10px !important; font-size: 0.75rem !important; }
}
/* UI_DESIGN_V5_END */
`;

// Nettoyer les anciens blocs CSS et scripts injectes
html = html.replace(/<!-- CT_OLED_EARLY_START -->[\s\S]*?<!-- CT_OLED_EARLY_END -->/g, '');
html = html.replace(/<style id="ctDesignV55Style">[\s\S]*?<\/style>/g, '');
html = html.replace(/<style id="ctDesignV56Style">[\s\S]*?<\/style>/g, '');
html = html.replace(/<style id="ctV56Overrides">[\s\S]*?<\/style>/g, '');
html = html.replace(/\/\* UI_CLEAN_V4_START \*\/[\s\S]*?\/\* UI_CLEAN_V4_END \*\//g, '');
html = html.replace(/\/\* UI_DESIGN_V5_START \*\/[\s\S]*?\/\* UI_DESIGN_V5_END \*\//g, '');
html = html.replace(/\/\* UI_V52_MIRACLE_SHORT_START \*\/[\s\S]*?\/\* UI_V52_MIRACLE_SHORT_END \*\//g, '');
html = html.replace(/<!-- CT_V55_SCRIPT_START -->[\s\S]*?<!-- CT_V55_SCRIPT_END -->/g, '');
html = html.replace(/<!-- CT_V56_SCRIPT_START -->[\s\S]*?<!-- CT_V56_SCRIPT_END -->/g, '');

// Injecter anti-flash + CSS V5.6 dans <head>
const headOpenMatch = html.match(/<head[^>]*>/i);
if (headOpenMatch) {
  const insPos = headOpenMatch.index + headOpenMatch[0].length;
  html = html.slice(0, insPos) + '\n' + earlyOledHeadSnippet + '\n' + html.slice(insPos);
}
const headCloseIdx = html.indexOf('</head>');
if (headCloseIdx !== -1) {
  html = html.slice(0, headCloseIdx) + '\n<style id="ctDesignV56Style">\n' + cssV56 + '\n</style>\n' + html.slice(headCloseIdx);
  console.log('2/7 CSS Design V5.6 + Mode Noir OLED (avec loupe sable) injectes dans <head>.');
}

// =========================================================================
// 4. TRADUCTION ARABE COMPLETE (+ ES) DU WIDGET KHATM
// =========================================================================
const khatmDictMarker = 'termine: "🎉 Khatm Completed!"';
const idxEnTermine = html.indexOf(khatmDictMarker);
if (idxEnTermine !== -1) {
  const idxEnBlockEnd = html.indexOf('},', idxEnTermine);
  if (idxEnBlockEnd !== -1) {
    const nextSnippet = html.slice(idxEnBlockEnd, idxEnBlockEnd + 700);
    if (!/\bar\s*:\s*\{/.test(nextSnippet)) {
      const arBlock = '},\n    ar: {\n' +
        '      m1: "1 شهر (208 آية/يوم)", m4: "4 أشهر (52 آية/يوم)", m6: "6 أشهر (35 آية/يوم)", m12: "12 شهراً (18 آية/يوم)",\n' +
        '      ordRev: "ترتيب النزول",\n' +
        '      ordAsc: "تصاعدي (1-114)",\n' +
        '      ordDesc: "تنازلي (114-1)",\n' +
        '      jours: "يوم متبقٍ",\n' +
        '      termine: "تمّت الختمة!",\n' +
        '      objJour: "هدف اليوم:",\n' +
        '      reprendre: "متابعة القراءة",\n' +
        '      validerEtape: "تأكيد الورد",\n' +
        '      memoriserIci: "حفظ الموضع",\n' +
        '      sourateSuiv: "التالي:",\n' +
        '      reset: "↺"\n' +
        '    },';
      html = html.slice(0, idxEnBlockEnd) + arBlock + html.slice(idxEnBlockEnd + 2);
      console.log('3a/7 Traduction arabe (ar) ajoutee au dictionnaire Khatm.');
    }
  }
}

const anchorSelMonths = '    var selMonths = widget.querySelector("select[data-khatm-sel=\'months\']");';
const posSel = html.indexOf(anchorSelMonths);
let iStart = -1;

if (posSel !== -1) {
  const anchorEndStatut = "+ ' ' + t.jours);";
  const posStatut = html.lastIndexOf(anchorEndStatut, posSel);
  if (posStatut !== -1) {
    iStart = posStatut + anchorEndStatut.length;
  } else {
    const posStrip = html.lastIndexOf('    var _stripEmo =', posSel);
    const posInner = html.lastIndexOf('    widget.innerHTML =', posSel);
    iStart = posStrip !== -1 ? posStrip : posInner;
  }
}

if (iStart !== -1 && posSel !== -1) {
  const newKhatmJs = `
    var _stripEmo = function(s){
      return String(s || '')
        .replace(/[\\uD800-\\uDBFF][\\uDC00-\\uDFFF]/g, '')
        .replace(/[\\u2600-\\u27BF\\uFE0F]/g, '')
        .replace(/^[:\\s]+/, '')
        .trim();
    };
    var _cleanOrder = function(s){
      return _stripEmo(s)
        .replace(/^(Ordre|Order|Orden|Reihenfolge|Ordine|Urutan|Порядок)\\s*[:：]\\s*/i, '')
        .trim();
    };
    var _cleanOpts = function(hOpt){
      var res = String(hOpt || '')
        .replace(/[\\uD800-\\uDBFF][\\uDC00-\\uDFFF]/g, '')
        .replace(/[\\u2600-\\u27BF\\uFE0F]/g, '')
        .replace(/>\\s+/g, '>');
      if (lang === 'es') {
        res = res
          .replace(/\\b1\\s+Mois\\b/g, '1 Mes')
          .replace(/\\b(\\d+)\\s+Mois\\b/g, '$1 Meses')
          .replace(/v\\.?\\/j\\b/g, 'v./d');
      } else if (lang === 'ar') {
        res = res
          .replace(/\\b1\\s+Mois\\b/g, '1 شهر')
          .replace(/\\b2\\s+Mois\\b/g, 'شهران')
          .replace(/\\b(1[12])\\s+Mois\\b/g, '$1 شهراً')
          .replace(/\\b(\\d+)\\s+Mois\\b/g, '$1 أشهر')
          .replace(/v\\.?\\/j\\b/g, 'آية/يوم');
      }
      return res;
    };
    var _tEs = {
      ordRev: 'Revelación',
      ordAsc: 'Ascendente (1➔114)',
      ordDesc: 'Descendente (114➔1)',
      jours: 'd. restantes',
      termine: '¡Khatm completado!',
      objJour: 'Objetivo del día :',
      reprendre: 'Reanudar',
      validerEtape: 'Validar etapa',
      reset: 'Reiniciar'
    };
    var _tAr = {
      ordRev: 'ترتيب النزول',
      ordAsc: 'تصاعدي (1-114)',
      ordDesc: 'تنازلي (114-1)',
      jours: 'يوم متبقٍ',
      termine: 'تمّت الختمة!',
      objJour: 'هدف اليوم:',
      reprendre: 'متابعة القراءة',
      validerEtape: 'تأكيد الورد',
      reset: 'إعادة الضبط'
    };
    var _useEsFallback = (lang === 'es' && (!t || !t.validerEtape || /Valider/i.test(t.validerEtape)));
    var _useArFallback = (lang === 'ar' && (!t || !t.validerEtape || /Valider|Validate/i.test(t.validerEtape)));
    var _pickT = function(key){
      if (_useEsFallback) return _tEs[key];
      if (_useArFallback) return _tAr[key];
      return t[key];
    };
    var _ordRaw = ord === 'revelation'
      ? _pickT('ordRev')
      : (ord === 'decroissant' ? _pickT('ordDesc') : _pickT('ordAsc'));
    var _ordLbl = _cleanOrder(_ordRaw);
    var _monthLabelAr = function(n){
      if (n === 1) return '1 شهر';
      if (n === 2) return 'شهران';
      if (n >= 3 && n <= 10) return n + ' أشهر';
      return n + ' شهراً';
    };
    var _monthMap = {
      fr: ['Mois', 'Mois'],
      en: ['Month', 'Months'],
      es: ['Mes', 'Meses'],
      ar: ['شهر', 'أشهر'],
      de: ['Monat', 'Monate'],
      it: ['Mese', 'Mesi'],
      id: ['Bulan', 'Bulan'],
      ru: ['Мес.', 'Мес.']
    };
    var _mPair = _monthMap[lang] || _monthMap.fr;
    var _planLbl = (lang === 'ar' ? _monthLabelAr(m) : (m + ' ' + (m === 1 ? _mPair[0] : _mPair[1]))) + ' · ' + _ordLbl;
    var _barW = estTermine ? 100 : Math.max(3, Number(pct));
    var _prevW = typeof window.__khatmPrevBarW === 'number' ? window.__khatmPrevBarW : _barW;
    if (typeof window.__khatmSettingsOpen === 'undefined') {
      window.__khatmSettingsOpen = (typeof window !== 'undefined' && window.innerWidth >= 720);
    }
    var _isSetOpen = Boolean(window.__khatmSettingsOpen);
    var _justDone = Boolean(window.__khatmValidatedUntil && Date.now() < window.__khatmValidatedUntil);
    var _kickerMap = {
      fr: 'Lecture en cours', en: 'Currently reading', es: 'Lectura actual',
      ar: 'القراءة الحالية', de: 'Aktuelle Lektüre', it: 'Lettura in corso',
      id: 'Bacaan saat ini', ru: 'Текущее чтение'
    };
    var _customMap = {
      fr: 'Personnaliser', en: 'Customize', es: 'Personalizar',
      ar: 'تخصيص الخطة', de: 'Anpassen', it: 'Personalizza',
      id: 'Atur target', ru: 'Настроить'
    };
    var _kickerTxt = _kickerMap[lang] || _kickerMap.fr;
    var _customTxt = _customMap[lang] || _customMap.fr;
    var _resumeClean = _stripEmo(_pickT('reprendre')).replace(/[:\\s]+$/, '');
    var _validerClean = _stripEmo(_pickT('validerEtape'));
    var _objJourTxt = _pickT('objJour');
    var _joursTxt = _pickT('jours');
    var _termineTxt = _pickT('termine');
    var _resetTxt = _stripEmo(_useArFallback ? _tAr.reset : (_useEsFallback ? _tEs.reset : t.reset)) || '↺';
    var _arrowChar = lang === 'ar' ? '←' : '→';
    var _cardDir = lang === 'ar' ? 'rtl' : 'ltr';
    var _gearSvg = '<svg class="kv5-gear" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';
    var _chevSvg = '<svg class="kv5-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';
    var _metaHtml = estTermine
      ? '<span class="kv5-meta-pct">100%</span><span>6 236 / 6 236 · ' + _termineTxt + '</span>'
      : '<span>' + versetsValides + ' / 6 236</span><span class="kv5-meta-pct">' + pct + '%</span><span>~' + joursRestants + ' ' + _joursTxt + '</span>';

    widget.innerHTML =
      '<div class="kv5-card" dir="' + _cardDir + '">' +
        '<div class="kv5-top">' +
          '<button type="button" class="kv5-plan-btn' + (_isSetOpen ? ' open' : '') + '" data-khatm-toggle="settings" aria-expanded="' + (_isSetOpen ? 'true' : 'false') + '">' +
            _gearSvg +
            '<span class="kv5-plan-cta">' + _customTxt + '</span>' +
            '<span class="kv5-plan-sep">·</span>' +
            '<span class="kv5-plan-sum">' + _planLbl + '</span>' +
            _chevSvg +
          '</button>' +
          '<div dir="ltr" class="kv5-meta">' + _metaHtml + '</div>' +
        '</div>' +
        '<div class="kv5-main">' +
          '<div class="kv5-info">' +
            '<div class="kv5-kicker"><span class="kv5-kicker-dot"></span><span>' + _kickerTxt + '</span></div>' +
            '<div class="kv5-title-row">' +
              '<span class="kv5-surah">' + nomSourateAct + '</span>' +
              '<span class="kv5-badge" dir="ltr">' + posInfo.s + ':' + posInfo.v + '</span>' +
            '</div>' +
            '<div class="kv5-goal">' + _objJourTxt + ' <strong>' + nomSourateCible + ' (<span dir="ltr">' + cibleInfo.s + ':' + cibleInfo.v + '</span>)</strong></div>' +
            '<div class="kv5-track"><div class="kv5-fill" style="width:' + _prevW + '%;"></div></div>' +
          '</div>' +
          '<div class="kv5-acts">' +
            '<a href="' + urlReprise + '" class="kv5-pri" data-khatm-act="resume" data-target-s="' + posInfo.s + '" data-target-v="' + posInfo.v + '">' + _resumeClean + ' · <span dir="ltr">' + posInfo.s + ':' + posInfo.v + '</span> ' + _arrowChar + '</a>' +
            '<button type="button" class="kv5-sec' + (_justDone ? ' is-done' : '') + '" data-khatm-act="step-day">' + (_justDone ? ('✓ +' + vParJour) : (_validerClean + ' (+' + vParJour + ')')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="kv5-drawer' + (_isSetOpen ? ' open' : '') + '">' +
          '<div class="kv5-drawer-inner">' +
            '<div class="kv5-set">' +
              '<div class="kv5-setl">' +
                '<select class="khatm-reciter-select" data-khatm-sel="months">' + _cleanOpts(construireOptionsMoisKhatmV2(lang, m)) + '</select>' +
                '<select class="khatm-reciter-select" data-khatm-sel="order">' +
                  '<option value="revelation"' + (ord === 'revelation' ? ' selected="selected"' : '') + '>' + _cleanOrder(_pickT('ordRev')) + '</option>' +
                  '<option value="croissant"' + (ord === 'croissant' ? ' selected="selected"' : '') + '>' + _cleanOrder(_pickT('ordAsc')) + '</option>' +
                  '<option value="decroissant"' + (ord === 'decroissant' ? ' selected="selected"' : '') + '>' + _cleanOrder(_pickT('ordDesc')) + '</option>' +
                '</select>' +
                _cleanOpts(controlePositionHtml) +
              '</div>' +
              '<button type="button" class="kv5-rst" data-khatm-act="reset" title="Reset">' + _resetTxt + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    var _fillEl = widget.querySelector('.kv5-fill');
    if (_fillEl) {
      if (_prevW !== _barW) {
        requestAnimationFrame(function () {
          requestAnimationFrame(function () {
            _fillEl.style.width = _barW + '%';
          });
        });
      } else {
        _fillEl.style.width = _barW + '%';
      }
      window.__khatmPrevBarW = _barW;
    }

    var _btnSet = widget.querySelector("[data-khatm-toggle='settings']");
    var _boxDrawer = widget.querySelector('.kv5-drawer');
    if (_btnSet && _boxDrawer) {
      _btnSet.addEventListener('click', function () {
        var nowOpen = _boxDrawer.classList.toggle('open');
        _btnSet.classList.toggle('open', nowOpen);
        _btnSet.setAttribute('aria-expanded', nowOpen ? 'true' : 'false');
        window.__khatmSettingsOpen = nowOpen;
      });
    }

    var _btnStep = widget.querySelector("[data-khatm-act='step-day']");
    if (_btnStep) {
      _btnStep.addEventListener('click', function () {
        window.__khatmValidatedUntil = Date.now() + 1400;
        setTimeout(function () {
          var bNow = widget.querySelector("[data-khatm-act='step-day']");
          if (bNow && bNow.classList.contains('is-done')) {
            bNow.classList.remove('is-done');
            bNow.textContent = _validerClean + ' (+' + vParJour + ')';
          }
        }, 1450);
      });
    }

`;
  html = html.slice(0, iStart) + newKhatmJs + html.slice(posSel);
  console.log('3b/7 Widget Khatm V5.6 mis a jour (AR + ES complets + RTL propre).');
} else {
  console.warn('3b/7 ATTENTION : Ancres JS Khatm non trouvees.');
}

// =========================================================================
// 5. OVERRIDE CSS FINAL + SCRIPT V5.6 AVANT </body> (OR CHAMPAGNE GARANTI + COQUILLE + OLED)
// =========================================================================
const standaloneIndexBlock = `<!-- CT_V56_SCRIPT_START -->
<style id="ctV56Overrides">
/* Place volontairement en toute fin de <body> pour battre n'importe quelle regle existante */
html:not(.ct-black-mode) body #grid .v56-ar-gold,
html:not(.ct-black-mode) body #grid > * .v56-ar-gold,
html:not(.ct-black-mode) body #grid > * > :last-child,
html:not(.ct-black-mode) body #grid > * > :last-child * {
  background: transparent !important;
  background-color: transparent !important;
  background-image: none !important;
  background-clip: border-box !important;
  -webkit-background-clip: border-box !important;
  border: none !important;
  border-bottom: none !important;
  outline: none !important;
  box-shadow: none !important;
  text-decoration: none !important;
  opacity: 1 !important;
  color: #f2c65e !important;
  -webkit-text-fill-color: #f2c65e !important;
  text-shadow: 0 2px 14px rgba(242, 198, 94, 0.34) !important;
  transition: color 0.22s ease, -webkit-text-fill-color 0.22s ease, text-shadow 0.22s ease !important;
}
html:not(.ct-black-mode) body #grid > *:hover .v56-ar-gold,
html:not(.ct-black-mode) body #grid > *:hover > :last-child,
html:not(.ct-black-mode) body #grid > *:hover > :last-child * {
  color: #fde68a !important;
  -webkit-text-fill-color: #fde68a !important;
  text-shadow: 0 0 18px rgba(253, 230, 138, 0.62) !important;
}
html.ct-black-mode body #grid .v56-ar-gold,
html.ct-black-mode body #grid > * > :last-child,
html.ct-black-mode body #grid > * > :last-child * {
  background: transparent !important;
  background-image: none !important;
  color: #d6c49a !important;
  -webkit-text-fill-color: #d6c49a !important;
  text-shadow: none !important;
}
html.ct-black-mode body #grid > *:hover .v56-ar-gold,
html.ct-black-mode body #grid > *:hover > :last-child,
html.ct-black-mode body #grid > *:hover > :last-child * {
  color: #ece0c2 !important;
  -webkit-text-fill-color: #ece0c2 !important;
  text-shadow: none !important;
}
</style>
<script id="ctV56EnhanceScript">
(function(){
  var STORAGE_KEY = 'corantafsir_oled_night';
  var AR_RE = /[\\u0600-\\u06FF\\u0750-\\u077F\\u08A0-\\u08FF\\uFB50-\\uFDFF\\uFE70-\\uFEFF]/;

  function isBlackMode(){
    return document.documentElement.classList.contains('ct-black-mode');
  }

  function getActiveLang(){
    var activeBtn = document.querySelector('[data-lang].active, [data-lang].active-ext-v77');
    if (activeBtn && activeBtn.getAttribute('data-lang')) {
      return activeBtn.getAttribute('data-lang').toLowerCase().slice(0, 2);
    }
    return (document.documentElement.lang || 'fr').toLowerCase().slice(0, 2) || 'fr';
  }

  function getToggleLabels(on){
    var lang = getActiveLang();
    var mapOn = {
      fr: 'Mode normal', en: 'Normal mode', es: 'Modo normal', ar: 'الوضع العادي',
      de: 'Normalmodus', it: 'Modalità normale', id: 'Mode normal', ru: 'Обычный режим'
    };
    var mapOff = {
      fr: 'Mode noir', en: 'Pure black', es: 'Modo negro', ar: 'وضع أسود',
      de: 'Schwarz-Modus', it: 'Modalità nera', id: 'Mode hitam', ru: 'Чёрный режим'
    };
    return on ? (mapOn[lang] || mapOn.fr) : (mapOff[lang] || mapOff.fr);
  }

  function markDecorativeBg(){
    if (!document.body) return;
    var kids = document.body.children;
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (!el || el.id === 'ctNightToggleBtn' || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') continue;
      if (el.classList.contains('interface-layer') || el.querySelector('#grid, header, main, #khatmPlannerWidgetV77')) continue;
      var st = window.getComputedStyle(el);
      var isBgLayer = (st.position === 'fixed' || st.position === 'absolute') && (st.pointerEvents === 'none' || Number(st.zIndex) <= 2);
      if (isBgLayer || el.tagName === 'CANVAS') {
        el.setAttribute('data-ct-oled-hidden', '1');
      }
    }
  }

  function isPureArabicLeaf(el){
    if (!el || el.children.length > 0) return false;
    if (el.closest('.revelation-pill, button, select')) return false;
    var txt = (el.textContent || '').trim();
    if (!txt || !AR_RE.test(txt)) return false;
    if (/[A-Za-z0-9★()\\/]/.test(txt)) return false;
    return true;
  }

  function paintArabicNode(el, isHover){
    var black = isBlackMode();
    var hex = black
      ? (isHover ? '#ece0c2' : '#d6c49a')
      : (isHover ? '#fde68a' : '#f2c65e');
    el.style.setProperty('color', hex, 'important');
    el.style.setProperty('-webkit-text-fill-color', hex, 'important');
    el.style.setProperty('background', 'transparent', 'important');
    el.style.setProperty('background-color', 'transparent', 'important');
    el.style.setProperty('background-image', 'none', 'important');
    el.style.setProperty('-webkit-background-clip', 'border-box', 'important');
    el.style.setProperty('background-clip', 'border-box', 'important');
    el.style.setProperty('border', 'none', 'important');
    el.style.setProperty('border-bottom', 'none', 'important');
    el.style.setProperty('text-decoration', 'none', 'important');
    el.style.setProperty('text-shadow', black ? 'none' : (isHover ? '0 0 18px rgba(253, 230, 138, 0.62)' : '0 2px 14px rgba(242, 198, 94, 0.34)'), 'important');
  }

  function collectArabicNodes(card){
    var targets = [];
    var all = card.querySelectorAll('*');
    for (var i = 0; i < all.length; i++) {
      if (isPureArabicLeaf(all[i])) {
        targets.push(all[i]);
      }
    }
    return targets;
  }

  function enhanceSurahCards(){
    document.querySelectorAll('#grid .miracle-pill').forEach(function(el){
      var txt = (el.textContent || '').trim();
      if (/MIRACLE\\s*\\(/i.test(txt)) {
        el.textContent = txt.replace(/MIRACLE\\s*\\(([^)]+)\\)/i, '$1').replace(/\\s+/g, ' ').trim();
      }
    });

    document.querySelectorAll('#grid > *').forEach(function(card){
      var arTargets = collectArabicNodes(card);
      for (var i = 0; i < arTargets.length; i++) {
        arTargets[i].classList.add('v56-ar-gold');
        paintArabicNode(arTargets[i], card.matches(':hover'));
      }
      if (!card.dataset.v56HoverBound) {
        card.dataset.v56HoverBound = '1';
        card.addEventListener('mouseenter', function(){
          collectArabicNodes(card).forEach(function(n){ paintArabicNode(n, true); });
        });
        card.addEventListener('mouseleave', function(){
          collectArabicNodes(card).forEach(function(n){ paintArabicNode(n, false); });
        });
      }
    });
  }

  function fixGuideTypo(){
    var root = document.getElementById('guideGridEl') || document.body;
    if (!root) return;
    // 1) Remplacement au niveau innerHTML (tolere les balises <strong>/<b> entre les mots)
    var boxes = root.querySelectorAll ? root.querySelectorAll('.guide-box, p, div') : [];
    var targets = boxes.length ? boxes : [root];
    targets.forEach(function(box){
      if (!box || box.children.length > 6) return;
      var txt = box.textContent || '';
      if (/nombreuse/i.test(txt) && /entre/i.test(txt) && /M[eé]dine/i.test(txt)) {
        var h = box.innerHTML;
        var fixed = h
          .replace(/devient(?:\\s|&nbsp;|<[^>]+>)+nombreuse(?:\\s|&nbsp;|,|;|:|<[^>]+>)*entre(?:\\s|&nbsp;|<[^>]+>)+[aà](?:\\s|&nbsp;|<[^>]+>)+M[eé]dine/gi, "s'établit à Médine")
          .replace(/nombreuse(?:\\s|&nbsp;|<[^>]+>)*,(?:\\s|&nbsp;|<[^>]+>)*entre(?:\\s|&nbsp;|<[^>]+>)+[aà](?:\\s|&nbsp;|<[^>]+>)+M[eé]dine/gi, "nombreuse à Médine")
          .replace(/,\\s*entre\\s+[aà]\\s+M[eé]dine/gi, " à Médine");
        if (fixed !== h) box.innerHTML = fixed;
      }
    });
    // 2) Filet de securite sur les TextNodes directs
    if (window.TreeWalker && window.NodeFilter) {
      var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      var node;
      while ((node = w.nextNode())) {
        if (/entre\\s+[aà]\\s+M[eé]dine/i.test(node.nodeValue || '')) {
          node.nodeValue = node.nodeValue
            .replace(/devient\\s+nombreuse[\\s,;:]*entre\\s+[aà]\\s+M[eé]dine/gi, "s'établit à Médine")
            .replace(/,\\s*entre\\s+[aà]\\s+M[eé]dine/gi, " à Médine");
        }
      }
    }
  }

  function updateToggleBtn(){
    var btn = document.getElementById('ctNightToggleBtn');
    if (!btn) return;
    var on = isBlackMode();
    var moonIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    var sunIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.innerHTML = (on ? sunIcon : moonIcon) + '<span>' + getToggleLabels(on) + '</span>';
  }

  function mountToggleBtn(){
    if (document.getElementById('ctNightToggleBtn') || !document.body) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'ctNightToggleBtn';
    btn.className = 'notranslate';
    btn.setAttribute('translate', 'no');
    btn.addEventListener('click', function(){
      var nextOn = !isBlackMode();
      document.documentElement.classList.toggle('ct-black-mode', nextOn);
      try { localStorage.setItem(STORAGE_KEY, nextOn ? '1' : '0'); } catch(e){}
      markDecorativeBg();
      updateToggleBtn();
      enhanceSurahCards();
    });
    document.body.appendChild(btn);
    updateToggleBtn();
  }

  function boot(){
    markDecorativeBg();
    mountToggleBtn();
    enhanceSurahCards();
    fixGuideTypo();
    var gridEl = document.getElementById('grid');
    if (gridEl && window.MutationObserver) {
      new MutationObserver(enhanceSurahCards).observe(gridEl, { childList: true, subtree: true });
    }
    var guideEl = document.getElementById('guideGridEl');
    if (guideEl && window.MutationObserver) {
      new MutationObserver(function(){ fixGuideTypo(); updateToggleBtn(); }).observe(guideEl, { childList: true, subtree: true, characterData: true });
    }
    document.querySelectorAll('[data-lang]').forEach(function(b){
      b.addEventListener('click', function(){
        setTimeout(function(){ updateToggleBtn(); fixGuideTypo(); enhanceSurahCards(); }, 80);
      });
    });
    setTimeout(function(){ markDecorativeBg(); enhanceSurahCards(); fixGuideTypo(); updateToggleBtn(); }, 250);
    setTimeout(function(){ enhanceSurahCards(); fixGuideTypo(); }, 950);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
</script>
<!-- CT_V56_SCRIPT_END -->`;

const bodyCloseIdx = html.lastIndexOf('</body>');
if (bodyCloseIdx !== -1) {
  html = html.slice(0, bodyCloseIdx) + '\n' + standaloneIndexBlock + '\n' + html.slice(bodyCloseIdx);
  console.log('4/7 Override CSS final + script V5.6 (or champagne garanti + coquille + bouton OLED) ajoutes avant </body>.');
} else {
  html += '\n' + standaloneIndexBlock;
}

fs.writeFileSync(indexFile, html, 'utf8');

// =========================================================================
// 6. VERIFICATION / RENFORCEMENT DU MODE NOIR PUR (OLED) SUR PAGES VERSET
// =========================================================================
const versetCssFile = path.join(siteDir, 'assets', 'verset.css');
const versetJsFile = path.join(siteDir, 'assets', 'verset.js');

const versetOledCss = `
/* CT_NIGHT_OLED_V1_START */
#ctNightToggleBtn {
  position: fixed;
  top: 12px;
  right: 14px;
  z-index: 99999;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 34px;
  padding: 0 12px;
  border-radius: 999px;
  background: rgba(7, 16, 30, 0.88);
  border: 1px solid rgba(242, 198, 94, 0.38);
  color: #e2e8f0;
  font-family: inherit;
  font-size: 0.74rem;
  font-weight: 700;
  cursor: pointer;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.42);
  transition: all 0.2s ease;
  user-select: none;
}
#ctNightToggleBtn svg { width: 14px; height: 14px; flex-shrink: 0; color: #f2c65e; }
#ctNightToggleBtn:hover { border-color: rgba(242, 198, 94, 0.78); color: #fde68a; }

html.ct-black-mode,
html.ct-black-mode body {
  background: #000000 !important;
  background-color: #000000 !important;
  background-image: none !important;
  color: #d4d4d8 !important;
}

html.ct-black-mode [data-ct-oled-hidden="1"],
html.ct-black-mode .moon-white-core,
html.ct-black-mode [class*="flat-earth"]:not(.interface-layer):not(#ctNightToggleBtn),
html.ct-black-mode [class*="starfield"],
html.ct-black-mode [class*="stars-bg"],
html.ct-black-mode [class*="sky-layer"],
html.ct-black-mode [class*="cosmic"],
html.ct-black-mode [class*="nebula"],
html.ct-black-mode [class*="aurora"],
html.ct-black-mode .hero-glow-line,
html.ct-black-mode .sun,
html.ct-black-mode .moon,
html.ct-black-mode .stars {
  display: none !important;
  opacity: 0 !important;
  visibility: hidden !important;
  animation: none !important;
}

html.ct-black-mode #ctNightToggleBtn {
  background: #0d0d0f !important;
  border: 1px solid rgba(255, 255, 255, 0.14) !important;
  color: #a1a1aa !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
}
html.ct-black-mode #ctNightToggleBtn svg { color: #cbb686 !important; }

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
html.ct-black-mode [class*="bar"] {
  background-image: none !important;
  box-shadow: none !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}

html.ct-black-mode [class*="card"],
html.ct-black-mode [class*="verset-block"],
html.ct-black-mode [class*="verset-box"],
html.ct-black-mode [class*="ayah-card"],
html.ct-black-mode [class*="tafsir"],
html.ct-black-mode .guide-box,
html.ct-black-mode .panel,
html.ct-black-mode .box {
  background-color: #09090b !important;
  border-color: rgba(255, 255, 255, 0.08) !important;
}

html.ct-black-mode [class*="player"],
html.ct-black-mode [class*="sticky"],
html.ct-black-mode header {
  background-color: rgba(5, 5, 6, 0.96) !important;
  border-color: rgba(255, 255, 255, 0.08) !important;
}

html.ct-black-mode h1,
html.ct-black-mode h2,
html.ct-black-mode h3,
html.ct-black-mode h4 {
  color: #dcdce0 !important;
  -webkit-text-fill-color: #dcdce0 !important;
  text-shadow: none !important;
  filter: none !important;
}
html.ct-black-mode p,
html.ct-black-mode li,
html.ct-black-mode [class*="translation"],
html.ct-black-mode [class*="trad"],
html.ct-black-mode [class*="tafsir"] {
  color: #c8c8d0 !important;
  text-shadow: none !important;
}
html.ct-black-mode [class*="arabic"],
html.ct-black-mode [class*="ar-text"],
html.ct-black-mode [class*="quran-text"],
html.ct-black-mode [dir="rtl"],
html.ct-black-mode [lang="ar"] {
  color: #e2d5b8 !important;
  -webkit-text-fill-color: #e2d5b8 !important;
  text-shadow: none !important;
}
html.ct-black-mode button:not(#ctNightToggleBtn),
html.ct-black-mode select,
html.ct-black-mode input {
  background-color: #111114 !important;
  background-image: none !important;
  border-color: rgba(255, 255, 255, 0.12) !important;
  color: #d4d4d8 !important;
  box-shadow: none !important;
}
html.ct-black-mode a {
  color: #cbb686 !important;
  text-shadow: none !important;
}
html.ct-black-mode [class*="wbw"]:hover,
html.ct-black-mode [class*="word"]:hover {
  background-color: #18181b !important;
  color: #f0e2c2 !important;
}
@media (max-width: 600px) {
  #ctNightToggleBtn { top: 8px; right: 8px; height: 32px; padding: 0 9px; font-size: 0.70rem; }
}
/* CT_NIGHT_OLED_V1_END */
`;

if (fs.existsSync(versetCssFile)) {
  backupOnce(versetCssFile, '.bak-design-v5-6');
  let vcss = fs.readFileSync(versetCssFile, 'utf8');
  vcss = vcss.replace(/\/\* CT_NIGHT_OLED_V1_START \*\/[\s\S]*?\/\* CT_NIGHT_OLED_V1_END \*\//g, '');
  vcss = vcss.trimEnd() + '\n' + versetOledCss + '\n';
  fs.writeFileSync(versetCssFile, vcss, 'utf8');
  console.log('5a/7 Mode Noir OLED mis a jour dans site/assets/verset.css.');
}

const versetOledJs = `
/* CT_NIGHT_OLED_JS_V1_START */
(function(){
  if (window.__ctOledVersetMounted) return;
  window.__ctOledVersetMounted = true;
  var STORAGE_KEY = 'corantafsir_oled_night';
  try {
    if (localStorage.getItem(STORAGE_KEY) === '1') {
      document.documentElement.classList.add('ct-black-mode');
    }
  } catch(e){}

  function isBlackMode(){ return document.documentElement.classList.contains('ct-black-mode'); }

  function markBg(){
    if (!document.body) return;
    var kids = document.body.children;
    for (var i = 0; i < kids.length; i++) {
      var el = kids[i];
      if (!el || el.id === 'ctNightToggleBtn' || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') continue;
      if (el.querySelector('main, article, header, audio, button, a')) continue;
      var st = window.getComputedStyle(el);
      if (((st.position === 'fixed' || st.position === 'absolute') && (st.pointerEvents === 'none' || Number(st.zIndex) <= 2)) || el.tagName === 'CANVAS') {
        el.setAttribute('data-ct-oled-hidden', '1');
      }
    }
  }

  function renderBtn(btn){
    var on = isBlackMode();
    var lang = (document.documentElement.lang || 'fr').toLowerCase().slice(0, 2);
    var lblOn = { fr:'Mode normal', en:'Normal', es:'Normal', ar:'عادي', de:'Normal', it:'Normale', id:'Normal', ru:'Обычный' }[lang] || 'Mode normal';
    var lblOff = { fr:'Mode noir', en:'Pure black', es:'Modo negro', ar:'أسود', de:'Schwarz', it:'Nero', id:'Hitam', ru:'Чёрный' }[lang] || 'Mode noir';
    var moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    var sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.innerHTML = (on ? sun : moon) + '<span>' + (on ? lblOn : lblOff) + '</span>';
  }

  function mount(){
    markBg();
    if (document.getElementById('ctNightToggleBtn') || !document.body) return;
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'ctNightToggleBtn';
    btn.className = 'notranslate';
    btn.setAttribute('translate', 'no');
    btn.addEventListener('click', function(){
      var nextOn = !isBlackMode();
      document.documentElement.classList.toggle('ct-black-mode', nextOn);
      try { localStorage.setItem(STORAGE_KEY, nextOn ? '1' : '0'); } catch(e){}
      markBg();
      renderBtn(btn);
    });
    document.body.appendChild(btn);
    renderBtn(btn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
/* CT_NIGHT_OLED_JS_V1_END */
`;

if (fs.existsSync(versetJsFile)) {
  backupOnce(versetJsFile, '.bak-design-v5-6');
  let vjs = fs.readFileSync(versetJsFile, 'utf8');
  vjs = vjs.replace(/\/\* CT_NIGHT_OLED_JS_V1_START \*\/[\s\S]*?\/\* CT_NIGHT_OLED_JS_V1_END \*\//g, '');
  vjs = vjs.trimEnd() + '\n' + versetOledJs + '\n';
  fs.writeFileSync(versetJsFile, vjs, 'utf8');
  console.log('5b/7 Bouton & synchro Mode Noir OLED mis a jour dans site/assets/verset.js.');
}

// Injecter le mini anti-flash <head> dans toutes les pages secondaires HTML
const allHtmlFiles = walkFiles(siteDir, ['.html']);
let htmlPagesPatched = 0;
for (const hf of allHtmlFiles) {
  if (path.resolve(hf) === path.resolve(indexFile)) continue;
  let content = fs.readFileSync(hf, 'utf8');
  if (!content.includes('CT_OLED_EARLY_START')) {
    const mHead = content.match(/<head[^>]*>/i);
    if (mHead) {
      const pos = mHead.index + mHead[0].length;
      content = content.slice(0, pos) + '\n' + earlyOledHeadSnippet + '\n' + content.slice(pos);
      fs.writeFileSync(hf, content, 'utf8');
      htmlPagesPatched++;
    }
  }
}
console.log('6/7 Anti-flash Mode Noir verifie/ajoute sur', htmlPagesPatched, 'nouvelles pages secondaires.');

// =========================================================================
// 7. INCREMENTATION CACHE (_worker.js et sw.js)
// =========================================================================
const nowVer = String(Date.now());
const workerFile = path.join(siteDir, '_worker.js');
const swFile = path.join(siteDir, 'sw.js');

if (fs.existsSync(workerFile)) {
  backupOnce(workerFile, '.bak-design-v5-6');
  let w = fs.readFileSync(workerFile, 'utf8');
  const w2 = w.replace(/\?v=\d+/g, '?v=' + nowVer);
  if (w2 !== w) {
    fs.writeFileSync(workerFile, w2, 'utf8');
    console.log('7a/7 site/_worker.js incremente (?v=' + nowVer + ').');
  }
}

if (fs.existsSync(swFile)) {
  backupOnce(swFile, '.bak-design-v5-6');
  let sw = fs.readFileSync(swFile, 'utf8');
  let sw2 = sw.replace(/\?v=\d+/g, '?v=' + nowVer);
  sw2 = sw2.replace(/(CACHE_NAME\s*=\s*['"][^'"]*?)(?:-v\d+|_v\d+|-\d+)?(['"])/i, '$1-v' + nowVer.slice(-6) + '$2');
  if (sw2 !== sw) {
    fs.writeFileSync(swFile, sw2, 'utf8');
    console.log('7b/7 site/sw.js incremente (cache rafraichi).');
  }
}

console.log('>>> SUCCES : Patch Design V5.6 (OLED + loupe + Or champagne garanti + Khatm AR + Medinoise) applique !');
