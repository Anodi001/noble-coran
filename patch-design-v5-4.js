const fs = require('fs');
const path = require('path');

const file = path.join('site', 'index.html');
if (!fs.existsSync(file)) {
  console.error('ERREUR : Fichier introuvable ->', file);
  console.error('Lance ce script depuis C:\\Users\\anoua\\OneDrive\\Bureau\\site-coran');
  process.exit(1);
}

let html = fs.readFileSync(file, 'utf8');

// 1. Sauvegarde de securite V5.4
const bakFile = file + '.bak-design-v5-4';
if (!fs.existsSync(bakFile)) {
  fs.writeFileSync(bakFile, html, 'utf8');
  console.log('Sauvegarde creee :', bakFile);
} else {
  console.log('Sauvegarde deja presente :', bakFile);
}

// 2. CSS Design Luxury V5.4 — injecte dans <head> pour ZERO FOUC et CLS = 0
const cssV54 = `
/* UI_DESIGN_V5_START */
:root {
  --v5-gold: #f0c667;
  --v5-gold-soft: #f5d88c;
  --v5-gold-bright: #fde68a;
  --v5-cyan: #38bdf8;
  --v5-emerald: #34d399;
  --v5-glass: linear-gradient(155deg, rgba(10, 21, 39, 0.92) 0%, rgba(4, 10, 21, 0.97) 100%);
  --v5-border: rgba(148, 163, 184, 0.16);
  --v5-border-gold: rgba(240, 198, 103, 0.48);
}

html, body {
  overflow-x: hidden;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Centrage propre sur grand ecran */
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

/* Suppression totale du cadre residuel autour de header.hero (lune/soleil 100% preserves) */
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
  border-radius: 20px !important; /* garde >= 12px pour trouverBoiteHeroPourInsertionInterne */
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

/* Basmala en or champagne lumineux + triple halo sombre sous le titre au passage du soleil/lune */
.hero-ornament-top {
  color: var(--v5-gold-soft) !important;
  -webkit-text-fill-color: var(--v5-gold-soft) !important;
  text-shadow: 0 2px 10px rgba(2, 6, 15, 0.98), 0 0 22px rgba(2, 6, 15, 0.92), 0 0 24px rgba(240, 198, 103, 0.34) !important;
}
#heroTitleEl {
  filter:
    drop-shadow(0 2px 6px rgba(2, 6, 15, 0.98))
    drop-shadow(0 0 18px rgba(2, 6, 15, 0.96))
    drop-shadow(0 0 34px rgba(2, 8, 20, 0.88)) !important;
}
.hero-glow-line {
  background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.55), rgba(240, 198, 103, 0.90), rgba(52, 211, 153, 0.55), transparent) !important;
  height: 1px !important;
  opacity: 0.88 !important;
}

/* Masquer le bouton PWA mobile sur ordinateur des le 1er paint (zero FOUC) */
@media (min-width: 769px) {
  .hero-bottom-bar:has(#appInstallBtnEl),
  div:has(> #appInstallBtnEl),
  #appInstallBtnEl {
    display: none !important;
  }
}

/* Barre de langues : capsule verre fumee sans doublons de drapeaux Windows */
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

/* =========================================================
   CARTE KHATM V5.4 — SANCTUARY GLASS (CLS = 0 + MULTILINGUE)
   ========================================================= */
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
    radial-gradient(ellipse 52% 85% at 96% 100%, rgba(240, 198, 103, 0.12) 0%, transparent 60%),
    linear-gradient(160deg, rgba(10, 22, 40, 0.93) 0%, rgba(4, 10, 21, 0.97) 100%);
  border: 1px solid rgba(240, 198, 103, 0.24);
  box-shadow:
    0 20px 48px rgba(0, 0, 0, 0.56),
    0 0 0 1px rgba(255, 255, 255, 0.03) inset,
    0 1px 0 rgba(255, 255, 255, 0.12) inset;
  backdrop-filter: blur(18px) saturate(135%);
  -webkit-backdrop-filter: blur(18px) saturate(135%);
}

.kv5-card::before {
  content: "";
  position: absolute;
  top: 0;
  left: 10%;
  right: 10%;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(56, 189, 248, 0.6), rgba(240, 198, 103, 0.92), rgba(52, 211, 153, 0.6), transparent);
  pointer-events: none;
}

.kv5-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.kv5-plan-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: linear-gradient(135deg, rgba(240, 198, 103, 0.17), rgba(56, 189, 248, 0.09));
  border: 1px solid rgba(240, 198, 103, 0.54);
  color: #f8e5b0;
  padding: 6px 13px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 4px 16px rgba(240, 198, 103, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.14);
  transition: all 0.2s cubic-bezier(0.22, 1, 0.36, 1);
}
.kv5-plan-btn .kv5-gear {
  width: 14px;
  height: 14px;
  color: var(--v5-gold-bright);
  flex-shrink: 0;
  transition: transform 0.28s cubic-bezier(0.22, 1, 0.36, 1);
}
.kv5-plan-btn .kv5-plan-cta {
  color: var(--v5-gold-bright);
  letter-spacing: 0.01em;
}
.kv5-plan-btn .kv5-plan-sep {
  opacity: 0.45;
}
.kv5-plan-btn .kv5-plan-sum {
  color: #e2e8f0;
  font-weight: 600;
}
.kv5-plan-btn .kv5-chev {
  width: 13px;
  height: 13px;
  color: var(--v5-gold);
  flex-shrink: 0;
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}
.kv5-plan-btn:hover {
  transform: translateY(-1px);
  background: linear-gradient(135deg, rgba(240, 198, 103, 0.26), rgba(56, 189, 248, 0.14));
  border-color: rgba(253, 230, 138, 0.85);
  color: #ffffff;
  box-shadow: 0 6px 20px rgba(240, 198, 103, 0.24), inset 0 1px 0 rgba(255, 255, 255, 0.22);
}
.kv5-plan-btn.open {
  background: linear-gradient(135deg, rgba(240, 198, 103, 0.22), rgba(14, 165, 233, 0.16));
  border-color: rgba(240, 198, 103, 0.70);
  color: #ffffff;
}
.kv5-plan-btn.open .kv5-gear {
  transform: rotate(65deg);
}
.kv5-plan-btn.open .kv5-chev {
  transform: rotate(180deg);
}

.kv5-meta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
  color: #94a3b8;
  font-weight: 500;
}
.kv5-meta-pct {
  color: var(--v5-gold);
  font-weight: 700;
  background: rgba(240, 198, 103, 0.12);
  border: 1px solid rgba(240, 198, 103, 0.32);
  padding: 2px 8px;
  border-radius: 999px;
}

.kv5-main {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
}
.kv5-info {
  flex: 1;
  min-width: 0;
}

.kv5-kicker {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.67rem;
  font-weight: 700;
  letter-spacing: 0.11em;
  text-transform: uppercase;
  color: var(--v5-gold);
  margin-bottom: 5px;
  opacity: 0.94;
}
.kv5-kicker-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--v5-emerald);
  box-shadow: 0 0 8px rgba(52, 211, 153, 0.9);
}

.kv5-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  min-height: 36px;
  margin-bottom: 6px;
}
.kv5-surah {
  font-size: 1.46rem;
  font-weight: 800;
  color: #ffffff;
  letter-spacing: -0.02em;
  line-height: 1.15;
  text-shadow: 0 2px 14px rgba(56, 189, 248, 0.20);
}
.kv5-badge {
  background: linear-gradient(135deg, rgba(240, 198, 103, 0.20), rgba(56, 189, 248, 0.14));
  border: 1px solid rgba(240, 198, 103, 0.46);
  color: var(--v5-gold-soft);
  padding: 3px 10px;
  border-radius: 999px;
  font-size: 0.78rem;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.kv5-goal {
  font-size: 0.84rem;
  color: #94a3b8;
  margin-bottom: 14px;
}
.kv5-goal strong {
  color: #e2e8f0;
  font-weight: 600;
}

.kv5-track {
  width: 100%;
  height: 7px;
  background: rgba(2, 8, 18, 0.88);
  border-radius: 999px;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.7);
}
.kv5-fill {
  height: 100%;
  border-radius: 999px;
  background: linear-gradient(90deg, #0ea5e9 0%, #2dd4bf 52%, #f0c667 100%);
  box-shadow: 0 0 14px rgba(45, 212, 191, 0.55);
  transition: width 0.50s cubic-bezier(0.22, 1, 0.36, 1);
}

.kv5-acts {
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-shrink: 0;
  min-width: 228px;
}

.kv5-pri {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 46px;
  padding: 0 20px;
  border-radius: 13px;
  background: linear-gradient(135deg, #34d399 0%, #0ea5e9 100%);
  color: #03131d !important;
  font-size: 0.88rem;
  font-weight: 800;
  font-variant-numeric: tabular-nums;
  letter-spacing: -0.01em;
  text-decoration: none !important;
  border: none;
  cursor: pointer;
  box-shadow:
    0 10px 26px rgba(14, 165, 233, 0.34),
    0 1px 0 rgba(255, 255, 255, 0.44) inset;
  transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.18s ease, filter 0.18s ease;
}
.kv5-pri:hover {
  transform: translateY(-2px);
  filter: brightness(1.07);
  box-shadow:
    0 14px 32px rgba(16, 185, 129, 0.40),
    0 1px 0 rgba(255, 255, 255, 0.55) inset;
}
.kv5-pri:active {
  transform: translateY(0) scale(0.99);
}

.kv5-sec {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  min-height: 40px;
  padding: 0 15px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(148, 163, 184, 0.22);
  color: #e2e8f0 !important;
  font-size: 0.79rem;
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  cursor: pointer;
  transition: all 0.2s ease;
}
.kv5-sec:hover {
  background: rgba(240, 198, 103, 0.11);
  border-color: rgba(240, 198, 103, 0.48);
  color: #ffffff !important;
}
.kv5-sec.is-done {
  background: rgba(16, 185, 129, 0.24) !important;
  border-color: rgba(52, 211, 153, 0.75) !important;
  color: #6ee7b7 !important;
  box-shadow: 0 0 16px rgba(16, 185, 129, 0.28);
}

/* Tiroir Reglages — integre, ouvert par defaut sur PC et 100% sur 1 ligne */
.kv5-drawer {
  display: grid;
  grid-template-rows: 0fr;
  opacity: 0;
  transition: grid-template-rows 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.2s ease, margin-top 0.24s ease;
  margin-top: 0;
}
.kv5-drawer.open {
  grid-template-rows: 1fr;
  opacity: 1;
  margin-top: 15px;
}
.kv5-drawer-inner {
  overflow: hidden;
}
.kv5-set {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  padding: 10px 12px;
  border-radius: 13px;
  background: rgba(2, 8, 18, 0.48);
  border: 1px solid rgba(240, 198, 103, 0.18);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04);
}
.kv5-setl {
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
  flex-wrap: nowrap;
  gap: 8px;
  align-items: center;
}
#khatmPlannerWidgetV77 select {
  color-scheme: dark !important;
  background-color: rgba(8, 19, 36, 0.96) !important;
  border: 1px solid rgba(148, 163, 184, 0.28) !important;
  border-radius: 10px !important;
  height: 36px !important;
  color: #f1f5f9 !important;
  font-size: 0.77rem !important;
  font-weight: 500 !important;
  padding: 0 26px 0 10px !important;
  flex: 1 1 0 !important;
  min-width: 0 !important;
  max-width: 215px !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
  white-space: nowrap !important;
  cursor: pointer !important;
  transition: border-color 0.18s ease, box-shadow 0.18s ease !important;
}
#khatmPlannerWidgetV77 select:hover,
#khatmPlannerWidgetV77 select:focus {
  border-color: rgba(240, 198, 103, 0.65) !important;
  box-shadow: 0 0 0 2px rgba(240, 198, 103, 0.16) !important;
}
.kv5-rst {
  flex-shrink: 0;
  white-space: nowrap;
  height: 36px;
  background: rgba(239, 68, 68, 0.08);
  border: 1px solid rgba(248, 113, 113, 0.30);
  color: #fca5a5;
  padding: 0 13px;
  border-radius: 10px;
  font-size: 0.75rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.18s ease;
}
.kv5-rst:hover {
  background: rgba(239, 68, 68, 0.24);
  border-color: rgba(248, 113, 113, 0.65);
  color: #ffffff;
}

/* =========================================================
   ACCORDEON MECQUOISE / MEDINOISE FLUIDE (FERME DES LE 1ER PAINT)
   ========================================================= */
.ui-v4-guide-toggle-wrap {
  display: flex;
  justify-content: center;
  margin: 10px auto 12px auto;
}
.ui-v4-guide-toggle {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: rgba(9, 20, 38, 0.78);
  border: 1px solid rgba(148, 163, 184, 0.20);
  color: #cbd5e1;
  padding: 7px 16px;
  border-radius: 999px;
  font-size: 0.77rem;
  font-weight: 600;
  cursor: pointer;
  user-select: none;
  backdrop-filter: blur(10px);
  transition: all 0.2s ease;
}
.ui-v4-guide-toggle:hover,
.ui-v4-guide-toggle.is-open {
  background: rgba(240, 198, 103, 0.11);
  border-color: rgba(240, 198, 103, 0.44);
  color: var(--v5-gold-soft);
}
.ui-v4-guide-toggle .ui-v4-chev {
  display: inline-block;
  font-size: 0.74rem;
  color: var(--v5-gold);
  transition: transform 0.24s cubic-bezier(0.22, 1, 0.36, 1);
}
.ui-v4-guide-toggle.is-open .ui-v4-chev {
  transform: rotate(180deg);
}

#guideGridEl {
  max-height: 0 !important;
  opacity: 0 !important;
  overflow: hidden !important;
  margin-top: 0 !important;
  margin-bottom: 0 !important;
  padding-top: 0 !important;
  padding-bottom: 0 !important;
  transform: translateY(-6px);
  pointer-events: none;
  transition: max-height 0.24s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.20s ease, transform 0.24s ease, margin 0.24s ease !important;
}
#guideGridEl.ui-v4-open {
  max-height: 520px !important;
  opacity: 1 !important;
  margin-top: 4px !important;
  margin-bottom: 16px !important;
  transform: translateY(0);
  pointer-events: auto;
}
#guideGridEl .guide-box {
  background: var(--v5-glass) !important;
  border: 1px solid var(--v5-border) !important;
  border-radius: 18px !important;
  padding: 14px 18px !important;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
  backdrop-filter: blur(14px) !important;
}

/* =========================================================
   DOCK D'ONGLETS DE TRI + BARRE DE RECHERCHE EDITORIALE
   ========================================================= */
.controls {
  display: flex !important;
  flex-wrap: wrap !important;
  justify-content: center !important;
  align-items: center !important;
  width: fit-content !important;
  max-width: 100% !important;
  margin: 10px auto 16px auto !important;
  padding: 5px !important;
  gap: 6px !important;
  border-radius: 16px !important;
  background: rgba(7, 17, 32, 0.85) !important;
  border: 1px solid rgba(148, 163, 184, 0.18) !important;
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.06) !important;
  backdrop-filter: blur(14px) !important;
  user-select: none !important;
}
.controls .sort-btn {
  background: transparent !important;
  border: 1px solid transparent !important;
  border-radius: 12px !important;
  color: #94a3b8 !important;
  font-size: 0.80rem !important;
  font-weight: 600 !important;
  padding: 9px 15px !important;
  box-shadow: none !important;
  transition: all 0.2s cubic-bezier(0.22, 1, 0.36, 1) !important;
}
.controls .sort-btn:hover {
  color: #f8fafc !important;
  background: rgba(255, 255, 255, 0.06) !important;
  transform: none !important;
}
.controls .sort-btn.active {
  background: linear-gradient(135deg, rgba(14, 165, 233, 0.26), rgba(16, 185, 129, 0.18)) !important;
  border: 1px solid rgba(56, 189, 248, 0.48) !important;
  color: #ffffff !important;
  box-shadow: 0 4px 16px rgba(14, 165, 233, 0.20), inset 0 1px 0 rgba(255, 255, 255, 0.18) !important;
}
.controls .sort-btn.miracle-tab-btn {
  color: #e6d5a8 !important;
}
.controls .sort-btn.miracle-tab-btn:hover,
.controls .sort-btn.miracle-tab-btn.active {
  background: linear-gradient(135deg, rgba(240, 198, 103, 0.22), rgba(217, 119, 6, 0.14)) !important;
  border: 1px solid rgba(240, 198, 103, 0.55) !important;
  color: var(--v5-gold-soft) !important;
  box-shadow: 0 4px 16px rgba(240, 198, 103, 0.16), inset 0 1px 0 rgba(255, 255, 255, 0.16) !important;
}

/* Barre de recherche verre profond avec loupe doree integree */
#searchInput.search-box {
  display: block !important;
  width: 100% !important;
  max-width: 800px !important;
  margin: 0 auto 24px auto !important;
  min-height: 48px !important;
  padding: 0 18px 0 46px !important;
  border-radius: 15px !important;
  color: #f8fafc !important;
  font-size: 0.88rem !important;
  background-color: rgba(7, 16, 30, 0.90) !important;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='%23f0c667' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Ccircle cx='11' cy='11' r='8'/%3E%3Cline x1='21' y1='21' x2='16.65' y2='16.65'/%3E%3C/svg%3E") !important;
  background-repeat: no-repeat !important;
  background-position: 16px center !important;
  background-size: 17px 17px !important;
  border: 1px solid rgba(148, 163, 184, 0.22) !important;
  box-shadow: 0 10px 26px rgba(0, 0, 0, 0.34), inset 0 2px 6px rgba(0, 0, 0, 0.35) !important;
  backdrop-filter: blur(12px) !important;
  box-sizing: border-box !important;
  transition: all 0.2s ease !important;
}
#searchInput.search-box::placeholder {
  color: #7c8ea6 !important;
}
#searchInput.search-box:hover {
  border-color: rgba(240, 198, 103, 0.38) !important;
}
#searchInput.search-box:focus {
  border-color: rgba(240, 198, 103, 0.68) !important;
  background-color: rgba(9, 21, 38, 0.96) !important;
  box-shadow: 0 0 0 3px rgba(240, 198, 103, 0.14), 0 12px 30px rgba(0, 0, 0, 0.45) !important;
  outline: none !important;
}

/* =========================================================
   GRILLE DES SOURATES — VRAI OR CHAMPAGNE + HAUTEUR UNIFORME
   ========================================================= */
#grid {
  gap: 14px !important;
}

#grid > * {
  position: relative !important;
  min-height: 96px !important;
  padding: 14px 16px !important;
  border-radius: 18px !important;
  background: var(--v5-glass) !important;
  border: 1px solid var(--v5-border) !important;
  box-shadow:
    0 8px 22px rgba(0, 0, 0, 0.38),
    inset 0 1px 0 rgba(255, 255, 255, 0.08) !important;
  backdrop-filter: blur(12px) !important;
  -webkit-backdrop-filter: blur(12px) !important;
  user-select: none !important;
  -webkit-user-select: none !important;
  transition: transform 0.22s cubic-bezier(0.22, 1, 0.36, 1), border-color 0.22s ease, box-shadow 0.22s ease, background 0.22s ease !important;
}

#grid > *[class*="miracle"] {
  background:
    radial-gradient(ellipse 60% 80% at 100% 0%, rgba(240, 198, 103, 0.10) 0%, transparent 65%),
    var(--v5-glass) !important;
  border: 1px solid rgba(240, 198, 103, 0.24) !important;
  box-shadow:
    0 8px 22px rgba(0, 0, 0, 0.38),
    inset 0 1px 0 rgba(240, 198, 103, 0.14) !important;
}

#grid > *:hover {
  transform: translateY(-3px) !important;
  border-color: var(--v5-border-gold) !important;
  background:
    radial-gradient(ellipse 75% 90% at 100% 0%, rgba(240, 198, 103, 0.13) 0%, transparent 65%),
    linear-gradient(155deg, rgba(14, 30, 54, 0.96) 0%, rgba(6, 15, 30, 0.98) 100%) !important;
  box-shadow:
    0 16px 34px rgba(0, 0, 0, 0.54),
    0 0 24px rgba(240, 198, 103, 0.11),
    inset 0 1px 0 rgba(255, 255, 255, 0.15) !important;
}

/* Zero cadre parasite autour du bloc gauche */
#grid > * > :first-child,
#grid > *:hover > :first-child {
  background: transparent !important;
  background-image: none !important;
  border: none !important;
  outline: none !important;
  box-shadow: none !important;
  border-radius: 0 !important;
  min-width: 0 !important;
}

/* Petit carre du numero de sourate */
#grid > * > :first-child > :first-child {
  background: linear-gradient(145deg, rgba(56, 189, 248, 0.16), rgba(10, 22, 42, 0.92)) !important;
  border: 1px solid rgba(56, 189, 248, 0.30) !important;
  border-radius: 12px !important;
  color: #7dd3fc !important;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.10) !important;
  flex-shrink: 0 !important;
  transition: all 0.22s ease !important;
}
#grid > *:hover > :first-child > :first-child {
  background: linear-gradient(145deg, rgba(240, 198, 103, 0.25), rgba(14, 165, 233, 0.18)) !important;
  border-color: rgba(240, 198, 103, 0.65) !important;
  color: var(--v5-gold-bright) !important;
  box-shadow: 0 0 14px rgba(240, 198, 103, 0.24) !important;
}

/* Titre des sourates sur 1 ligne pour uniformiser toutes les rangees */
#grid > * > :first-child > :last-child {
  min-width: 0 !important;
  overflow: hidden !important;
}
#grid > * > :first-child > :last-child > :first-child {
  font-size: 0.89rem !important;
  line-height: 1.28 !important;
  white-space: nowrap !important;
  overflow: hidden !important;
  text-overflow: ellipsis !important;
}

/* VRAI OR CHAMPAGNE SUR LA CALLIGRAPHIE ARABE */
html body #grid .v54-ar-gold,
html body #grid > * > :last-child,
html body #grid > * > :last-child * {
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
  border-radius: 0 !important;
  white-space: nowrap !important;
  flex-shrink: 0 !important;
  opacity: 1 !important;
  color: #f0c667 !important;
  -webkit-text-fill-color: #f0c667 !important;
  text-shadow: 0 2px 14px rgba(240, 198, 103, 0.30) !important;
  transition: color 0.22s ease, -webkit-text-fill-color 0.22s ease, text-shadow 0.22s ease !important;
}
html body #grid > * > :last-child::before,
html body #grid > * > :last-child::after,
html body #grid > * > :last-child *::before,
html body #grid > * > :last-child *::after {
  display: none !important;
  content: none !important;
  border: none !important;
  background: none !important;
}
html body #grid > *:hover .v54-ar-gold,
html body #grid > *:hover > :last-child,
html body #grid > *:hover > :last-child * {
  color: #fde68a !important;
  -webkit-text-fill-color: #fde68a !important;
  text-shadow: 0 0 18px rgba(253, 230, 138, 0.58) !important;
}

/* Alignement des metadonnees sur 1 seule ligne */
#grid > * [class*="meta"],
#grid > * [class*="sub"],
#grid > * [class*="badges"],
#grid > * div:has(> .revelation-pill) {
  display: flex !important;
  flex-wrap: nowrap !important;
  align-items: center !important;
  gap: 5px !important;
  white-space: nowrap !important;
}
#grid > * .revelation-pill {
  font-size: 0.58rem !important;
  padding: 2px 6px !important;
  letter-spacing: 0.03em !important;
  white-space: nowrap !important;
  flex-shrink: 0 !important;
}
#grid > * .revelation-pill.miracle-pill,
#grid > * [class*="miracle"]:not(#grid > *) {
  font-size: 0.56rem !important;
  padding: 2px 6px !important;
  border-radius: 999px !important;
  white-space: nowrap !important;
  flex-shrink: 0 !important;
  border: 1px solid rgba(240, 198, 103, 0.44) !important;
  background: rgba(240, 198, 103, 0.10) !important;
  color: var(--v5-gold) !important;
  -webkit-text-fill-color: var(--v5-gold) !important;
  box-shadow: none !important;
}

/* Responsive mobile / tablette etroite */
@media (max-width: 719px) {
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

// Nettoyer les anciens blocs V4 / V5 partout dans le document
html = html.replace(/\/\* UI_CLEAN_V4_START \*\/[\s\S]*?\/\* UI_CLEAN_V4_END \*\//g, '');
html = html.replace(/\/\* UI_DESIGN_V5_START \*\/[\s\S]*?\/\* UI_DESIGN_V5_END \*\//g, '');

// Injecter le CSS V5.4 dans <head> (avant </head>) pour supprimer tout FOUC au chargement
const headCloseIdx = html.indexOf('</head>');
if (headCloseIdx !== -1) {
  const styleInHeadIdx = html.lastIndexOf('</style>', headCloseIdx);
  if (styleInHeadIdx !== -1) {
    html = html.slice(0, styleInHeadIdx) + '\n' + cssV54 + '\n' + html.slice(styleInHeadIdx);
  } else {
    html = html.slice(0, headCloseIdx) + '<style>\n' + cssV54 + '\n</style>\n' + html.slice(headCloseIdx);
  }
  console.log('1/5 CSS Design V5.4 injecte dans <head> (zero FOUC des le 1er affichage).');
} else {
  const idxLastStyle = html.lastIndexOf('</style>');
  html = html.slice(0, idxLastStyle) + '\n' + cssV54 + '\n' + html.slice(idxLastStyle);
  console.log('1/5 CSS Design V5.4 injecte.');
}

// 3. Verifier le placeholder statique Khatm dans <header> avec min-height inline (CLS = 0)
if (!html.includes('id="khatmPlannerWidgetV77"')) {
  const idxApp = html.indexOf('id="appInstallBtnEl"');
  const headerEndIdx = idxApp !== -1 ? html.indexOf('</header>', idxApp) : html.indexOf('</header>');
  if (headerEndIdx !== -1) {
    html = html.slice(0, headerEndIdx) + '      <div id="khatmPlannerWidgetV77" class="notranslate" translate="no" style="min-height:234px;"></div>\n    ' + html.slice(headerEndIdx);
    console.log('2/5 Placeholder statique Khatm ajoute avec min-height:234px (CLS = 0).');
  }
} else {
  html = html.replace(
    /<div\s+id="khatmPlannerWidgetV77"[^>]*>/i,
    '<div id="khatmPlannerWidgetV77" class="notranslate" translate="no" style="min-height:234px;">'
  );
  console.log('2/5 Placeholder statique Khatm verrouille a min-height:234px (CLS = 0).');
}

// 4. Ajouter la traduction ES dans le dictionnaire Khatm si absente + mettre a jour le rendu JS Khatm V5.4
const khatmDictMarker = 'termine: "🎉 Khatm Completed!"';
const idxEnTermine = html.indexOf(khatmDictMarker);
if (idxEnTermine !== -1) {
  const idxEnBlockEnd = html.indexOf('},', idxEnTermine);
  if (idxEnBlockEnd !== -1) {
    const nextSnippet = html.slice(idxEnBlockEnd, idxEnBlockEnd + 160);
    if (!/\bes\s*:\s*\{/.test(nextSnippet)) {
      const esBlock = '},\n    es: {\n' +
        '      m1: "🗓️ 1 Mes (208 v./d)", m4: "🗓️ 4 Meses (52 v./d)", m6: "🗓️ 6 Meses (35 v./d)", m12: "🗓️ 12 Meses (18 v./d)",\n' +
        '      ordRev: "📜 Orden: Revelación",\n' +
        '      ordAsc: "⬆️ Orden: Ascendente (1➔114)",\n' +
        '      ordDesc: "⬇️ Orden: Descendente (114➔1)",\n' +
        '      jours: "d. restantes",\n' +
        '      termine: "🎉 ¡Khatm completado!",\n' +
        '      objJour: "Objetivo del día :",\n' +
        '      reprendre: "📖 Reanudar :",\n' +
        '      validerEtape: "✅ Validar etapa",\n' +
        '      memoriserIci: "📍 Memorizar",\n' +
        '      sourateSuiv: "⏭️ Sig. :",\n' +
        '      reset: "↺"\n' +
        '    },';
      html = html.slice(0, idxEnBlockEnd) + esBlock + html.slice(idxEnBlockEnd + 2);
      console.log('3a/5 Traduction espagnole (es) ajoutee au dictionnaire Khatm.');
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
          .replace(/v\\.\\/j\\b/g, 'v./d');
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
      validerEtape: 'Validar etapa'
    };
    var _useEsFallback = (lang === 'es' && (!t || !t.validerEtape || /Valider/i.test(t.validerEtape)));
    var _ordRaw = ord === 'revelation'
      ? (_useEsFallback ? _tEs.ordRev : t.ordRev)
      : (ord === 'decroissant' ? (_useEsFallback ? _tEs.ordDesc : t.ordDesc) : (_useEsFallback ? _tEs.ordAsc : t.ordAsc));
    var _ordLbl = _cleanOrder(_ordRaw);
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
    var _planLbl = m + ' ' + (m === 1 ? _mPair[0] : _mPair[1]) + ' · ' + _ordLbl;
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
    var _resumeClean = _stripEmo(_useEsFallback ? _tEs.reprendre : t.reprendre).replace(/[:\\s]+$/, '');
    var _validerClean = _stripEmo(_useEsFallback ? _tEs.validerEtape : t.validerEtape);
    var _objJourTxt = _useEsFallback ? _tEs.objJour : t.objJour;
    var _joursTxt = _useEsFallback ? _tEs.jours : t.jours;
    var _termineTxt = _useEsFallback ? _tEs.termine : t.termine;
    var _gearSvg = '<svg class="kv5-gear" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';
    var _chevSvg = '<svg class="kv5-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>';
    var _metaHtml = estTermine
      ? '<span class="kv5-meta-pct">100%</span><span>6 236 / 6 236 · ' + _termineTxt + '</span>'
      : '<span>' + versetsValides + ' / 6 236</span><span class="kv5-meta-pct">' + pct + '%</span><span>~' + joursRestants + ' ' + _joursTxt + '</span>';

    widget.innerHTML =
      '<div class="kv5-card">' +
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
              '<span class="kv5-badge">' + posInfo.s + ':' + posInfo.v + '</span>' +
            '</div>' +
            '<div class="kv5-goal">' + _objJourTxt + ' <strong>' + nomSourateCible + ' (' + cibleInfo.s + ':' + cibleInfo.v + ')</strong></div>' +
            '<div class="kv5-track"><div class="kv5-fill" style="width:' + _prevW + '%;"></div></div>' +
          '</div>' +
          '<div class="kv5-acts">' +
            '<a href="' + urlReprise + '" class="kv5-pri" data-khatm-act="resume" data-target-s="' + posInfo.s + '" data-target-v="' + posInfo.v + '">' + _resumeClean + ' · ' + posInfo.s + ':' + posInfo.v + ' →</a>' +
            '<button type="button" class="kv5-sec' + (_justDone ? ' is-done' : '') + '" data-khatm-act="step-day">' + (_justDone ? ('✓ +' + vParJour) : (_validerClean + ' (+' + vParJour + ')')) + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="kv5-drawer' + (_isSetOpen ? ' open' : '') + '">' +
          '<div class="kv5-drawer-inner">' +
            '<div class="kv5-set">' +
              '<div class="kv5-setl">' +
                '<select class="khatm-reciter-select" data-khatm-sel="months">' + _cleanOpts(construireOptionsMoisKhatmV2(lang, m)) + '</select>' +
                '<select class="khatm-reciter-select" data-khatm-sel="order">' +
                  '<option value="revelation"' + (ord === 'revelation' ? ' selected="selected"' : '') + '>' + _cleanOrder(_useEsFallback ? _tEs.ordRev : t.ordRev) + '</option>' +
                  '<option value="croissant"' + (ord === 'croissant' ? ' selected="selected"' : '') + '>' + _cleanOrder(_useEsFallback ? _tEs.ordAsc : t.ordAsc) + '</option>' +
                  '<option value="decroissant"' + (ord === 'decroissant' ? ' selected="selected"' : '') + '>' + _cleanOrder(_useEsFallback ? _tEs.ordDesc : t.ordDesc) + '</option>' +
                '</select>' +
                _cleanOpts(controlePositionHtml) +
              '</div>' +
              '<button type="button" class="kv5-rst" data-khatm-act="reset" title="Reset">' + (_stripEmo(t.reset) || '↺') + '</button>' +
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
  console.log('3b/5 Widget Khatm V5.4 mis a jour (ES complet + tiroir ouvert sur PC).');
} else {
  console.warn('3b/5 ATTENTION : Ancres JS Khatm non trouvees.');
}

// 5. Forcer l'or champagne directement sur les noeuds arabes de #grid + compactage badges miracle
const gridHelperScript = `
/* UI_V52_MIRACLE_SHORT_START */
(function(){
  function hasDirectArabicText(el){
    for (var i = 0; i < el.childNodes.length; i++) {
      var n = el.childNodes[i];
      if (n.nodeType === 3 && /[\\u0600-\\u06FF]/.test(n.textContent || '')) {
        return true;
      }
    }
    return false;
  }
  function paintGold(el, isHover){
    var hex = isHover ? '#fde68a' : '#f0c667';
    el.style.setProperty('color', hex, 'important');
    el.style.setProperty('-webkit-text-fill-color', hex, 'important');
    el.style.setProperty('background', 'transparent', 'important');
    el.style.setProperty('background-image', 'none', 'important');
    el.style.setProperty('-webkit-background-clip', 'border-box', 'important');
  }
  function enhanceSurahCards(){
    document.querySelectorAll('#grid .miracle-pill').forEach(function(el){
      var txt = (el.textContent || '').trim();
      if (/MIRACLE\\s*\\(/i.test(txt)) {
        el.textContent = txt.replace(/MIRACLE\\s*\\(([^)]+)\\)/i, '$1').replace(/\\s+/g, ' ').trim();
      }
    });
    document.querySelectorAll('#grid > *').forEach(function(card){
      var all = card.querySelectorAll('*');
      var arTargets = [];
      for (var i = 0; i < all.length; i++) {
        if (hasDirectArabicText(all[i])) {
          all[i].classList.add('v54-ar-gold');
          paintGold(all[i], false);
          arTargets.push(all[i]);
        }
      }
      if (arTargets.length && !card.dataset.v54HoverBound) {
        card.dataset.v54HoverBound = '1';
        card.addEventListener('mouseenter', function(){
          for (var j = 0; j < arTargets.length; j++) paintGold(arTargets[j], true);
        });
        card.addEventListener('mouseleave', function(){
          for (var j = 0; j < arTargets.length; j++) paintGold(arTargets[j], false);
        });
      }
    });
    var guideEl = document.getElementById('guideGridEl');
    if (guideEl && /devient\\s+nombreuse/i.test(guideEl.innerHTML)) {
      guideEl.innerHTML = guideEl.innerHTML.replace(/devient\\s+nombreuse[\\s,;:]*entre\\s+[aà]\\s+M[eé]dine/gi, "s'établit à Médine");
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', enhanceSurahCards);
  } else {
    enhanceSurahCards();
  }
  var gridEl = document.getElementById('grid');
  if (gridEl && window.MutationObserver) {
    new MutationObserver(enhanceSurahCards).observe(gridEl, { childList: true, subtree: true });
  }
})();
/* UI_V52_MIRACLE_SHORT_END */
`;

html = html.replace(/\/\* UI_V52_MIRACLE_SHORT_START \*\/[\s\S]*?\/\* UI_V52_MIRACLE_SHORT_END \*\//g, '');
const lastScriptClose = html.lastIndexOf('</script>');
if (lastScriptClose !== -1) {
  html = html.slice(0, lastScriptClose) + '\n' + gridHelperScript + '\n' + html.slice(lastScriptClose);
  console.log('4/5 Or champagne force sur chaque noeud arabe de #grid + hover dore.');
}

// 6. Correction de la coquille dans la carte Medinoise (HTML + dictionnaires JS)
const beforeTypo = html;
html = html.replace(/devient\s+nombreuse[\s,;:]*entre\s+[aà]\s+M[eé]dine/gi, "s'établit à Médine");
html = html.replace(/devient\s+nombreuse[\s,;:]*entre\s+[aà]\s+M\\u00e9dine/gi, "s'\\u00e9tablit \\u00e0 M\\u00e9dine");
if (html !== beforeTypo) {
  console.log('5/5 Coquille corrigee dans la carte Medinoise.');
} else {
  console.log('5/5 Fallback DOM actif pour la carte Medinoise.');
}

fs.writeFileSync(file, html, 'utf8');
console.log('>>> SUCCES : Patch Design V5.4 applique sur site/index.html !');
