const fs = require('fs');
const path = require('path');
const vm = require('vm');

const siteDir = path.join('site');
const indexFile = path.join(siteDir, 'index.html');
const aProposFile = path.join(siteDir, 'a-propos.html');
const contactFile = path.join(siteDir, 'contact.html');
const actualitesFile = path.join(siteDir, 'actualites.html');
const mentionsFile = path.join(siteDir, 'mentions-legales.html');
const workerFile = path.join(siteDir, '_worker.js');
const swFile = path.join(siteDir, 'sw.js');

if (!fs.existsSync(indexFile)) {
  console.error('ERREUR : site/index.html introuvable.');
  console.error('Lance ce script depuis C:\\Users\\anoua\\OneDrive\\Bureau\\site-coran');
  process.exit(1);
}


function validateInlineScripts(html, label) {
  const re = /<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi;
  let m, idx = 0;
  while ((m = re.exec(html)) !== null) {
    const code = (m[1] || '').trim();
    if (!code) continue;
    idx++;
    try {
      new vm.Script(code, { filename: label + '#script' + idx });
    } catch (err) {
      console.error('ERREUR SYNTAXE JS DANS ' + label + ' (bloc #' + idx + ') :', err.message);
      process.exit(1);
    }
  }
}

function backupOnce(filePath, suffix) {
  const bak = filePath + suffix;
  if (fs.existsSync(filePath) && !fs.existsSync(bak)) {
    fs.writeFileSync(bak, fs.readFileSync(filePath, 'utf8'), 'utf8');
  }
}

// =========================================================================
// 1. CSS COMMUN AD GRANTS V2 (1 LIGNE PROPRE, ZERO CHEVAUCHEMENT, 100% OLED)
// =========================================================================
const ADGRANTS_V2_CSS = `
/* CT_ADGRANTS_V2_START */
#ctNightToggleBtn {
  position: fixed !important;
  top: 12px !important;
  right: 14px !important;
  left: auto !important;
  z-index: 999999 !important;
  display: inline-flex !important;
  align-items: center !important;
  justify-content: center !important;
  gap: 6px !important;
  height: 32px !important;
  padding: 0 11px !important;
  border-radius: 999px !important;
  background: rgba(7, 16, 30, 0.90) !important;
  border: 1px solid rgba(234, 179, 8, 0.38) !important;
  color: #e2e8f0 !important;
  -webkit-text-fill-color: #e2e8f0 !important;
  font-family: inherit !important;
  font-size: 0.72rem !important;
  font-weight: 700 !important;
  line-height: 1 !important;
  white-space: nowrap !important;
  cursor: pointer !important;
  visibility: visible !important;
  opacity: 1 !important;
  box-sizing: border-box !important;
}
#ctNightToggleBtn svg {
  width: 13px !important;
  height: 13px !important;
  flex-shrink: 0 !important;
  color: #eab308 !important;
}
html.ct-black-mode #ctNightToggleBtn {
  background: #0d0d10 !important;
  border-color: rgba(255, 255, 255, 0.16) !important;
  color: #cbb686 !important;
  -webkit-text-fill-color: #cbb686 !important;
  box-shadow: none !important;
}
html.ct-black-mode #ctNightToggleBtn svg {
  color: #cbb686 !important;
}

.ct-asso-nav {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  justify-content: space-between;
  gap: 8px 14px;
  max-width: 1120px;
  width: 100%;
  margin: 0 auto 14px auto;
  padding: 8px 14px;
  border-radius: 14px;
  background: rgba(7, 16, 30, 0.80);
  border: 1px solid rgba(125, 211, 252, 0.18);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-sizing: border-box;
  overflow-x: auto;
  scrollbar-width: none;
}
.ct-asso-nav::-webkit-scrollbar { display: none; }
.ct-asso-brand {
  display: inline-flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 10px;
  min-width: 0;
  color: #f1f5f9;
  text-decoration: none;
  font-size: 0.80rem;
  font-weight: 700;
  letter-spacing: 0.01em;
  flex-shrink: 0;
}
.ct-asso-badge {
  display: inline-block;
  flex-shrink: 0;
  font-size: 0.67rem;
  font-weight: 700;
  padding: 2px 8px;
  border-radius: 999px;
  background: rgba(56, 189, 248, 0.14);
  border: 1px solid rgba(56, 189, 248, 0.30);
  color: #bae6fd;
  white-space: nowrap;
}
.ct-asso-links {
  display: flex;
  flex-wrap: nowrap;
  align-items: center;
  gap: 4px 8px;
  flex-shrink: 0;
}
.ct-asso-links a {
  color: #cbd5e1;
  text-decoration: none;
  font-size: 0.78rem;
  font-weight: 600;
  padding: 5px 8px;
  border-radius: 8px;
  white-space: nowrap;
  transition: color 0.18s ease, background 0.18s ease;
}
.ct-asso-links a:hover,
.ct-asso-links a:focus-visible {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.08);
  outline: none;
}
.ct-asso-links a.ct-nav-cta {
  background: rgba(56, 189, 248, 0.16);
  border: 1px solid rgba(56, 189, 248, 0.36);
  color: #e0f2fe;
  padding: 5px 11px;
}

/* Bandeau associatif compact au-dessus de la grille (Google Ad Grants above-the-fold) */
.ct-asso-hero-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 10px 16px;
  max-width: 1120px;
  margin: 10px auto 14px auto;
  padding: 12px 16px;
  border-radius: 14px;
  background: rgba(7, 16, 30, 0.78);
  border: 1px solid rgba(125, 211, 252, 0.18);
  text-align: left;
  box-sizing: border-box;
}
.ct-asso-hero-strip-info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  flex: 1 1 320px;
}
.ct-asso-hero-strip-kicker {
  font-size: 0.70rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.07em;
  color: #7dd3fc;
}
.ct-asso-hero-strip-text {
  font-size: 0.84rem;
  line-height: 1.45;
  color: #cbd5e1;
}
.ct-asso-hero-strip-text strong {
  color: #f8fafc;
}
.ct-asso-hero-strip-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
}
.ct-strip-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 7px 12px;
  border-radius: 9px;
  font-size: 0.78rem;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(148, 163, 184, 0.28);
  color: #e2e8f0;
  transition: background 0.18s ease, border-color 0.18s ease;
}
.ct-strip-btn:hover {
  background: rgba(255, 255, 255, 0.10);
}
.ct-strip-btn.ct-strip-btn-accent {
  background: rgba(2, 132, 199, 0.24);
  border-color: rgba(56, 189, 248, 0.42);
  color: #f0f9ff;
}

.ct-asso-mission-section {
  max-width: 1120px;
  margin: 42px auto 26px auto;
  padding: 26px 24px;
  border-radius: 18px;
  background: rgba(7, 16, 30, 0.82);
  border: 1px solid rgba(125, 211, 252, 0.18);
  color: #e2e8f0;
  text-align: left;
  box-sizing: border-box;
}
.ct-asso-mission-kicker {
  display: inline-block;
  font-size: 0.74rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #7dd3fc;
  margin-bottom: 8px;
}
.ct-asso-mission-section h2 {
  margin: 0 0 12px 0;
  font-size: 1.32rem;
  line-height: 1.35;
  color: #f8fafc;
}
.ct-asso-mission-section p {
  margin: 0 0 15px 0;
  font-size: 0.94rem;
  line-height: 1.68;
  color: #cbd5e1;
  max-width: 78ch;
}
.ct-asso-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 14px;
  margin: 18px 0 20px 0;
}
.ct-asso-card {
  padding: 16px 18px;
  border-radius: 13px;
  background: rgba(15, 23, 42, 0.65);
  border: 1px solid rgba(148, 163, 184, 0.18);
}
.ct-asso-card .ct-card-date {
  display: inline-block;
  font-size: 0.72rem;
  font-weight: 700;
  color: #eab308;
  margin-bottom: 6px;
}
.ct-asso-card h3 {
  margin: 0 0 6px 0;
  font-size: 0.96rem;
  color: #f1f5f9;
}
.ct-asso-card p {
  margin: 0;
  font-size: 0.85rem;
  line-height: 1.58;
  color: #cbd5e1;
}
.ct-asso-cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 12px;
  margin-top: 18px;
}
.ct-btn-primary,
.ct-btn-secondary {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  padding: 10px 16px;
  border-radius: 10px;
  font-size: 0.86rem;
  font-weight: 700;
  text-decoration: none;
  transition: transform 0.15s ease, background 0.18s ease, border-color 0.18s ease;
}
.ct-btn-primary {
  background: #0284c7;
  color: #ffffff;
  border: 1px solid #38bdf8;
}
.ct-btn-primary:hover {
  background: #0369a1;
  transform: translateY(-1px);
}
.ct-btn-secondary {
  background: rgba(255, 255, 255, 0.05);
  color: #e2e8f0;
  border: 1px solid rgba(148, 163, 184, 0.28);
}
.ct-btn-secondary:hover {
  background: rgba(255, 255, 255, 0.10);
  transform: translateY(-1px);
}
.ct-asso-footer {
  max-width: 1120px;
  margin: 18px auto 34px auto;
  padding: 22px 24px;
  border-radius: 16px;
  background: rgba(4, 10, 20, 0.88);
  border: 1px solid rgba(148, 163, 184, 0.16);
  color: #cbd5e1;
  font-size: 0.84rem;
  line-height: 1.62;
  text-align: center;
  box-sizing: border-box;
}
.ct-asso-footer strong {
  color: #f8fafc;
}
.ct-asso-footer-links {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px 18px;
  margin: 12px 0;
}
.ct-asso-footer-links a {
  color: #93c5fd;
  text-decoration: none;
  font-weight: 600;
}
.ct-asso-footer-links a:hover {
  text-decoration: underline;
  color: #ffffff;
}
.ct-asso-footer-meta {
  font-size: 0.79rem;
  color: #94a3b8;
  margin: 6px 0 0 0;
}

/* Support RTL arabe */
[dir="rtl"].ct-asso-mission-section,
[dir="rtl"].ct-asso-hero-strip {
  text-align: right;
}

/* Adaptation 100% OLED Noir Pur (#000000) sans bleu/cyan */
html.ct-black-mode .ct-asso-nav,
html.ct-black-mode .ct-asso-hero-strip,
html.ct-black-mode .ct-asso-mission-section,
html.ct-black-mode .ct-asso-footer {
  background: #070709 !important;
  border-color: rgba(255, 255, 255, 0.09) !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
}
html.ct-black-mode .ct-asso-card {
  background: #0c0c10 !important;
  border-color: rgba(255, 255, 255, 0.08) !important;
}
html.ct-black-mode .ct-asso-badge,
html.ct-black-mode .ct-asso-links a.ct-nav-cta,
html.ct-black-mode .ct-strip-btn.ct-strip-btn-accent {
  background: #14120d !important;
  border-color: rgba(203, 182, 134, 0.34) !important;
  color: #e6d5a8 !important;
}
html.ct-black-mode .ct-asso-hero-strip-kicker,
html.ct-black-mode .ct-asso-mission-kicker,
html.ct-black-mode .ct-asso-card .ct-card-date,
html.ct-black-mode .ct-asso-footer-links a {
  color: #cbb686 !important;
}
html.ct-black-mode .ct-btn-primary {
  background: #1a1711 !important;
  border-color: rgba(203, 182, 134, 0.44) !important;
  color: #fff8e6 !important;
}
html.ct-black-mode .ct-btn-secondary,
html.ct-black-mode .ct-strip-btn {
  background: #111115 !important;
  border-color: rgba(255, 255, 255, 0.14) !important;
  color: #e4e4e7 !important;
}

/* Reserve anti-chevauchement avec le bouton Mode Noir/Normal en haut a droite */
@media (max-width: 1380px) {
  .ct-asso-nav {
    margin-top: 38px;
  }
}
@media (max-width: 860px) {
  .ct-asso-nav {
    flex-wrap: wrap;
    padding: 9px 12px;
    gap: 8px 10px;
    margin-top: 36px;
  }
  .ct-asso-links {
    flex-wrap: wrap;
    width: 100%;
    gap: 4px 6px;
  }
  .ct-asso-hero-strip {
    padding: 12px 13px;
  }
  .ct-asso-mission-section,
  .ct-asso-footer {
    padding: 18px 15px;
  }
  #ctNightToggleBtn {
    top: max(8px, env(safe-area-inset-top)) !important;
    right: 10px !important;
    height: 28px !important;
    padding: 0 9px !important;
    font-size: 0.68rem !important;
  }
}
/* CT_ADGRANTS_V2_END */
`;

// =========================================================================
// 2. HTML STATIQUE FRANCAIS POUR site/index.html (AVEC data-ct-i18n)
// =========================================================================
const INDEX_NAV_HTML = `<!-- CT_ADGRANTS_NAV_START -->
    <nav class="ct-asso-nav" id="ctAssoNav" aria-label="Navigation principale de l'association">
      <a href="/" class="ct-asso-brand">
        <span data-ct-i18n="brandShort">Institut Numérique Culture, Langues &amp; Textes</span>
        <span class="ct-asso-badge" data-ct-i18n="badge1901">Association Loi 1901</span>
      </a>
      <div class="ct-asso-links">
        <a href="/#grid" data-ct-i18n="navSurahs">114 Sourates</a>
        <a href="/a-propos" data-ct-i18n="navMission">Notre mission</a>
        <a href="/actualites" data-ct-i18n="navNews">Actualités 2026</a>
        <a href="/mentions-legales" data-ct-i18n="navLegal">Mentions légales</a>
        <a href="/contact" class="ct-nav-cta" data-ct-i18n="navContact">Nous contacter</a>
      </div>
    </nav>
<!-- CT_ADGRANTS_NAV_END -->`;

const INDEX_HERO_STRIP_HTML = `<!-- CT_ADGRANTS_HERO_STRIP_START -->
    <section class="ct-asso-hero-strip" id="ctAssoHeroStrip" aria-label="Présentation de l'association">
      <div class="ct-asso-hero-strip-info">
        <span class="ct-asso-hero-strip-kicker" data-ct-i18n="stripKicker">Association Loi 1901 à but non lucratif • 100 % gratuit &amp; sans publicité</span>
        <div class="ct-asso-hero-strip-text" data-ct-i18n="stripText">
          Édité par l'<strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> (Montpellier, France) — ressources libres pour l'étude du Coran, de la langue arabe et du Tafsir.
        </div>
      </div>
      <div class="ct-asso-hero-strip-actions">
        <a href="/a-propos" class="ct-strip-btn ct-strip-btn-accent" data-ct-i18n="ctaMission">Découvrir notre mission</a>
        <a href="/actualites" class="ct-strip-btn" data-ct-i18n="navNews">Actualités 2026</a>
        <a href="/contact" class="ct-strip-btn" data-ct-i18n="navContact">Nous contacter</a>
      </div>
    </section>
<!-- CT_ADGRANTS_HERO_STRIP_END -->`;

const INDEX_MISSION_AND_FOOTER_HTML = `<!-- CT_ADGRANTS_FOOTER_START -->
    <section class="ct-asso-mission-section" id="missionAssociation" aria-labelledby="missionTitleEl">
      <span class="ct-asso-mission-kicker" data-ct-i18n="stripKicker">Association Loi 1901 à but non lucratif • 100 % gratuit &amp; sans publicité</span>
      <h2 id="missionTitleEl" data-ct-i18n="assoFullName">Institut Numérique Culture, Langues et Textes Fondamentaux</h2>
      <p data-ct-i18n="missionDesc">
        <strong>corantafsir.com</strong> est un portail éducatif, linguistique et culturel d'intérêt général édité par l'association
        <strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> (siège social à Montpellier, France).
        Notre mission est de rendre l'étude des textes fondamentaux, de la langue arabe classique et de l'exégèse (Tafsir)
        accessible gratuitement au plus grand nombre, sans aucune publicité commerciale ni barrière financière.
      </p>
      <div class="ct-asso-grid">
        <article class="ct-asso-card">
          <span class="ct-card-date" data-ct-i18n="news1Date">Novembre 2026 • Mise à jour</span>
          <h3 data-ct-i18n="news1Title">Synchronisation audio mot-à-mot haute précision</h3>
          <p data-ct-i18n="news1Desc">Déploiement du suivi visuel synchronisé à 60 images/seconde sur les 6 236 versets, accompagné des règles de Tajwid et du mode lecture nocturne OLED.</p>
        </article>
        <article class="ct-asso-card">
          <span class="ct-card-date" data-ct-i18n="news2Date">Octobre 2026 • Ressources</span>
          <h3 data-ct-i18n="news2Title">Exégèse (Tafsir) et traductions en 8 langues</h3>
          <p data-ct-i18n="news2Desc">Enrichissement des fiches pédagogiques en français, anglais, espagnol, arabe, allemand, italien, indonésien et russe avec recherche directe par verset.</p>
        </article>
        <article class="ct-asso-card">
          <span class="ct-card-date" data-ct-i18n="news3Date">Septembre 2026 • Accès libre</span>
          <h3 data-ct-i18n="news3Title">Planificateur de lecture et application web (PWA)</h3>
          <p data-ct-i18n="news3Desc">Mise à disposition d'un outil de suivi de lecture personnalisé et d'une installation rapide sur mobile pour accompagner les étudiants au quotidien.</p>
        </article>
      </div>
      <div class="ct-asso-cta-row">
        <a href="/sourate-1-verset-1" class="ct-btn-primary" data-ct-i18n="ctaStart">Commencer l'étude (Sourate 1)</a>
        <a href="/a-propos" class="ct-btn-secondary" data-ct-i18n="ctaMission">Découvrir notre mission</a>
        <a href="/actualites" class="ct-btn-secondary" data-ct-i18n="ctaNews">Voir toutes les actualités 2026</a>
        <a href="/contact" class="ct-btn-secondary" data-ct-i18n="ctaContact">Contacter ou contribuer à l'Institut</a>
      </div>
    </section>

    <footer class="ct-asso-footer" id="ctAssoFooter" role="contentinfo">
      <div><strong>INSTITUT NUMÉRIQUE CULTURE, LANGUES ET TEXTES FONDAMENTAUX</strong></div>
      <div data-ct-i18n="footerSub">Association déclarée Loi 1901 à but non lucratif • Portail éducatif gratuit, sans publicité commerciale (sans AdSense)</div>
      <nav class="ct-asso-footer-links" aria-label="Liens institutionnels">
        <a href="/" data-ct-i18n="navHome">Accueil</a>
        <a href="/a-propos" data-ct-i18n="footerAbout">À propos &amp; Mission</a>
        <a href="/actualites" data-ct-i18n="navNews">Actualités 2026</a>
        <a href="/contact" data-ct-i18n="footerContact">Contact &amp; Bénévolat</a>
        <a href="/mentions-legales" data-ct-i18n="footerLegal">Mentions légales &amp; Confidentialité</a>
      </nav>
      <p class="ct-asso-footer-meta" data-ct-i18n="footerMeta">
        RNA : W343035331 • SIRET : 13288669800019 • Siège : Montpellier (34000), France (adresse postale complète communiquée sur demande) •
        Contact : <a href="mailto:contact@corantafsir.com" style="color:inherit;text-decoration:underline;">contact@corantafsir.com</a>
      </p>
    </footer>
<!-- CT_ADGRANTS_FOOTER_END -->`;

// =========================================================================
// 3. SCRIPT I18N (FR/EN/ES/AR) POUR site/index.html (CONSERVE LE HTML FR STATIQUE)
// =========================================================================
const INDEX_I18N_SCRIPT = `<!-- CT_ADGRANTS_I18N_START -->
<script>
(function(){
  if (window.__ctAdGrantsI18nV2) return;
  window.__ctAdGrantsI18nV2 = true;

  var DICT = {
    fr: {
      brandShort: "Institut Numérique Culture, Langues & Textes",
      badge1901: "Association Loi 1901",
      navHome: "Accueil",
      navSurahs: "114 Sourates",
      navMission: "Notre mission",
      navNews: "Actualités 2026",
      navLegal: "Mentions légales",
      navContact: "Nous contacter",
      stripKicker: "Association Loi 1901 à but non lucratif • 100 % gratuit & sans publicité",
      stripText: "Édité par l'<strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> (Montpellier, France) — ressources libres pour l'étude du Coran, de la langue arabe et du Tafsir.",
      assoFullName: "Institut Numérique Culture, Langues et Textes Fondamentaux",
      missionDesc: "<strong>corantafsir.com</strong> est un portail éducatif, linguistique et culturel d'intérêt général édité par l'association <strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> (siège social à Montpellier, France). Notre mission est de rendre l'étude des textes fondamentaux, de la langue arabe classique et de l'exégèse (Tafsir) accessible gratuitement au plus grand nombre, sans aucune publicité commerciale ni barrière financière.",
      news1Date: "Novembre 2026 • Mise à jour",
      news1Title: "Synchronisation audio mot-à-mot haute précision",
      news1Desc: "Déploiement du suivi visuel synchronisé à 60 images/seconde sur les 6 236 versets, accompagné des règles de Tajwid et du mode lecture nocturne OLED.",
      news2Date: "Octobre 2026 • Ressources",
      news2Title: "Exégèse (Tafsir) et traductions en 8 langues",
      news2Desc: "Enrichissement des fiches pédagogiques en français, anglais, espagnol, arabe, allemand, italien, indonésien et russe avec recherche directe par verset.",
      news3Date: "Septembre 2026 • Accès libre",
      news3Title: "Planificateur de lecture et application web (PWA)",
      news3Desc: "Mise à disposition d'un outil de suivi de lecture personnalisé et d'une installation rapide sur mobile pour accompagner les étudiants au quotidien.",
      ctaStart: "Commencer l'étude (Sourate 1)",
      ctaMission: "Découvrir notre mission",
      ctaNews: "Voir toutes les actualités 2026",
      ctaContact: "Contacter ou contribuer à l'Institut",
      footerSub: "Association déclarée Loi 1901 à but non lucratif • Portail éducatif gratuit, sans publicité commerciale (sans AdSense)",
      footerAbout: "À propos & Mission",
      footerContact: "Contact & Bénévolat",
      footerLegal: "Mentions légales & Confidentialité",
      footerMeta: "RNA : W343035331 • SIRET : 13288669800019 • Siège : Montpellier (34000), France (adresse postale complète communiquée sur demande) • Contact : <a href=\\"mailto:contact@corantafsir.com\\" style=\\"color:inherit;text-decoration:underline;\\">contact@corantafsir.com</a>"
    },
    en: {
      brandShort: "Digital Institute for Culture, Languages & Texts",
      badge1901: "French Nonprofit (1901)",
      navHome: "Home",
      navSurahs: "114 Surahs",
      navMission: "Our Mission",
      navNews: "2026 Updates",
      navLegal: "Legal Notice",
      navContact: "Contact Us",
      stripKicker: "Nonprofit Association (French Law 1901) • 100% Free & Ad-Free",
      stripText: "Published by <strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> (Montpellier, France) — open educational resources for studying the Qur'an, Classical Arabic, and Tafsir.",
      assoFullName: "Institut Numérique Culture, Langues et Textes Fondamentaux",
      missionDesc: "<strong>corantafsir.com</strong> is a free, ad-free educational, linguistic, and cultural portal published by the French nonprofit association <strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> (based in Montpellier, France). Our mission is to make the study of foundational texts, Classical Arabic, and exegesis (Tafsir) freely accessible to everyone without commercial ads or paywalls.",
      news1Date: "November 2026 • Release",
      news1Title: "High-Precision Word-by-Word Audio Sync",
      news1Desc: "60fps synchronized recitation tracking across all 6,236 verses, paired with Tajweed color rules and a pure black OLED night reading mode.",
      news2Date: "October 2026 • Resources",
      news2Title: "Exegesis (Tafsir) & Translations in 8 Languages",
      news2Desc: "Expanded study sheets in French, English, Spanish, Arabic, German, Italian, Indonesian, and Russian with instant direct verse search.",
      news3Date: "September 2026 • Open Access",
      news3Title: "Reading Planner & Mobile Web App (PWA)",
      news3Desc: "Custom Khatm reading schedule and quick mobile installation to support daily study with no account required.",
      ctaStart: "Start Studying (Surah 1)",
      ctaMission: "Discover Our Mission",
      ctaNews: "View All 2026 Updates",
      ctaContact: "Contact or Support the Institute",
      footerSub: "Registered French Nonprofit Association (Loi 1901) • Free educational portal, zero commercial advertising (no AdSense)",
      footerAbout: "About & Mission",
      footerContact: "Contact & Volunteering",
      footerLegal: "Legal Notice & Privacy",
      footerMeta: "RNA: W343035331 • SIRET: 13288669800019 • Headquarters: Montpellier (34000), France (full postal address available upon request) • Contact: <a href=\\"mailto:contact@corantafsir.com\\" style=\\"color:inherit;text-decoration:underline;\\">contact@corantafsir.com</a>"
    },
    es: {
      brandShort: "Instituto Digital de Cultura, Lenguas y Textos",
      badge1901: "Asociación sin ánimo de lucro",
      navHome: "Inicio",
      navSurahs: "114 Suras",
      navMission: "Nuestra misión",
      navNews: "Noticias 2026",
      navLegal: "Aviso legal",
      navContact: "Contacto",
      stripKicker: "Asociación sin ánimo de lucro (Ley 1901) • 100 % gratuito y sin anuncios",
      stripText: "Editado por <strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> (Montpellier, Francia) — recursos libres para el estudio del Corán, el árabe clásico y el Tafsir.",
      assoFullName: "Institut Numérique Culture, Langues et Textes Fondamentaux",
      missionDesc: "<strong>corantafsir.com</strong> es un portal educativo, lingüístico y cultural gratuito y sin publicidad editado por la asociación francesa sin ánimo de lucro <strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> (con sede en Montpellier, Francia). Nuestra misión es facilitar el acceso libre al estudio de los textos fundamentales, la lengua árabe clásica y la exégesis (Tafsir).",
      news1Date: "Noviembre 2026 • Novedad",
      news1Title: "Sincronización de audio palabra por palabra",
      news1Desc: "Seguimiento visual sincronizado a 60 fps en las 6 236 aleyas, junto con las reglas de Tajwid y el modo nocturno OLED negro puro.",
      news2Date: "Octubre 2026 • Recursos",
      news2Title: "Exégesis (Tafsir) y traducciones en 8 idiomas",
      news2Desc: "Ampliación de fichas pedagógicas en francés, inglés, español, árabe, alemán, italiano, indonesio y ruso con búsqueda directa por aleya.",
      news3Date: "Septiembre 2026 • Acceso libre",
      news3Title: "Planificador de lectura y aplicación web (PWA)",
      news3Desc: "Herramienta de seguimiento de lectura personalizada e instalación rápida en móvil para acompañar el estudio diario sin registro.",
      ctaStart: "Comenzar el estudio (Sura 1)",
      ctaMission: "Descubrir nuestra misión",
      ctaNews: "Ver todas las noticias 2026",
      ctaContact: "Contactar o colaborar con el Instituto",
      footerSub: "Asociación francesa sin ánimo de lucro (Ley 1901) • Portal educativo gratuito, sin publicidad comercial (sin AdSense)",
      footerAbout: "Acerca de y Misión",
      footerContact: "Contacto y Voluntariado",
      footerLegal: "Aviso legal y Privacidad",
      footerMeta: "RNA: W343035331 • SIRET: 13288669800019 • Sede: Montpellier (34000), Francia (dirección postal completa disponible bajo solicitud) • Contacto: <a href=\\"mailto:contact@corantafsir.com\\" style=\\"color:inherit;text-decoration:underline;\\">contact@corantafsir.com</a>"
    },
    ar: {
      brandShort: "المعهد الرقمي للثقافة واللغات والنصوص",
      badge1901: "جمعية غير ربحية (1901)",
      navHome: "الرئيسية",
      navSurahs: "114 سورة",
      navMission: "رسالتنا",
      navNews: "مستجدات 2026",
      navLegal: "إشعار قانوني",
      navContact: "تواصل معنا",
      stripKicker: "جمعية ثقافية غير ربحية (قانون 1901) • مجانية 100% وخالية من الإعلانات",
      stripText: "بوابة تعليمية تصدرها جمعية <strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> (مونبلييه، فرنسا) — موارد حرة لدراسة القرآن الكريم واللغة العربية والتفسير.",
      assoFullName: "المعهد الرقمي للثقافة واللغات والنصوص الأساسية (جمعية قانون 1901)",
      missionDesc: "<strong>corantafsir.com</strong> بوابة تعليمية ولغوية وثقافية مجانية غير ربحية تصدرها جمعية <strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> (مقرها مونبلييه، فرنسا). تهدف رسالتنا إلى إتاحة دراسة القرآن الكريم واللغة العربية الفصحى والتفسير للجميع مجاناً دون أي إعلانات تجارية.",
      news1Date: "نوفمبر 2026 • تحديث",
      news1Title: "مزامنة صوتية دقيقة كلمة بكلمة",
      news1Desc: "إطلاق التتبع البصري المتزامن بسرعة 60 إطاراً في الثانية على جميع الآيات (6236 آية) مع ألوان التجويد والوضع الليلي الأسود OLED.",
      news2Date: "أكتوبر 2026 • موارد",
      news2Title: "التفسير والترجمات بـ 8 لغات",
      news2Desc: "إثراء البطاقات التعليمية بالفرنسية والإنجليزية والإسبانية والعربية والألمانية والإيطالية والإندونيسية والروسية مع البحث المباشر بالآية.",
      news3Date: "سبتمبر 2026 • وصول مفتوح",
      news3Title: "مخطط الختمة وتطبيق الويب (PWA)",
      news3Desc: "توفير أداة مجانية لتنظيم الختمة وتثبيت البوابة على الهاتف لتيسير القراءة اليومية دون الحاجة لإنشاء حساب.",
      ctaStart: "ابدأ الدراسة (سورة الفاتحة)",
      ctaMission: "اكتشف رسالتنا",
      ctaNews: "عرض جميع مستجدات 2026",
      ctaContact: "تواصل مع المعهد أو ساهم معنا",
      footerSub: "جمعية فرنسية غير ربحية (قانون 1901) • بوابة تعليمية مجانية بدون إعلانات تجارية",
      footerAbout: "من نحن والرسالة",
      footerContact: "اتصل بنا والتطوع",
      footerLegal: "الشروط القانونية والخصوصية",
      footerMeta: "RNA: W343035331 • SIRET: 13288669800019 • المقر: مونبلييه (34000)، فرنسا (العنوان البريدي الكامل يُتاح عند الطلب) • البريد: <a href=\\"mailto:contact@corantafsir.com\\" style=\\"color:inherit;text-decoration:underline;\\">contact@corantafsir.com</a>"
    }
  };

  function resolveLang(raw) {
    var l = String(raw || '').toLowerCase().slice(0, 2);
    if (DICT[l]) return l;
    if (['de', 'it', 'id', 'ru'].indexOf(l) !== -1) return 'en';
    return 'fr';
  }

  function detectLang() {
    var activeBtn = document.querySelector('.lang-pill-btn.active[data-lang], [data-lang].active');
    if (activeBtn) return resolveLang(activeBtn.getAttribute('data-lang'));
    if (typeof window.currentLang === 'string' && window.currentLang) return resolveLang(window.currentLang);
    try {
      var saved = localStorage.getItem('coran_lang') || localStorage.getItem('ct_lang') || localStorage.getItem('lang');
      if (saved) return resolveLang(saved);
    } catch (e) {}
    return resolveLang(document.documentElement.lang || 'fr');
  }

  function applyAssoLang(langCode) {
    var lg = resolveLang(langCode);
    var pack = DICT[lg] || DICT.fr;
    try { localStorage.setItem('ct_asso_lang', lg); } catch (e) {}
    var nodes = document.querySelectorAll('[data-ct-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-ct-i18n');
      if (pack[key] != null) nodes[i].innerHTML = pack[key];
    }
    var rtl = (lg === 'ar');
    ['ctAssoNav', 'ctAssoHeroStrip', 'missionAssociation', 'ctAssoFooter'].forEach(function(id){
      var el = document.getElementById(id);
      if (el) el.setAttribute('dir', rtl ? 'rtl' : 'ltr');
    });
  }

  if (typeof window.changerLangueAccueil === 'function' && !window.changerLangueAccueil.__ctWrappedV2) {
    var origFn = window.changerLangueAccueil;
    window.changerLangueAccueil = function(lang) {
      var res = origFn.apply(this, arguments);
      setTimeout(function(){ applyAssoLang(lang); }, 10);
      return res;
    };
    window.changerLangueAccueil.__ctWrappedV2 = true;
  }

  document.addEventListener('click', function(e){
    var b = e.target && e.target.closest ? e.target.closest('[data-lang]') : null;
    if (b) {
      var l = b.getAttribute('data-lang');
      setTimeout(function(){ applyAssoLang(l); }, 25);
    }
  }, true);

  function bootI18n() {
    applyAssoLang(detectLang());
    setTimeout(function(){ applyAssoLang(detectLang()); }, 180);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootI18n);
  } else {
    bootI18n();
  }
})();
</script>
<!-- CT_ADGRANTS_I18N_END -->`;

// =========================================================================
// 4. MISE A JOUR PROPRE ET IDEMPOTENTE DE site/index.html
// =========================================================================
backupOnce(indexFile, '.bak-adgrants-v2');
let idxHtml = fs.readFileSync(indexFile, 'utf8');

// Purger toutes les anciennes injections V1 / V2 pour garantir 0 doublon
idxHtml = idxHtml.replace(/<style id="ctAdGrantsStyle">[\s\S]*?<\/style>\s*/g, '');
idxHtml = idxHtml.replace(/\/\* CT_ADGRANTS_V[12]_START \*\/[\s\S]*?\/\* CT_ADGRANTS_V[12]_END \*\//g, '');
idxHtml = idxHtml.replace(/<!-- CT_ADGRANTS_NAV_START -->[\s\S]*?<!-- CT_ADGRANTS_NAV_END -->\s*/g, '');
idxHtml = idxHtml.replace(/<!-- CT_ADGRANTS_HERO_STRIP_START -->[\s\S]*?<!-- CT_ADGRANTS_HERO_STRIP_END -->\s*/g, '');
idxHtml = idxHtml.replace(/<!-- CT_ADGRANTS_FOOTER_START -->[\s\S]*?<!-- CT_ADGRANTS_FOOTER_END -->\s*/g, '');
idxHtml = idxHtml.replace(/<!-- CT_ADGRANTS_I18N_START -->[\s\S]*?<!-- CT_ADGRANTS_I18N_END -->\s*/g, '');

// 4a. Injecter le CSS V2 juste avant </head>
const headClose = idxHtml.indexOf('</head>');
if (headClose === -1) {
  console.error('ERREUR : </head> introuvable dans site/index.html');
  process.exit(1);
}
idxHtml = idxHtml.slice(0, headClose) + '\n<style id="ctAdGrantsStyle">' + ADGRANTS_V2_CSS + '</style>\n' + idxHtml.slice(headClose);

// 4b. Placer <nav class="ct-asso-nav"> JUSTE AVANT <header class="hero"> (en tete de .wrapper.interface-layer)
const heroOpen = idxHtml.indexOf('<header class="hero">');
if (heroOpen !== -1) {
  idxHtml = idxHtml.slice(0, heroOpen) + INDEX_NAV_HTML + '\n    ' + idxHtml.slice(heroOpen);
} else {
  console.warn('AVERTISSEMENT : <header class="hero"> introuvable dans index.html');
}

// 4c. Placer le bandeau compact Mission + CTA JUSTE APRES </header> (above-the-fold)
const heroClose = idxHtml.indexOf('</header>');
if (heroClose !== -1) {
  const afterHero = heroClose + '</header>'.length;
  idxHtml = idxHtml.slice(0, afterHero) + '\n' + INDEX_HERO_STRIP_HTML + '\n' + idxHtml.slice(afterHero);
}

// 4d. Placer Mission complete + Actualites 2026 + Footer UNE SEULE FOIS juste avant la fermeture de .wrapper.interface-layer (avant #appInstallModal)
const legalWrapRe = /<div id="classicLegalWrap"[\s\S]*?<\/div>/;
if (legalWrapRe.test(idxHtml)) {
  idxHtml = idxHtml.replace(legalWrapRe, INDEX_MISSION_AND_FOOTER_HTML);
} else {
  const modalIdx = idxHtml.indexOf('<div class="app-modal-overlay" id="appInstallModal"');
  if (modalIdx !== -1) {
    const closeDivBeforeModal = idxHtml.lastIndexOf('</div>', modalIdx);
    if (closeDivBeforeModal !== -1) {
      idxHtml = idxHtml.slice(0, closeDivBeforeModal) + '\n' + INDEX_MISSION_AND_FOOTER_HTML + '\n  ' + idxHtml.slice(closeDivBeforeModal);
    } else {
      idxHtml = idxHtml.slice(0, modalIdx) + '\n' + INDEX_MISSION_AND_FOOTER_HTML + '\n' + idxHtml.slice(modalIdx);
    }
  }
}

// 4e. Injecter le script i18n juste avant </body>
const bodyClose = idxHtml.lastIndexOf('</body>');
if (bodyClose !== -1) {
  idxHtml = idxHtml.slice(0, bodyClose) + '\n' + INDEX_I18N_SCRIPT + '\n' + idxHtml.slice(bodyClose);
}

validateInlineScripts(idxHtml, 'site/index.html');
fs.writeFileSync(indexFile, idxHtml, 'utf8');
console.log('1/5 site/index.html corrige (<nav> en tete 1 ligne, bandeau hero Mission+CTA, footer unique en bas, i18n FR/EN/ES/AR).');

// =========================================================================
// 5. TEMPLATE INSTITUTIONNEL V2 (AERATION 72ch, BOUTON OLED + SELECTEUR LANGUE FR/EN/ES/AR)
// =========================================================================
function buildInstitutionalPage({ title, description, canonicalPath, activeNav, contentHtml, i18nMap }) {
  const navLink = (href, label, i18nKey, isCta) => {
    const active = href === activeNav ? ' style="color:#ffffff;text-decoration:underline;text-underline-offset:4px;"' : '';
    const cls = isCta ? ' class="ct-nav-cta"' : '';
    return `<a href="${href}"${cls}${active} data-ct-i18n="${i18nKey}">${label}</a>`;
  };

  const pageDictJson = JSON.stringify(i18nMap || {});

  const outHtml = `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <link rel="canonical" href="https://corantafsir.com${canonicalPath}">
  <meta name="robots" content="index, follow">
  <script>
    try { if (localStorage.getItem('corantafsir_oled_night') === '1') document.documentElement.classList.add('ct-black-mode'); } catch(e){}
  </script>
  <style>
    :root { color-scheme: dark; }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Plus Jakarta Sans", Arial, sans-serif;
      background: radial-gradient(circle at top, #0b1c33 0%, #040a14 55%, #02050a 100%);
      color: #e2e8f0;
      line-height: 1.75;
      padding: 18px 16px 44px 16px;
    }
    html.ct-black-mode body {
      background: #000000 !important;
      color: #d4d4d8 !important;
    }
    .page-wrap {
      max-width: 960px;
      margin: 0 auto;
    }
    .inst-lang-bar {
      display: flex;
      justify-content: flex-start;
      gap: 6px;
      margin: 0 auto 10px auto;
    }
    .inst-lang-btn {
      background: rgba(7, 16, 30, 0.80);
      border: 1px solid rgba(148, 163, 184, 0.24);
      color: #cbd5e1;
      border-radius: 999px;
      padding: 4px 10px;
      font-size: 0.74rem;
      font-weight: 700;
      cursor: pointer;
    }
    .inst-lang-btn.active {
      background: rgba(56, 189, 248, 0.18);
      border-color: rgba(56, 189, 248, 0.45);
      color: #ffffff;
    }
    html.ct-black-mode .inst-lang-btn {
      background: #0d0d10 !important;
      border-color: rgba(255, 255, 255, 0.14) !important;
      color: #a1a1aa !important;
    }
    html.ct-black-mode .inst-lang-btn.active {
      background: #17140d !important;
      border-color: rgba(203, 182, 134, 0.42) !important;
      color: #fff8e6 !important;
    }
    main.inst-card {
      background: rgba(7, 16, 30, 0.86);
      border: 1px solid rgba(125, 211, 252, 0.20);
      border-radius: 18px;
      padding: 36px 32px;
      margin: 18px 0 26px 0;
    }
    html.ct-black-mode main.inst-card {
      background: #070709 !important;
      border-color: rgba(255, 255, 255, 0.09) !important;
    }
    .inst-badge {
      display: inline-block;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 700;
      background: rgba(56, 189, 248, 0.14);
      border: 1px solid rgba(56, 189, 248, 0.34);
      color: #bae6fd;
      margin-bottom: 16px;
    }
    html.ct-black-mode .inst-badge {
      background: #14120d !important;
      border-color: rgba(203, 182, 134, 0.34) !important;
      color: #e6d5a8 !important;
    }
    h1 {
      margin: 0 0 18px 0;
      font-size: clamp(1.45rem, 3vw, 2rem);
      line-height: 1.28;
      color: #f8fafc;
      max-width: 42ch;
    }
    h2 {
      margin: 30px 0 12px 0;
      font-size: 1.18rem;
      color: #7dd3fc;
    }
    html.ct-black-mode h2 { color: #cbb686 !important; }
    main.inst-card p {
      margin: 0 0 16px 0;
      color: #cbd5e1;
      max-width: 72ch;
    }
    main.inst-card ul {
      display: flex;
      flex-direction: column;
      gap: 10px;
      margin: 0 0 20px 0;
      padding-left: 22px;
      color: #cbd5e1;
      max-width: 72ch;
    }
    main.inst-card[dir="rtl"] ul {
      padding-left: 0;
      padding-right: 22px;
    }
    main.inst-card li { margin: 0; line-height: 1.68; }
    .info-box {
      padding: 20px 22px;
      border-radius: 14px;
      background: rgba(15, 23, 42, 0.72);
      border: 1px solid rgba(148, 163, 184, 0.22);
      margin: 22px 0;
      line-height: 1.78;
    }
    html.ct-black-mode .info-box {
      background: #0d0d11 !important;
      border-color: rgba(255, 255, 255, 0.09) !important;
    }
    .mail-highlight {
      display: inline-block;
      font-size: 1.12rem;
      font-weight: 800;
      color: #38bdf8;
      text-decoration: none;
      margin-top: 4px;
    }
    html.ct-black-mode .mail-highlight { color: #e6d5a8 !important; }
    .mail-highlight:hover { text-decoration: underline; }
    .news-item {
      padding: 20px 22px;
      border-radius: 14px;
      background: rgba(15, 23, 42, 0.65);
      border: 1px solid rgba(148, 163, 184, 0.18);
      margin-bottom: 18px;
    }
    html.ct-black-mode .news-item {
      background: #0c0c10 !important;
      border-color: rgba(255, 255, 255, 0.08) !important;
    }
    .news-date {
      display: inline-block;
      font-size: 0.76rem;
      font-weight: 700;
      color: #eab308;
      margin-bottom: 6px;
    }
    html.ct-black-mode .news-date { color: #cbb686 !important; }
    .news-item h2 { margin: 0 0 10px 0; font-size: 1.08rem; color: #f8fafc; }
    .news-item p { margin: 0; }
    ${ADGRANTS_V2_CSS}
    @media (max-width: 640px) {
      main.inst-card { padding: 24px 18px; }
    }
  </style>
</head>
<body>
  <div class="page-wrap">
    <div class="inst-lang-bar" aria-label="Langue / Language">
      <button type="button" class="inst-lang-btn active" data-inst-lang="fr">FR</button>
      <button type="button" class="inst-lang-btn" data-inst-lang="en">EN</button>
      <button type="button" class="inst-lang-btn" data-inst-lang="es">ES</button>
      <button type="button" class="inst-lang-btn" data-inst-lang="ar">AR</button>
    </div>

    <nav class="ct-asso-nav" id="ctAssoNav" aria-label="Navigation principale de l'association">
      <a href="/" class="ct-asso-brand">
        <span data-ct-i18n="brandShort">Institut Numérique Culture, Langues &amp; Textes</span>
        <span class="ct-asso-badge" data-ct-i18n="badge1901">Association Loi 1901</span>
      </a>
      <div class="ct-asso-links">
        ${navLink('/', 'Accueil', 'navHome', false)}
        ${navLink('/a-propos', 'Notre mission', 'navMission', false)}
        ${navLink('/actualites', 'Actualités 2026', 'navNews', false)}
        ${navLink('/mentions-legales', 'Mentions légales', 'navLegal', false)}
        ${navLink('/contact', 'Nous contacter', 'navContact', true)}
      </div>
    </nav>

    <main class="inst-card" id="instMainCard">
      ${contentHtml}
    </main>

    <footer class="ct-asso-footer" id="ctAssoFooter" role="contentinfo">
      <div><strong>INSTITUT NUMÉRIQUE CULTURE, LANGUES ET TEXTES FONDAMENTAUX</strong></div>
      <div data-ct-i18n="footerSub">Association déclarée Loi 1901 à but non lucratif • Portail éducatif gratuit, sans publicité commerciale</div>
      <nav class="ct-asso-footer-links" aria-label="Liens institutionnels">
        <a href="/" data-ct-i18n="navHome">Accueil</a>
        <a href="/a-propos" data-ct-i18n="footerAbout">À propos &amp; Mission</a>
        <a href="/actualites" data-ct-i18n="navNews">Actualités 2026</a>
        <a href="/contact" data-ct-i18n="footerContact">Contact &amp; Bénévolat</a>
        <a href="/mentions-legales" data-ct-i18n="footerLegal">Mentions légales &amp; Confidentialité</a>
      </nav>
      <p class="ct-asso-footer-meta" data-ct-i18n="footerMeta">
        RNA : W343035331 • SIRET : 13288669800019 • Siège : Montpellier (34000), France (adresse postale complète communiquée sur demande) •
        Contact : <a href="mailto:contact@corantafsir.com" style="color:inherit;text-decoration:underline;">contact@corantafsir.com</a>
      </p>
    </footer>
  </div>

  <script>
  (function(){
    var STORAGE_OLED = 'corantafsir_oled_night';
    var SHARED_I18N = {
      fr: {
        brandShort: "Institut Numérique Culture, Langues & Textes",
        badge1901: "Association Loi 1901",
        navHome: "Accueil",
        navMission: "Notre mission",
        navNews: "Actualités 2026",
        navLegal: "Mentions légales",
        navContact: "Nous contacter",
        footerSub: "Association déclarée Loi 1901 à but non lucratif • Portail éducatif gratuit, sans publicité commerciale",
        footerAbout: "À propos & Mission",
        footerContact: "Contact & Bénévolat",
        footerLegal: "Mentions légales & Confidentialité",
        footerMeta: "RNA : W343035331 • SIRET : 13288669800019 • Siège : Montpellier (34000), France (adresse postale complète communiquée sur demande) • Contact : <a href=\\"mailto:contact@corantafsir.com\\" style=\\"color:inherit;text-decoration:underline;\\">contact@corantafsir.com</a>"
      },
      en: {
        brandShort: "Digital Institute for Culture, Languages & Texts",
        badge1901: "French Nonprofit (1901)",
        navHome: "Home",
        navMission: "Our Mission",
        navNews: "2026 Updates",
        navLegal: "Legal Notice",
        navContact: "Contact Us",
        footerSub: "Registered French Nonprofit Association (Loi 1901) • Free educational portal, zero commercial advertising",
        footerAbout: "About & Mission",
        footerContact: "Contact & Volunteering",
        footerLegal: "Legal Notice & Privacy",
        footerMeta: "RNA: W343035331 • SIRET: 13288669800019 • Headquarters: Montpellier (34000), France (full postal address available upon request) • Contact: <a href=\\"mailto:contact@corantafsir.com\\" style=\\"color:inherit;text-decoration:underline;\\">contact@corantafsir.com</a>"
      },
      es: {
        brandShort: "Instituto Digital de Cultura, Lenguas y Textos",
        badge1901: "Asociación sin ánimo de lucro",
        navHome: "Inicio",
        navMission: "Nuestra misión",
        navNews: "Noticias 2026",
        navLegal: "Aviso legal",
        navContact: "Contacto",
        footerSub: "Asociación francesa sin ánimo de lucro (Ley 1901) • Portal educativo gratuito, sin publicidad comercial",
        footerAbout: "Acerca de y Misión",
        footerContact: "Contacto y Voluntariado",
        footerLegal: "Aviso legal y Privacidad",
        footerMeta: "RNA: W343035331 • SIRET: 13288669800019 • Sede: Montpellier (34000), Francia (dirección postal completa disponible bajo solicitud) • Contacto: <a href=\\"mailto:contact@corantafsir.com\\" style=\\"color:inherit;text-decoration:underline;\\">contact@corantafsir.com</a>"
      },
      ar: {
        brandShort: "المعهد الرقمي للثقافة واللغات والنصوص",
        badge1901: "جمعية غير ربحية (1901)",
        navHome: "الرئيسية",
        navMission: "رسالتنا",
        navNews: "مستجدات 2026",
        navLegal: "إشعار قانوني",
        navContact: "تواصل معنا",
        footerSub: "جمعية فرنسية غير ربحية (قانون 1901) • بوابة تعليمية مجانية بدون إعلانات تجارية",
        footerAbout: "من نحن والرسالة",
        footerContact: "اتصل بنا والتطوع",
        footerLegal: "الشروط القانونية والخصوصية",
        footerMeta: "RNA: W343035331 • SIRET: 13288669800019 • المقر: مونبلييه (34000)، فرنسا (العنوان البريدي الكامل يُتاح عند الطلب) • البريد: <a href=\\"mailto:contact@corantafsir.com\\" style=\\"color:inherit;text-decoration:underline;\\">contact@corantafsir.com</a>"
      }
    };
    var PAGE_I18N = ${pageDictJson};
    var currentLang = 'fr';

    function isBlack() { return document.documentElement.classList.contains('ct-black-mode'); }

    function renderOledBtn(btn) {
      if (!btn) return;
      var on = isBlack();
      var lblOn = ({ fr: 'Mode normal', en: 'Normal mode', es: 'Modo normal', ar: 'الوضع العادي' })[currentLang] || 'Mode normal';
      var lblOff = ({ fr: 'Mode noir', en: 'Pure black', es: 'Modo negro', ar: 'وضع أسود' })[currentLang] || 'Mode noir';
      var moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
      var sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.innerHTML = (on ? sun : moon) + '<span>' + (on ? lblOn : lblOff) + '</span>';
    }

    function applyLang(lg) {
      currentLang = SHARED_I18N[lg] ? lg : 'fr';
      try { localStorage.setItem('ct_asso_lang', currentLang); } catch(e){}
      document.documentElement.lang = currentLang;
      var shared = SHARED_I18N[currentLang];
      var pagePack = PAGE_I18N[currentLang] || {};
      document.querySelectorAll('[data-ct-i18n]').forEach(function(el){
        var k = el.getAttribute('data-ct-i18n');
        if (pagePack[k] != null) el.innerHTML = pagePack[k];
        else if (shared[k] != null) el.innerHTML = shared[k];
      });
      var rtl = currentLang === 'ar';
      ['ctAssoNav', 'instMainCard', 'ctAssoFooter'].forEach(function(id){
        var el = document.getElementById(id);
        if (el) el.setAttribute('dir', rtl ? 'rtl' : 'ltr');
      });
      document.querySelectorAll('[data-inst-lang]').forEach(function(b){
        b.classList.toggle('active', b.getAttribute('data-inst-lang') === currentLang);
      });
      renderOledBtn(document.getElementById('ctNightToggleBtn'));
    }

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.id = 'ctNightToggleBtn';
    btn.className = 'notranslate';
    btn.setAttribute('translate', 'no');
    btn.addEventListener('click', function(){
      var next = !isBlack();
      document.documentElement.classList.toggle('ct-black-mode', next);
      try { localStorage.setItem(STORAGE_OLED, next ? '1' : '0'); } catch(e){}
      renderOledBtn(btn);
    });
    document.body.appendChild(btn);

    document.querySelectorAll('[data-inst-lang]').forEach(function(b){
      b.addEventListener('click', function(){ applyLang(b.getAttribute('data-inst-lang')); });
    });

    var initLang = 'fr';
    try {
      var saved = localStorage.getItem('ct_asso_lang') || localStorage.getItem('coran_lang') || '';
      if (SHARED_I18N[saved]) initLang = saved;
    } catch(e){}
    applyLang(initLang);
  })();
  </script>
</body>
</html>
`;
  validateInlineScripts(outHtml, canonicalPath);
  return outHtml;
}

// =========================================================================
// 6. REGENERATION DES 4 PAGES INSTITUTIONNELLES (FR STATIQUE + EN/ES/AR + OLED TOGGLE)
// =========================================================================

// 6a. site/a-propos.html
fs.writeFileSync(aProposFile, buildInstitutionalPage({
  title: 'À propos & Mission — Institut Numérique Culture, Langues et Textes Fondamentaux',
  description: 'Découvrez la mission éducative, culturelle et linguistique de l\'association Loi 1901 Institut Numérique Culture, Langues et Textes Fondamentaux (corantafsir.com).',
  canonicalPath: '/a-propos',
  activeNav: '/a-propos',
  contentHtml: `
      <span class="inst-badge" data-ct-i18n="pBadge">Association Loi 1901 à but non lucratif</span>
      <h1 data-ct-i18n="pTitle">INSTITUT NUMÉRIQUE CULTURE, LANGUES ET TEXTES FONDAMENTAUX</h1>
      <p data-ct-i18n="pIntro">
        L'<strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> est une association française à but non lucratif (Loi du 1er juillet 1901) basée à <strong>Montpellier (France)</strong>.
        Nous concevons et maintenons le portail libre d'accès <strong>corantafsir.com</strong> afin de faciliter l'étude rigoureuse, gratuite et multilingue du texte coranique, de la langue arabe classique et des commentaires exégétiques (Tafsir).
      </p>

      <h2 data-ct-i18n="pH2Mission">Notre mission d'intérêt général</h2>
      <ul data-ct-i18n="pListMission">
        <li><strong>Accès universel et gratuit :</strong> mettre à disposition les 114 sourates et 6 236 versets accompagnés de traductions de référence en 8 langues sans abonnement ni mur payant.</li>
        <li><strong>Pédagogie linguistique et phonétique :</strong> proposer un apprentissage progressif grâce à l'analyse mot-à-mot, au code couleur Tajwid et à la synchronisation audio-visuelle.</li>
        <li><strong>Transmission culturelle et exégétique :</strong> rendre compréhensible le contexte historique (ordre de révélation, sourates mecquoises et médinoises) et le Tafsir classique.</li>
        <li><strong>Indépendance et zéro publicité :</strong> notre portail n'affiche aucune publicité commerciale (aucun AdSense ni lien d'affiliation) et ne revend aucune donnée personnelle.</li>
      </ul>

      <h2 data-ct-i18n="pH2Tech">Nos engagements techniques et d'accessibilité</h2>
      <p data-ct-i18n="pTechDesc">
        Nos outils numériques sont développés pour offrir une lecture confortable à tous les publics : mode sombre OLED anti-fatigue visuelle, réglage de la taille du texte arabe, navigation clavier et application web installable (PWA).
      </p>

      <div class="info-box" data-ct-i18n="pLegalBox">
        <strong>Identification officielle de l'association :</strong><br>
        Dénomination : <strong>INSTITUT NUMÉRIQUE CULTURE, LANGUES ET TEXTES FONDAMENTAUX</strong><br>
        Statut juridique : Association déclarée (Loi 1901 à but non lucratif)<br>
        Numéro RNA : <strong>W343035331</strong> • Numéro SIRET : <strong>13288669800019</strong><br>
        Siège social : Montpellier (34000), Occitanie, France <em>(adresse postale complète communiquée sur simple demande)</em><br>
        Courriel officiel : <a href="mailto:contact@corantafsir.com" class="mail-highlight" style="font-size:0.95rem;">contact@corantafsir.com</a>
      </div>

      <div class="ct-asso-cta-row">
        <a href="/" class="ct-btn-primary" data-ct-i18n="pCta1">Explorer les 114 sourates</a>
        <a href="/actualites" class="ct-btn-secondary" data-ct-i18n="pCta2">Consulter nos actualités 2026</a>
        <a href="/contact" class="ct-btn-secondary" data-ct-i18n="pCta3">Contacter ou rejoindre l'Institut</a>
      </div>
  `,
  i18nMap: {
    fr: {
      pBadge: "Association Loi 1901 à but non lucratif",
      pTitle: "INSTITUT NUMÉRIQUE CULTURE, LANGUES ET TEXTES FONDAMENTAUX",
      pIntro: "L'<strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> est une association française à but non lucratif (Loi du 1er juillet 1901) basée à <strong>Montpellier (France)</strong>. Nous concevons et maintenons le portail libre d'accès <strong>corantafsir.com</strong> afin de faciliter l'étude rigoureuse, gratuite et multilingue du texte coranique, de la langue arabe classique et des commentaires exégétiques (Tafsir).",
      pH2Mission: "Notre mission d'intérêt général",
      pListMission: "<li><strong>Accès universel et gratuit :</strong> mettre à disposition les 114 sourates et 6 236 versets accompagnés de traductions de référence en 8 langues sans abonnement ni mur payant.</li><li><strong>Pédagogie linguistique et phonétique :</strong> proposer un apprentissage progressif grâce à l'analyse mot-à-mot, au code couleur Tajwid et à la synchronisation audio-visuelle.</li><li><strong>Transmission culturelle et exégétique :</strong> rendre compréhensible le contexte historique (ordre de révélation, sourates mecquoises et médinoises) et le Tafsir classique.</li><li><strong>Indépendance et zéro publicité :</strong> notre portail n'affiche aucune publicité commerciale (aucun AdSense ni lien d'affiliation) et ne revend aucune donnée personnelle.</li>",
      pH2Tech: "Nos engagements techniques et d'accessibilité",
      pTechDesc: "Nos outils numériques sont développés pour offrir une lecture confortable à tous les publics : mode sombre OLED anti-fatigue visuelle, réglage de la taille du texte arabe, navigation clavier et application web installable (PWA).",
      pCta1: "Explorer les 114 sourates",
      pCta2: "Consulter nos actualités 2026",
      pCta3: "Contacter ou rejoindre l'Institut"
    },
    en: {
      pBadge: "Registered French Nonprofit (Loi 1901)",
      pTitle: "INSTITUT NUMÉRIQUE CULTURE, LANGUES ET TEXTES FONDAMENTAUX",
      pIntro: "<strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> is a registered French nonprofit association based in <strong>Montpellier, France</strong>. We build and maintain <strong>corantafsir.com</strong> to make the study of the Qur'an, Classical Arabic, and Tafsir freely accessible in multiple languages.",
      pH2Mission: "Our Public-Interest Mission",
      pListMission: "<li><strong>Free Universal Access:</strong> all 114 surahs and 6,236 verses with reference translations in 8 languages, completely free with no paywall.</li><li><strong>Linguistic &amp; Phonetic Learning:</strong> progressive study tools featuring word-by-word analysis, Tajweed color rules, and synchronized audio recitation.</li><li><strong>Cultural &amp; Exegetical Clarity:</strong> accessible historical context (revelation order, Meccan and Medinan surahs) and classical Tafsir.</li><li><strong>Independence &amp; Zero Ads:</strong> strictly non-commercial (no AdSense, no affiliate links) and respectful of user privacy.</li>",
      pH2Tech: "Accessibility & Technical Commitments",
      pTechDesc: "Our tools are engineered for comfort and speed: pure black OLED night mode, adjustable Arabic font sizing, keyboard navigation, and installable mobile web app (PWA).",
      pCta1: "Explore All 114 Surahs",
      pCta2: "Read 2026 Updates",
      pCta3: "Contact or Volunteer"
    },
    es: {
      pBadge: "Asociación francesa sin ánimo de lucro (Ley 1901)",
      pTitle: "INSTITUT NUMÉRIQUE CULTURE, LANGUES ET TEXTES FONDAMENTAUX",
      pIntro: "<strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> es una asociación francesa sin ánimo de lucro con sede en <strong>Montpellier (Francia)</strong>. Desarrollamos <strong>corantafsir.com</strong> para facilitar el estudio libre, gratuito y multilingüe del Corán, el árabe clásico y el Tafsir.",
      pH2Mission: "Nuestra misión de interés general",
      pListMission: "<li><strong>Acceso universal y gratuito:</strong> las 114 suras y 6 236 aleyas con traducciones en 8 idiomas sin suscripciones ni barreras.</li><li><strong>Pedagogía lingüística:</strong> análisis palabra por palabra, reglas de Tajwid en color y recitación de audio sincronizada.</li><li><strong>Transmisión cultural y exegética:</strong> contexto histórico (orden de revelación) y comentarios clásicos (Tafsir).</li><li><strong>Independencia sin publicidad:</strong> sin anuncios comerciales ni AdSense, y sin venta de datos personales.</li>",
      pH2Tech: "Compromisos técnicos y accesibilidad",
      pTechDesc: "Diseñamos herramientas cómodas para todos: modo oscuro OLED negro puro, ajuste del tamaño del texto árabe, navegación por teclado y aplicación web instalable (PWA).",
      pCta1: "Explorar las 114 suras",
      pCta2: "Ver noticias 2026",
      pCta3: "Contactar o colaborar"
    },
    ar: {
      pBadge: "جمعية فرنسية غير ربحية (قانون 1901)",
      pTitle: "المعهد الرقمي للثقافة واللغات والنصوص الأساسية",
      pIntro: "<strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> جمعية فرنسية غير ربحية مقرها <strong>مونبلييه (فرنسا)</strong>، تُشرف على البوابة المفتوحة <strong>corantafsir.com</strong> لتيسير دراسة القرآن الكريم واللغة العربية والتفسير مجاناً بعدة لغات.",
      pH2Mission: "رسالتنا التعليمية والثقافية",
      pListMission: "<li><strong>إتاحة مجانية للجميع:</strong> جميع السور (114 سورة و6236 آية) مع ترجمات معتمدة بـ 8 لغات دون أي اشتراك مدفوع.</li><li><strong>منهجية لغوية وصوتية:</strong> التحليل كلمة بكلمة، ألوان أحكام التجويد، والمزامنة الصوتية الدقيقة مع التلاوة.</li><li><strong>توضيح التفسير والسياق:</strong> تقديم التفسير الميسّر وترتيب النزول (المكي والمدني) بأسلوب واضح.</li><li><strong>استقلالية تامة دون إعلانات:</strong> خالية تماماً من الإعلانات التجارية (بدون AdSense) وتحترم خصوصية الزوار.</li>",
      pH2Tech: "التزاماتنا التقنية وإمكانية الوصول",
      pTechDesc: "صُممت البوابة لتوفير قراءة مريحة للجميع: وضع ليلي أسود OLED مريح للعين، تكبير وتصغير الخط العربي، وتطبيق ويب قابل للتثبيت (PWA).",
      pCta1: "تصفح السور الـ 114",
      pCta2: "اطلع على مستجدات 2026",
      pCta3: "تواصل مع المعهد"
    }
  }
}), 'utf8');
console.log('2/5 site/a-propos.html mis a jour (72ch, bouton OLED, i18n FR/EN/ES/AR).');

// 6b. site/contact.html
fs.writeFileSync(contactFile, buildInstitutionalPage({
  title: 'Contact & Bénévolat — Institut Numérique Culture, Langues et Textes Fondamentaux',
  description: 'Contactez l\'association Institut Numérique Culture, Langues et Textes Fondamentaux pour toute question pédagogique, correction linguistique ou contribution bénévole.',
  canonicalPath: '/contact',
  activeNav: '/contact',
  contentHtml: `
      <span class="inst-badge" data-ct-i18n="pBadge">Contact officiel &amp; Contributions</span>
      <h1 data-ct-i18n="pTitle">Contactez notre Institut</h1>
      <p data-ct-i18n="pIntro">
        Vous avez une question sur notre mission éducative, souhaitez signaler une coquille linguistique, proposer une amélioration d'accessibilité ou contribuer bénévolement au portail <strong>corantafsir.com</strong> ?
        Notre équipe associative vous répond directement par courriel.
      </p>

      <div class="info-box" style="text-align:center;">
        <div style="font-size:0.86rem;color:#94a3b8;margin-bottom:4px;" data-ct-i18n="pMailLabel">Courriel officiel de l'association :</div>
        <a href="mailto:contact@corantafsir.com" class="mail-highlight">contact@corantafsir.com</a>
        <div style="font-size:0.82rem;color:#94a3b8;margin-top:8px;" data-ct-i18n="pDelay">Délai moyen de réponse : 48 à 72 heures ouvrées.</div>
      </div>

      <h2 data-ct-i18n="pH2Reasons">Pour quels motifs nous écrire ?</h2>
      <ul data-ct-i18n="pListReasons">
        <li><strong>Questions pédagogiques &amp; linguistiques :</strong> demandes d'informations sur les traductions, les commentaires (Tafsir) ou les outils d'étude mot-à-mot.</li>
        <li><strong>Signalement d'erreur ou support technique :</strong> signaler un problème d'affichage mobile, un lien cassé ou un décalage audio sur un verset.</li>
        <li><strong>Bénévolat &amp; partenariats éducatifs :</strong> relecture linguistique, traduction, accessibilité numérique ou collaborations culturelles.</li>
        <li><strong>Demandes institutionnelles &amp; légales :</strong> communication de l'adresse postale complète du siège social, RGPD ou presse.</li>
      </ul>

      <div class="info-box">
        <strong>INSTITUT NUMÉRIQUE CULTURE, LANGUES ET TEXTES FONDAMENTAUX</strong><br>
        Association Loi 1901 à but non lucratif • RNA : <strong>W343035331</strong> • SIRET : <strong>13288669800019</strong><br>
        Siège social : Montpellier (34000), France <em>(adresse postale complète communiquée sur demande par courriel)</em>
      </div>

      <div class="ct-asso-cta-row">
        <a href="mailto:contact@corantafsir.com?subject=Contact%20Institut%20-%20corantafsir.com" class="ct-btn-primary" data-ct-i18n="pCta1">Envoyer un e-mail à l'Institut</a>
        <a href="/a-propos" class="ct-btn-secondary" data-ct-i18n="pCta2">Découvrir notre mission</a>
        <a href="/" class="ct-btn-secondary" data-ct-i18n="pCta3">Retour à la bibliothèque</a>
      </div>
  `,
  i18nMap: {
    fr: {
      pBadge: "Contact officiel & Contributions",
      pTitle: "Contactez notre Institut",
      pIntro: "Vous avez une question sur notre mission éducative, souhaitez signaler une coquille linguistique, proposer une amélioration d'accessibilité ou contribuer bénévolement au portail <strong>corantafsir.com</strong> ? Notre équipe associative vous répond directement par courriel.",
      pMailLabel: "Courriel officiel de l'association :",
      pDelay: "Délai moyen de réponse : 48 à 72 heures ouvrées.",
      pH2Reasons: "Pour quels motifs nous écrire ?",
      pListReasons: "<li><strong>Questions pédagogiques &amp; linguistiques :</strong> demandes d'informations sur les traductions, les commentaires (Tafsir) ou les outils d'étude mot-à-mot.</li><li><strong>Signalement d'erreur ou support technique :</strong> signaler un problème d'affichage mobile, un lien cassé ou un décalage audio sur un verset.</li><li><strong>Bénévolat &amp; partenariats éducatifs :</strong> relecture linguistique, traduction, accessibilité numérique ou collaborations culturelles.</li><li><strong>Demandes institutionnelles &amp; légales :</strong> communication de l'adresse postale complète du siège social, RGPD ou presse.</li>",
      pCta1: "Envoyer un e-mail à l'Institut",
      pCta2: "Découvrir notre mission",
      pCta3: "Retour à la bibliothèque"
    },
    en: {
      pBadge: "Official Contact & Contributions",
      pTitle: "Contact Our Institute",
      pIntro: "Have a question about our educational mission, want to report a linguistic typo, suggest an accessibility improvement, or volunteer for <strong>corantafsir.com</strong>? Reach out directly by email.",
      pMailLabel: "Official association email:",
      pDelay: "Average response time: 48 to 72 business hours.",
      pH2Reasons: "How can we help?",
      pListReasons: "<li><strong>Educational &amp; Linguistic Inquiries:</strong> questions about translations, Tafsir commentaries, or word-by-word tools.</li><li><strong>Bug Reports &amp; Technical Support:</strong> report a mobile layout issue, broken link, or verse audio sync discrepancy.</li><li><strong>Volunteering &amp; Partnerships:</strong> proofreading, translation, accessibility, or educational collaborations.</li><li><strong>Institutional &amp; Legal Requests:</strong> full postal headquarters address on request, privacy (GDPR), or press.</li>",
      pCta1: "Email the Institute",
      pCta2: "Discover Our Mission",
      pCta3: "Back to the Library"
    },
    es: {
      pBadge: "Contacto oficial y Contribuciones",
      pTitle: "Contacta con nuestro Instituto",
      pIntro: "¿Tienes preguntas sobre nuestra misión educativa, deseas señalar un error lingüístico o colaborar como voluntario en <strong>corantafsir.com</strong>? Escríbenos directamente.",
      pMailLabel: "Correo oficial de la asociación:",
      pDelay: "Tiempo medio de respuesta: 48 a 72 horas laborables.",
      pH2Reasons: "¿Por qué motivos escribirnos?",
      pListReasons: "<li><strong>Consultas pedagógicas y lingüísticas:</strong> dudas sobre traducciones, Tafsir o herramientas palabra por palabra.</li><li><strong>Soporte técnico:</strong> informar de un error visual móvil, enlace roto o desfase de audio.</li><li><strong>Voluntariado y colaboraciones:</strong> revisión lingüística, traducción o accesibilidad.</li><li><strong>Consultas institucionales y legales:</strong> dirección postal completa bajo solicitud o privacidad.</li>",
      pCta1: "Enviar un correo al Instituto",
      pCta2: "Descubrir nuestra misión",
      pCta3: "Volver a la biblioteca"
    },
    ar: {
      pBadge: "التواصل الرسمي والمساهمة",
      pTitle: "تواصل مع معهدنا",
      pIntro: "هل لديك سؤال حول رسالتنا التعليمية أو ترغب في الإبلاغ عن خطأ لغوي أو تقني أو التطوع لدعم بوابة <strong>corantafsir.com</strong>؟ يسعدنا تواصلك معنا عبر البريد الإلكتروني.",
      pMailLabel: "البريد الإلكتروني الرسمي للجمعية:",
      pDelay: "متوسط مدة الرد: من 48 إلى 72 ساعة عمل.",
      pH2Reasons: "موضوعات التواصل",
      pListReasons: "<li><strong>الاستفسارات التعليمية واللغوية:</strong> حول الترجمات والتفسير وأدوات الدراسة كلمة بكلمة.</li><li><strong>الدعم التقني:</strong> الإبلاغ عن خلل في العرض على الهاتف أو رابط معطل أو مزامنة صوتية.</li><li><strong>التطوع والشراكات الثقافية:</strong> التدقيق اللغوي والترجمة وتحسين إمكانية الوصول.</li><li><strong>الطلبات المؤسسية والقانونية:</strong> طلب العنوان البريدي الكامل للمقر أو الاستفسارات القانونية.</li>",
      pCta1: "إرسال رسالة إلى المعهد",
      pCta2: "اكتشف رسالتنا",
      pCta3: "العودة إلى المكتبة"
    }
  }
}), 'utf8');
console.log('3/5 site/contact.html mis a jour (72ch, bouton OLED, i18n FR/EN/ES/AR).');

// 6c. site/actualites.html
fs.writeFileSync(actualitesFile, buildInstitutionalPage({
  title: 'Actualités 2026 — Institut Numérique Culture, Langues et Textes Fondamentaux',
  description: 'Suivez les dernières mises à jour pédagogiques, linguistiques et techniques publiées en 2026 par l\'Institut Numérique Culture, Langues et Textes Fondamentaux.',
  canonicalPath: '/actualites',
  activeNav: '/actualites',
  contentHtml: `
      <span class="inst-badge" data-ct-i18n="pBadge">Journal de l'association • 2026</span>
      <h1 data-ct-i18n="pTitle">Actualités et mises à jour pédagogiques</h1>
      <p data-ct-i18n="pIntro">
        Retrouvez ici l'évolution continue des ressources libres publiées par l'<strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> sur le portail <strong>corantafsir.com</strong>.
      </p>

      <article class="news-item">
        <span class="news-date" data-ct-i18n="n1Date">30 novembre 2026 • Audio &amp; Accessibilité</span>
        <h2 data-ct-i18n="n1Title">Synchronisation mot-à-mot haute précision et mode lecture nocturne OLED</h2>
        <p data-ct-i18n="n1Desc">
          Mise en ligne de la version 6.1 de notre moteur de suivi vocal : alignement natif mot-à-mot sur les 6 236 versets, compatibilité complète avec le code couleur Tajwid et thème noir pur OLED conçu pour réduire la fatigue visuelle lors de l'étude nocturne.
        </p>
      </article>

      <article class="news-item">
        <span class="news-date" data-ct-i18n="n2Date">Octobre 2026 • Contenus multilingues</span>
        <h2 data-ct-i18n="n2Title">Extension du portail pédagogique à 8 langues</h2>
        <p data-ct-i18n="n2Desc">
          Ouverture complète des parcours d'étude et de recherche directe par verset en français, anglais, espagnol, arabe, allemand, italien, indonésien et russe, accompagnés de fiches d'exégèse (Tafsir) et d'outils d'analyse lexicale mot-à-mot.
        </p>
      </article>

      <article class="news-item">
        <span class="news-date" data-ct-i18n="n3Date">Septembre 2026 • Outils d'étude</span>
        <h2 data-ct-i18n="n3Title">Lancement du planificateur de lecture et du mode application mobile (PWA)</h2>
        <p data-ct-i18n="n3Desc">
          Les lecteurs peuvent désormais organiser leur rythme de lecture (par ordre classique ou chronologique de révélation) et installer le portail sur iOS et Android pour un accès rapide et gratuit, sans création de compte obligatoire.
        </p>
      </article>

      <div class="ct-asso-cta-row">
        <a href="/sourate-2-verset-1" class="ct-btn-primary" data-ct-i18n="pCta1">Tester la lecture synchronisée</a>
        <a href="/a-propos" class="ct-btn-secondary" data-ct-i18n="pCta2">En savoir plus sur l'association</a>
        <a href="/contact" class="ct-btn-secondary" data-ct-i18n="pCta3">Suggérer une amélioration</a>
      </div>
  `,
  i18nMap: {
    fr: {
      pBadge: "Journal de l'association • 2026",
      pTitle: "Actualités et mises à jour pédagogiques",
      pIntro: "Retrouvez ici l'évolution continue des ressources libres publiées par l'<strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> sur le portail <strong>corantafsir.com</strong>.",
      n1Date: "30 novembre 2026 • Audio & Accessibilité",
      n1Title: "Synchronisation mot-à-mot haute précision et mode lecture nocturne OLED",
      n1Desc: "Mise en ligne de la version 6.1 de notre moteur de suivi vocal : alignement natif mot-à-mot sur les 6 236 versets, compatibilité complète avec le code couleur Tajwid et thème noir pur OLED conçu pour réduire la fatigue visuelle lors de l'étude nocturne.",
      n2Date: "Octobre 2026 • Contenus multilingues",
      n2Title: "Extension du portail pédagogique à 8 langues",
      n2Desc: "Ouverture complète des parcours d'étude et de recherche directe par verset en français, anglais, espagnol, arabe, allemand, italien, indonésien et russe, accompagnés de fiches d'exégèse (Tafsir) et d'outils d'analyse lexicale mot-à-mot.",
      n3Date: "Septembre 2026 • Outils d'étude",
      n3Title: "Lancement du planificateur de lecture et du mode application mobile (PWA)",
      n3Desc: "Les lecteurs peuvent désormais organiser leur rythme de lecture (par ordre classique ou chronologique de révélation) et installer le portail sur iOS et Android pour un accès rapide et gratuit, sans création de compte obligatoire.",
      pCta1: "Tester la lecture synchronisée",
      pCta2: "En savoir plus sur l'association",
      pCta3: "Suggérer une amélioration"
    },
    en: {
      pBadge: "Association Updates • 2026",
      pTitle: "News & Educational Releases",
      pIntro: "Follow the continuous improvements to the open educational resources published by <strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> on <strong>corantafsir.com</strong>.",
      n1Date: "November 30, 2026 • Audio & Accessibility",
      n1Title: "High-Precision Word-by-Word Sync & Pure Black OLED Mode",
      n1Desc: "Release of version 6.1 of our recitation tracking engine: native word-by-word alignment across all 6,236 verses, full Tajweed color compatibility, and a pure black OLED night theme.",
      n2Date: "October 2026 • Multilingual Access",
      n2Title: "Portal Expanded to 8 Languages",
      n2Desc: "Full study guides and direct verse search in French, English, Spanish, Arabic, German, Italian, Indonesian, and Russian with Tafsir commentaries and lexical analysis.",
      n3Date: "September 2026 • Study Tools",
      n3Title: "Launch of the Reading Planner & Mobile Web App (PWA)",
      n3Desc: "Readers can now plan their daily study rhythm (standard or chronological order) and install the portal on iOS and Android for free with no account required.",
      pCta1: "Try Synchronized Reading",
      pCta2: "Learn About the Association",
      pCta3: "Suggest an Improvement"
    },
    es: {
      pBadge: "Diario de la asociación • 2026",
      pTitle: "Noticias y actualizaciones pedagógicas",
      pIntro: "Sigue la evolución continua de los recursos abiertos publicados por <strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> en <strong>corantafsir.com</strong>.",
      n1Date: "30 de noviembre de 2026 • Audio y Accesibilidad",
      n1Title: "Sincronización palabra por palabra y modo nocturno OLED",
      n1Desc: "Publicación de la versión 6.1 de nuestro motor de seguimiento vocal en las 6 236 aleyas, compatible con Tajwid en color y tema negro puro OLED.",
      n2Date: "Octubre 2026 • Contenidos multilingües",
      n2Title: "Ampliación del portal educativo a 8 idiomas",
      n2Desc: "Búsqueda directa por aleya y fichas de Tafsir en francés, inglés, español, árabe, alemán, italiano, indonesio y ruso.",
      n3Date: "Septiembre 2026 • Herramientas",
      n3Title: "Lanzamiento del planificador de lectura y app móvil (PWA)",
      n3Desc: "Organiza tu ritmo de lectura e instala el portal en iOS y Android gratuitamente sin necesidad de crear cuenta.",
      pCta1: "Probar lectura sincronizada",
      pCta2: "Conocer la asociación",
      pCta3: "Sugerir una mejora"
    },
    ar: {
      pBadge: "أخبار الجمعية • 2026",
      pTitle: "المستجدات والتحديثات التعليمية",
      pIntro: "تابع هنا أحدث التطورات التقنية والتعليمية المنشورة مجاناً على بوابة <strong>corantafsir.com</strong>.",
      n1Date: "30 نوفمبر 2026 • الصوت وإمكانية الوصول",
      n1Title: "مزامنة صوتية دقيقة كلمة بكلمة والوضع الليلي الأسود OLED",
      n1Desc: "إطلاق الإصدار 6.1 من محرك التتبع الصوتي المتزامن على جميع الآيات مع التوافق الكامل مع ألوان التجويد والوضع الليلي الأسود.",
      n2Date: "أكتوبر 2026 • تعدد اللغات",
      n2Title: "توسيع البوابة التعليمية إلى 8 لغات",
      n2Desc: "إتاحة البحث المباشر بالآية وبطاقات التفسير بـ 8 لغات مع أدوات التحليل اللغوي كلمة بكلمة.",
      n3Date: "سبتمبر 2026 • أدوات الدراسة",
      n3Title: "إطلاق مخطط الختمة وتطبيق الويب (PWA)",
      n3Desc: "تنظيم ورد القراءة اليومي وتثبيت البوابة على الهواتف مجاناً دون الحاجة إلى حساب.",
      pCta1: "جرّب القراءة المتزامنة",
      pCta2: "تعرّف على الجمعية",
      pCta3: "اقترح تحسيناً"
    }
  }
}), 'utf8');
console.log('4a/5 site/actualites.html mis a jour (72ch, bouton OLED, i18n FR/EN/ES/AR).');

// 6d. site/mentions-legales.html
fs.writeFileSync(mentionsFile, buildInstitutionalPage({
  title: 'Mentions légales & Confidentialité — Institut Numérique Culture, Langues et Textes Fondamentaux',
  description: 'Mentions légales, statut association Loi 1901, hébergement et politique de confidentialité sans publicité de corantafsir.com.',
  canonicalPath: '/mentions-legales',
  activeNav: '/mentions-legales',
  contentHtml: `
      <span class="inst-badge" data-ct-i18n="pBadge">Transparence &amp; Conformité</span>
      <h1 data-ct-i18n="pTitle">Mentions légales et politique de confidentialité</h1>

      <h2 data-ct-i18n="pH1">1. Éditeur du site</h2>
      <div class="info-box">
        Le site <strong>https://corantafsir.com</strong> est édité par l'association déclarée à but non lucratif (Loi du 1er juillet 1901) :<br>
        <strong>INSTITUT NUMÉRIQUE CULTURE, LANGUES ET TEXTES FONDAMENTAUX</strong><br>
        Numéro RNA : <strong>W343035331</strong> • Numéro SIRET : <strong>13288669800019</strong><br>
        Siège social : Montpellier (34000), France <em>(adresse postale complète communiquée sur simple demande écrite)</em><br>
        Contact officiel : <a href="mailto:contact@corantafsir.com" class="mail-highlight" style="font-size:0.95rem;">contact@corantafsir.com</a>
      </div>

      <h2 data-ct-i18n="pH2">2. Hébergement et sécurité</h2>
      <p data-ct-i18n="pP2">
        Le portail est hébergé sur l'infrastructure sécurisée <strong>Cloudflare Pages</strong> (Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis). L'ensemble des pages et ressources est servi exclusivement via le protocole chiffré <strong>HTTPS</strong>.
      </p>

      <h2 data-ct-i18n="pH3">3. Absence d'activité commerciale et de publicité</h2>
      <p data-ct-i18n="pP3">
        Conformément à son objet statutaire à but non lucratif, le site <strong>corantafsir.com</strong> est 100 % gratuit, ne vend aucun bien ou service, ne diffuse aucune publicité commerciale tierce (aucun programme Google AdSense ni lien d'affiliation) et consacre l'intégralité de son contenu à sa mission éducative et culturelle.
      </p>

      <h2 data-ct-i18n="pH4">4. Protection des données personnelles (RGPD)</h2>
      <p data-ct-i18n="pP4">
        L'accès aux contenus ne nécessite aucune inscription. Les préférences d'affichage (langue choisie, taille de police, mode noir OLED, progression de lecture) sont enregistrées uniquement en local dans votre navigateur (<code>localStorage</code>) et ne sont jamais vendues ni transmises à des tiers publicitaires.
        Pour toute demande d'accès ou de suppression concernant un courriel envoyé à l'association, écrivez à <a href="mailto:contact@corantafsir.com" style="color:inherit;text-decoration:underline;">contact@corantafsir.com</a>.
      </p>

      <div class="ct-asso-cta-row">
        <a href="/a-propos" class="ct-btn-primary" data-ct-i18n="pCta1">Découvrir notre mission</a>
        <a href="/contact" class="ct-btn-secondary" data-ct-i18n="pCta2">Nous contacter</a>
        <a href="/" class="ct-btn-secondary" data-ct-i18n="pCta3">Retour à l'accueil</a>
      </div>
  `,
  i18nMap: {
    fr: {
      pBadge: "Transparence & Conformité",
      pTitle: "Mentions légales et politique de confidentialité",
      pH1: "1. Éditeur du site",
      pH2: "2. Hébergement et sécurité",
      pP2: "Le portail est hébergé sur l'infrastructure sécurisée <strong>Cloudflare Pages</strong> (Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis). L'ensemble des pages et ressources est servi exclusivement via le protocole chiffré <strong>HTTPS</strong>.",
      pH3: "3. Absence d'activité commerciale et de publicité",
      pP3: "Conformément à son objet statutaire à but non lucratif, le site <strong>corantafsir.com</strong> est 100 % gratuit, ne vend aucun bien ou service, ne diffuse aucune publicité commerciale tierce (aucun programme Google AdSense ni lien d'affiliation) et consacre l'intégralité de son contenu à sa mission éducative et culturelle.",
      pH4: "4. Protection des données personnelles (RGPD)",
      pP4: "L'accès aux contenus ne nécessite aucune inscription. Les préférences d'affichage (langue choisie, taille de police, mode noir OLED, progression de lecture) sont enregistrées uniquement en local dans votre navigateur (<code>localStorage</code>) et ne sont jamais vendues ni transmises à des tiers publicitaires. Pour toute demande d'accès ou de suppression concernant un courriel envoyé à l'association, écrivez à <a href='mailto:contact@corantafsir.com' style='color:inherit;text-decoration:underline;'>contact@corantafsir.com</a>.",
      pCta1: "Découvrir notre mission",
      pCta2: "Nous contacter",
      pCta3: "Retour à l'accueil"
    },
    en: {
      pBadge: "Transparency & Compliance",
      pTitle: "Legal Notice & Privacy Policy",
      pH1: "1. Publisher",
      pH2: "2. Hosting & Security",
      pP2: "This portal is hosted on <strong>Cloudflare Pages</strong> (Cloudflare, Inc., 101 Townsend St, San Francisco, CA 94107, USA) and delivered exclusively over encrypted <strong>HTTPS</strong>.",
      pH3: "3. Non-Commercial & Ad-Free Policy",
      pP3: "In accordance with its nonprofit charter, <strong>corantafsir.com</strong> is 100% free, sells no products or services, hosts zero third-party commercial ads (no Google AdSense or affiliate links), and is dedicated solely to its educational mission.",
      pH4: "4. Data Protection (GDPR)",
      pP4: "No account is required. Display preferences (language, font size, OLED dark mode, reading progress) are stored strictly locally in your browser (<code>localStorage</code>) and are never sold or shared with ad networks. For any data request, contact <a href='mailto:contact@corantafsir.com' style='color:inherit;text-decoration:underline;'>contact@corantafsir.com</a>.",
      pCta1: "Discover Our Mission",
      pCta2: "Contact Us",
      pCta3: "Back to Home"
    },
    es: {
      pBadge: "Transparencia y Cumplimiento",
      pTitle: "Aviso legal y política de privacidad",
      pH1: "1. Editor del sitio",
      pH2: "2. Alojamiento y seguridad",
      pP2: "El portal está alojado en <strong>Cloudflare Pages</strong> y se sirve exclusivamente mediante protocolo cifrado <strong>HTTPS</strong>.",
      pH3: "3. Sin actividad comercial ni publicidad",
      pP3: "<strong>corantafsir.com</strong> es 100 % gratuito, no vende bienes ni servicios y no muestra publicidad comercial (sin AdSense ni enlaces de afiliación).",
      pH4: "4. Protección de datos (RGPD)",
      pP4: "No se requiere registro. Las preferencias de visualización se guardan únicamente en local en tu navegador (<code>localStorage</code>). Para cualquier consulta, escribe a <a href='mailto:contact@corantafsir.com' style='color:inherit;text-decoration:underline;'>contact@corantafsir.com</a>.",
      pCta1: "Descubrir nuestra misión",
      pCta2: "Contacto",
      pCta3: "Volver al inicio"
    },
    ar: {
      pBadge: "الشفافية والامتثال",
      pTitle: "الإشعار القانوني وسياسة الخصوصية",
      pH1: "1. الناشر",
      pH2: "2. الاستضافة والأمان",
      pP2: "تُستضاف البوابة على بنية <strong>Cloudflare Pages</strong> الآمنة وتعمل بالكامل عبر بروتوكول <strong>HTTPS</strong> المشفّر.",
      pH3: "3. غياب النشاط التجاري والإعلانات",
      pP3: "الموقع <strong>corantafsir.com</strong> مجاني بالكامل ولا يبيع أي منتجات ولا يعرض أي إعلانات تجارية (بدون AdSense).",
      pH4: "4. حماية البيانات الشخصية",
      pP4: "لا يتطلب التصفح إنشاء حساب، وتُحفظ تفضيلات العرض محلياً فقط في متصفحك (<code>localStorage</code>). لأي استفسار يرجى مراسلة <a href='mailto:contact@corantafsir.com' style='color:inherit;text-decoration:underline;'>contact@corantafsir.com</a>.",
      pCta1: "اكتشف رسالتنا",
      pCta2: "تواصل معنا",
      pCta3: "العودة للرئيسية"
    }
  }
}), 'utf8');
console.log('4b/5 site/mentions-legales.html mis a jour (72ch, bouton OLED, i18n FR/EN/ES/AR).');

// =========================================================================
// 7. INCREMENTATION CACHE (_worker.js & sw.js)
// =========================================================================
const nowVer = String(Date.now());
if (fs.existsSync(workerFile)) {
  const w = fs.readFileSync(workerFile, 'utf8');
  const w2 = w.replace(/\?v=\d+/g, '?v=' + nowVer);
  if (w2 !== w) {
    fs.writeFileSync(workerFile, w2, 'utf8');
    console.log('5a/5 site/_worker.js incremente.');
  }
}
if (fs.existsSync(swFile)) {
  let sw = fs.readFileSync(swFile, 'utf8').replace(/\?v=\d+/g, '?v=' + nowVer);
  sw = sw.replace(/(CACHE_NAME\s*=\s*['"][^'"]*?)(?:-v\d+|_v\d+|-\d+)?(['"])/i, '$1-v' + nowVer.slice(-6) + '$2');
  fs.writeFileSync(swFile, sw, 'utf8');
  console.log('5b/5 site/sw.js incremente.');
}

console.log('>>> SUCCES : Patch Ad Grants V2 applique (0 doublon, nav 1 ligne, bandeau hero, i18n FR/EN/ES/AR, OLED sur toutes les pages) !');
