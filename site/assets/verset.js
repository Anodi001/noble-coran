/* CT_WBW_FIX_4LANGS_V53 */
try { if (localStorage.getItem('ct_wbw_clean_v53') !== '1') { localStorage.removeItem('cache_wbw_exact_v125'); localStorage.removeItem('wbw_tr_cache_v125'); localStorage.setItem('ct_wbw_clean_v53', '1'); } } catch (e) {}
/* CT_TRUE_LANG_HELPER_V53 */
window.__getCtTrueLang = function () {
  try {
    var ul = (localStorage.getItem('corantafsir_user_lang_v77') || '').trim().toLowerCase();
    if (/^(fr|en|es|ar|de|it|id|ru)$/.test(ul)) return ul;
    var el = (localStorage.getItem('corantafsir_lang_ext_v77') || '').trim().toLowerCase();
    if (/^(de|it|id|ru)$/.test(el)) return el;
  } catch (e) {}
  if (typeof currentLang !== 'undefined' && /^(fr|en|es|ar|de|it|id|ru)$/i.test(String(currentLang))) {
    return String(currentLang).toLowerCase();
  }
  return 'fr';
};
/* END_CT_TRUE_LANG_HELPER_V53 */
/* __INJECT_LUHAIDAN_OPT__ */
(function(){function add(){var s=Array.from(document.querySelectorAll('select')).find(function(e){return e.querySelector('option[value=Yasser_Ad-Dussary_128kbps]');});if(s&&!s.querySelector('option[value=Muhammad_Al-Luhaidan]')){var o=document.createElement('option');o.value='Muhammad_Al-Luhaidan';o.textContent='Muhammad Al-Luhaidan';s.insertBefore(o,s.children[1]||null);}}add();document.addEventListener('DOMContentLoaded',add);})();

(function initVerseJumperDynamique() {
  var j = document.getElementById('verseJumperSelect');
  if (!j || j.options.length > 1 || !window.SOURATE_DATA) return;
  var S = window.SOURATE_DATA, html = '';
  for (var i = 1; i <= S.nbVersets; i++) {
    var estM = Boolean(S.versets[i - 1] && S.versets[i - 1].miracle);
    html += '<option value="/sourate-' + S.numSourate + '-verset-' + i + '"' +
      (estM ? ' class="opt-miracle-gold"' : '') +
      (i === numVersetActuel ? ' selected' : '') + '>' +
      (estM ? '★ ' : '') + 'Verset ' + i + ' / ' + S.nbVersets +
      (estM ? ' (Miracle)' : '') + '</option>';
  }
  j.innerHTML = html;
})();

;

(function(){
  window.allerAuVersetDepuisRef = function(numVerset) {
    if (typeof window.allerAuVerset === 'function') {
      window.allerAuVerset(Number(numVerset), false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    var sel = document.getElementById('verseJumperSelect');
    if (sel && sel.options) {
      for (var i = 0; i < sel.options.length; i++) {
        var optTxt = sel.options[i].textContent || '';
        var m = optTxt.match(/(\d+)/);
        if (m && parseInt(m[1], 10) === Number(numVerset)) {
          sel.selectedIndex = i;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
      }
    }
  };

  function rendreReferencesCliquables() {
    var blocs = document.querySelectorAll('#mainExplanationEl, .consensus-note, .miracle-summary, .miracle-deep-details');
    for (var i = 0; i < blocs.length; i++) {
      var el = blocs[i];
      var sig = (el.textContent || '').length;
      if (el.dataset.refsSig === String(sig) || el.querySelector('button, select')) continue;
      var html = el.innerHTML;
      if (!html) continue;

      var nvHtml = html.replace(/\b(v\.|verset\s+|aleya\s+|آية\s*)(\d+)(?:\s*[–\-]\s*\d+)?/gi, function(match, prefix, num) {
        return '<span class="tafsir-ref-link" onclick="window.allerAuVersetDepuisRef(' + num + ')" title="Aller directement au verset ' + num + '">' + match + '</span>';
      });

      if (nvHtml !== html) {
        el.innerHTML = nvHtml;
      }
      el.dataset.refsSig = String((el.textContent || '').length);
    }
  }

  document.addEventListener('click', function(){ setTimeout(rendreReferencesCliquables, 50); });
  document.addEventListener('change', function(){ setTimeout(rendreReferencesCliquables, 50); });
  window.addEventListener('DOMContentLoaded', rendreReferencesCliquables);
})();

;

    
  const bgCanvas = document.getElementById('fullPageSkyCanvas');
  const bgCtx = bgCanvas.getContext('2d', { alpha: true, desynchronized: true });
  const sunEl = null; { const _s = document.getElementById('flatEarthSun'); if (_s) _s.remove(); }
  const moonEl = null; { const _m = document.getElementById('flatEarthMoon'); if (_m) _m.remove(); }
  if (sunEl) sunEl.style.display = 'flex';
  if (moonEl) moonEl.style.display = 'flex';

  const isMobileScreen = window.innerWidth <= 820;
  let wScreen = window.innerWidth, hScreen = window.innerHeight, stars = [], flakes = [], angleOrbite = 0.35;
  try { const sa = sessionStorage.getItem('orbit_angle_v21'); if (sa !== null && !isNaN(Number(sa))) angleOrbite = Number(sa); } catch(e){}
  function sauvegarderConfigCiel() { try { sessionStorage.setItem('orbit_angle_v21', String(angleOrbite)); } catch(e){} }
  window.addEventListener('beforeunload', sauvegarderConfigCiel);

  function resizeFullSky() {
    wScreen = window.innerWidth;
    hScreen = window.innerHeight;
    bgCanvas.width = wScreen;
    bgCanvas.height = hScreen;
  }
  resizeFullSky();

  const starSprite = document.createElement('canvas');
  starSprite.width = 24; starSprite.height = 24;
  const sCtx = starSprite.getContext('2d');
  const radGrad = sCtx.createRadialGradient(12, 12, 0.5, 12, 12, 11);
  radGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  radGrad.addColorStop(0.35, 'rgba(103, 232, 249, 0.9)');
  radGrad.addColorStop(1, 'rgba(6, 182, 212, 0)');
  sCtx.fillStyle = radGrad;
  sCtx.beginPath(); sCtx.arc(12, 12, 11, 0, Math.PI * 2); sCtx.fill();

  const flakeSprite = document.createElement('canvas');
  flakeSprite.width = 40; flakeSprite.height = 40;
  const fCtx = flakeSprite.getContext('2d');
  fCtx.translate(20, 20);
  fCtx.strokeStyle = 'rgba(103, 232, 249, 0.92)';
  fCtx.shadowColor = 'rgba(0, 245, 255, 0.95)';
  fCtx.shadowBlur = 4;
  fCtx.lineWidth = 1.35;
  fCtx.beginPath();
  const rad = 12;
  for (let b = 0; b < 6; b++) {
    const ang = (b * Math.PI) / 3;
    const cos = Math.cos(ang), sin = Math.sin(ang);
    fCtx.moveTo(0, 0); fCtx.lineTo(cos * rad, sin * rad);
    const mx = cos * (rad * 0.58), my = sin * (rad * 0.58), rBr = rad * 0.34;
    fCtx.moveTo(mx, my); fCtx.lineTo(mx + Math.cos(ang + 0.55) * rBr, my + Math.sin(ang + 0.55) * rBr);
    fCtx.moveTo(mx, my); fCtx.lineTo(mx + Math.cos(ang - 0.55) * rBr, my + Math.sin(ang - 0.55) * rBr);
  }
  fCtx.stroke();

  const nbStars = isMobileScreen ? 60 : 110;
  for (let i = 0; i < nbStars; i++) {
    const br = Math.random() < 0.28;
    stars.push({
      x: Math.random() * wScreen,
      y: Math.random() * hScreen,
      size: br ? (Math.random() * 6 + 7.5) : (Math.random() * 4.5 + 4),
      a: Math.random() * 0.58 + 0.32,
      p: Math.random() * 6.28,
      s: Math.random() * 0.018 + 0.008,
      vx: (Math.random() - 0.5) * 0.14,
      vy: Math.random() * 0.24 + 0.08
    });
  }

  const nbFlakes = isMobileScreen ? 10 : 20;
  for (let i = 0; i < nbFlakes; i++) {
    flakes.push({
      x: Math.random() * wScreen,
      y: Math.random() * hScreen,
      scale: (Math.random() * 0.5 + 0.45),
      a: Math.random() * 0.42 + 0.2,
      rot: Math.random() * 6.28,
      vRot: (Math.random() - 0.5) * 0.005,
      vx: (Math.random() - 0.5) * 0.18,
      vy: Math.random() * 0.28 + 0.12
    });
  }

  let prevTime = performance.now();
  function renderFullSky(now) {
  requestAnimationFrame(renderFullSky);
  /* SKY_THROTTLE_24FPS */
  if (document.hidden) return;
  if (now && renderFullSky._t && (now - renderFullSky._t) < 42) return;
  renderFullSky._t = now || performance.now();
    if (document.hidden) return;
    now = now || performance.now();
    const dt = Math.min(2.5, Math.max(0.1, (now - prevTime) / 16.6667));
    prevTime = now;

    bgCtx.clearRect(0, 0, wScreen, hScreen);

    for (let i = 0; i < stars.length; i++) {
      const st = stars[i];
      st.p += st.s * dt;
      st.x += st.vx * dt;
      st.y += st.vy * dt;
      if (st.y > hScreen + 12) { st.y = -12; st.x = Math.random() * wScreen; }
      if (st.x < -12) st.x = wScreen + 12;
      if (st.x > wScreen + 12) st.x = -12;
      bgCtx.globalAlpha = Math.max(0.15, Math.min(0.95, st.a + Math.sin(st.p) * 0.25));
      bgCtx.drawImage(starSprite, st.x - st.size * 0.5, st.y - st.size * 0.5, st.size, st.size);
    }

    for (let i = 0; i < flakes.length; i++) {
      const fl = flakes[i];
      fl.x += fl.vx * dt;
      fl.y += fl.vy * dt;
      fl.rot += fl.vRot * dt;
      if (fl.y > hScreen + 24) { fl.y = -24; fl.x = Math.random() * wScreen; }
      if (fl.x < -24) fl.x = wScreen + 24;
      if (fl.x > wScreen + 24) fl.x = -24;
      bgCtx.save();
      bgCtx.globalAlpha = fl.a;
      bgCtx.translate(fl.x, fl.y);
      bgCtx.rotate(fl.rot);
      const d = 32 * fl.scale;
      bgCtx.drawImage(flakeSprite, -d * 0.5, -d * 0.5, d, d);
      bgCtx.restore();
    }
    bgCtx.globalAlpha = 1;

    if (sunEl || moonEl) {
      angleOrbite += 0.0018 * dt;
      const cx = wScreen * 0.5, cy = hScreen * 0.48;
      const rx = Math.max(260, wScreen * 0.36), ry = Math.max(180, hScreen * 0.34);
      const sx = cx + Math.cos(angleOrbite) * rx, sy = cy + Math.sin(angleOrbite) * ry;
      const mx = cx + Math.cos(angleOrbite - Math.PI) * rx, my = cy + Math.sin(angleOrbite - Math.PI) * ry;
      if (sunEl) sunEl.style.transform = "translate3d(" + (sx - 55) + "px," + (sy - 55) + "px,0)";
      if (moonEl) moonEl.style.transform = "translate3d(" + (mx - 55) + "px," + (my - 55) + "px,0)";
    }
  }
  window.addEventListener('resize', resizeFullSky);
  renderFullSky(performance.now());

    
  const audio = document.getElementById('ayahAudio');
  const preloadAudio = document.getElementById('preloadNextAudio');
  const playBtn = document.getElementById('playSyncBtn');
  const replayBtn = document.getElementById('replaySyncBtn');
  const select = document.getElementById('reciterSelect');
  const autoCheck = document.getElementById('autoNextCheck');
  const stage = document.getElementById('verseStage');
  const progressBar = document.getElementById('syncProgressBar');
  let animId = null, currentLang = 'fr', zoomScale = 1.0;
  autoCheck.checked = (localStorage.getItem('coran_auto_next') !== '0'); autoCheck.addEventListener('change', () => { try { localStorage.setItem('coran_auto_next', autoCheck.checked ? '1' : '0'); } catch(e){} }); audio.volume = 1.0;

  try {
    const sr = localStorage.getItem('reciter');
    if (sr) select.value = (sr === 'QDC_Maher_Haramain_HD') ? 'MaherAlMuaiqly128kbps' : sr;
    if (!select.value) select.selectedIndex = 0;
    const savedZoom = parseFloat(localStorage.getItem('coran_zoom_v39'));
    if (!isNaN(savedZoom) && savedZoom >= 0.75 && savedZoom <= 1.45) zoomScale = savedZoom;
    const up = new URLSearchParams(window.location.search).get('lang');
    const sl = localStorage.getItem('site_lang_v32');
    if (['fr', 'en', 'es', 'ar', 'de', 'it', 'id', 'ru'].includes(up)) { currentLang = up; localStorage.setItem('site_lang_v32', up); }
    else if (['fr', 'en', 'es', 'ar', 'de', 'it', 'id', 'ru'].includes(sl)) currentLang = sl;
    else {
      currentLang = 'fr';
    }
  } catch(e){}

  function appliquerTailleTexte() {
    const arEl = document.getElementById('arabicVerseEl');
    const frEl = document.getElementById('frenchVerseEl');
    const exEl = document.getElementById('mainExplanationEl');
    const isMob = window.innerWidth <= 768;
    if (arEl) arEl.style.fontSize = ((isMob ? 2.2 : 2.9) * zoomScale).toFixed(2) + "rem";
    if (frEl) frEl.style.fontSize = ((isMob ? 1.25 : 1.52) * zoomScale).toFixed(2) + "rem";
    if (exEl) {
      const baseEx = (currentLang === 'ar') ? 1.38 : 1.06;
      exEl.style.fontSize = (baseEx * zoomScale).toFixed(2) + "rem";
    }
  }

  function modifierTailleTexte(delta) {
    zoomScale = Math.max(0.75, Math.min(1.45, Math.round((zoomScale + delta) * 100) / 100));
    try { localStorage.setItem('coran_zoom_v39', String(zoomScale)); } catch(e){}
    appliquerTailleTexte();
  }

  function memoriserLecture(s, v) {
    try {
      const nom = window.SOURATE_DATA ? window.SOURATE_DATA.nomSourate : ("Sourate " + s);
      localStorage.setItem('last_read_v28', JSON.stringify({ s, v, nom }));
    } catch(e){}
  }
  memoriserLecture(numSourateActuelle, numVersetActuel);

  function txtPlay() {
    if (!audio.paused) return currentLang === 'ar' ? "⏸ إيقاف مؤقت" : "⏸ Pause";
    return currentLang === 'ar' ? "▶ استمع للآية" : (currentLang === 'en' ? "▶ Listen to verse" : (currentLang === 'es' ? "▶ Escuchar aleya" : "▶ Écouter le verset"));
  }

  /* __LUHAIDAN_CLIP_V1__ */
window.__luhCache = window.__luhCache || {};
window.__luhProm = window.__luhProm || {};
window.__luhaidanClip = null;
let __luhReq = 0, __luhMeta = null;
function estLuhaidan() { return Boolean(select && select.value === 'Muhammad_Al-Luhaidan'); }
function chargerChapitreLuhaidan(c) {
const k = String(c);
if (window.__luhCache[k]) return Promise.resolve(window.__luhCache[k]);
if (window.__luhProm[k]) return window.__luhProm[k];
const u = 'https://cdn.jsdelivr.net/gh/its3li/quran-word-timings@v1.0.0/data/muhammad-al-luhaidan/quran-com/' + k.padStart(3, '0') + '.json';
return (window.__luhProm[k] = fetch(u).then(r => r.ok ? r.json() : null).then(d => {
if (!d || !d.audio_url || !Array.isArray(d.verse_timings)) return null;
const byKey = {};
for (let i = 0; i < d.verse_timings.length; i++) { const v = d.verse_timings[i]; if (v && v.verse_key) byKey[v.verse_key] = v; }
return (window.__luhCache[k] = { audio_url: d.audio_url, byKey });
}).catch(() => null));
}
function preparerLuhaidan(autoPlay) {
const req = ++__luhReq, vk = numSourateActuelle + ':' + numVersetActuel;
return chargerChapitreLuhaidan(numSourateActuelle).then(ch => {
if (req !== __luhReq || !estLuhaidan() || !ch || !ch.byKey[vk]) { if (autoPlay) arreterVisuel(); return false; }
const vt = ch.byKey[vk], s0 = (Number(vt.timestamp_from) || 0) / 1000, e0 = (Number(vt.timestamp_to) || 0) / 1000;
window.__luhaidanClip = { key: vk, url: ch.audio_url, start: s0, end: e0, segments: Array.isArray(vt.segments) ? vt.segments : [], endedSent: false };
if (__luhMeta) { audio.removeEventListener('loadedmetadata', __luhMeta); __luhMeta = null; }
const go = () => {
if (req !== __luhReq || !estLuhaidan()) return;
try { audio.currentTime = s0; } catch(e){}
if (autoPlay) audio.play().then(() => { animId = requestAnimationFrame(animerBarre); }).catch(arreterVisuel);
};
if (audio.src !== ch.audio_url || audio.readyState < 1) {
__luhMeta = () => { audio.removeEventListener('loadedmetadata', __luhMeta); __luhMeta = null; go(); };
audio.addEventListener('loadedmetadata', __luhMeta);
if (audio.src !== ch.audio_url) { audio.src = ch.audio_url; try { audio.load(); } catch(e){} }
} else { go(); }
return true;
});
}
audio.addEventListener('timeupdate', () => {
const w = window.__luhaidanClip;
if (estLuhaidan() && w && !audio.paused && w.key === (numSourateActuelle + ':' + numVersetActuel) && !w.endedSent && w.end > w.start && audio.currentTime >= w.end - 0.04) {
w.endedSent = true; audio.pause(); audio.dispatchEvent(new Event('ended'));
}
});
function urlAudioVerset(code) {
if (estLuhaidan()) return (window.__luhaidanClip && window.__luhaidanClip.url) || '';
return 'https://everyayah.com/data/' + select.value + '/' + code + '.mp3';
}
function majAudio() {
if (estLuhaidan()) { preparerLuhaidan(false); return; }
window.__luhaidanClip = null;
const u = urlAudioVerset(codeAudio);
if (audio.src !== u) audio.src = u;
if (preloadAudio && window.SOURATE_DATA && window.SOURATE_DATA.versets[numVersetActuel]) {
preloadAudio.src = urlAudioVerset(window.SOURATE_DATA.versets[numVersetActuel].codeAudio);
}
}
majAudio();
function animerBarre() {
if (audio.paused) return;
const w = window.__luhaidanClip;
if (estLuhaidan() && w && w.key === (numSourateActuelle + ':' + numVersetActuel) && w.end > w.start) {
progressBar.style.width = Math.min(100, Math.max(0, ((audio.currentTime - w.start) / (w.end - w.start)) * 100)) + '%';
if (!w.endedSent && audio.currentTime >= w.end - 0.04) { w.endedSent = true; audio.pause(); audio.dispatchEvent(new Event('ended')); return; }
} else if (audio.duration && isFinite(audio.duration)) {
progressBar.style.width = Math.min(100, (audio.currentTime / audio.duration) * 100) + '%';
}
animId = requestAnimationFrame(animerBarre);
}
function arreterVisuel() {
if (animId) cancelAnimationFrame(animId);
stage.classList.remove('playing'); progressBar.style.width = '0%';
playBtn.textContent = txtPlay(); playBtn.classList.remove('active');
}
function toggleAudioSync() {
if (audio.paused) {
stage.classList.add('playing'); playBtn.textContent = currentLang === 'ar' ? '\u23F8 \u0625\u064A\u0642\u0627\u0641 \u0645\u0624\u0642\u062A' : '\u23F8 Pause'; playBtn.classList.add('active');
if (estLuhaidan()) {
const w = window.__luhaidanClip, vk = numSourateActuelle + ':' + numVersetActuel;
if (w && w.key === vk && audio.src === w.url && audio.readyState >= 1) {
w.endedSent = false;
if (audio.currentTime < w.start - 0.1 || audio.currentTime >= w.end - 0.1) { try { audio.currentTime = w.start; } catch(e){} }
audio.play().then(() => { animId = requestAnimationFrame(animerBarre); }).catch(arreterVisuel);
} else { preparerLuhaidan(true); }
} else { audio.play().then(() => { animId = requestAnimationFrame(animerBarre); }).catch(arreterVisuel); }
} else { audio.pause(); arreterVisuel(); }
}
function rejouerAudioVerset() {
audio.pause();
if (estLuhaidan() && window.__luhaidanClip) { window.__luhaidanClip.endedSent = false; try { audio.currentTime = window.__luhaidanClip.start; } catch(e){} toggleAudioSync(); return; }
audio.currentTime = 0; toggleAudioSync();
}
function changerRecitateur() {
try { localStorage.setItem('reciter', select.value); } catch(e){}
const enCours = !audio.paused;
if (estLuhaidan()) { audio.pause(); if (enCours) toggleAudioSync(); else majAudio(); if (typeof majBoutonSuivi === 'function') majBoutonSuivi(); return; }
majAudio(); if (enCours) audio.play().catch(arreterVisuel); if (typeof majBoutonSuivi === 'function') majBoutonSuivi();
}
  function basculerDeveloppementMiracle() {
    const d = document.getElementById('miracleDeepDetails');
    const b = document.getElementById('miracleToggleBtn');
    if (!d || !b) return;
    const isO = d.classList.toggle('open');
    if (currentLang === 'ar') b.textContent = isO ? "▲ إخفاء الشرح المفصل والمصادر التاريخية" : "★ عرض الشرح الكامل والأدلة والمخطوطات التاريخية";
    else if (currentLang === 'en') b.textContent = isO ? "▲ Hide detailed explanation & historical proofs" : "★ Read full explanation, Hadith & Historical Proofs";
    else if (currentLang === 'es') b.textContent = isO ? "▲ Ocultar explicación detallada y pruebas" : "★ Ver explicación completa, Hadiz y pruebas históricas";
    else b.textContent = isO ? "▲ Masquer l'explication détaillée & les preuves historiques" : "★ Développer l'explication complète, le Hadith & les preuves historiques";
  }
  function construireMiracle(m) {
    if (!m) return '';
    const isAr = currentLang === 'ar', isEn = currentLang === 'en', isEs = currentLang === 'es';
    const t = isAr ? (m.titreAr || m.titre) : (isEn ? (m.titreEn || m.titre) : (isEs ? (m.titreEs || m.titre) : m.titre));
    const r = isAr ? (m.resumeAr || m.resume) : (isEn ? (m.resumeEn || m.resume) : (isEs ? (m.resumeEs || m.resume) : m.resume));
    const dv = isAr ? (m.developpementAr || m.developpement) : (isEn ? (m.developpementEn || m.developpement) : (isEs ? (m.developpementEs || m.developpement) : m.developpement));
    const bt = isAr ? "★ عرض الشرح الكامل والأدلة والمخطوطات التاريخية" : (isEn ? "★ Read full explanation, Hadith & Historical Proofs" : (isEs ? "★ Ver explicación completa, Hadiz y pruebas históricas" : "★ Développer l'explication complète, le Hadith & les preuves historiques"));
    return '<div class="miracle-banner ae-laser-box"' + (isAr ? ' dir="rtl" style="text-align:right;"' : '') + '><div class="ae-shimmer-sweep"></div><div class="miracle-header"><span class="gold-star-icon">★</span> ' + t + '</div><p class="miracle-summary">' + r + '</p><button type="button" class="miracle-expand-btn" id="miracleToggleBtn" onclick="basculerDeveloppementMiracle()">' + bt + '</button><div class="miracle-deep-details" id="miracleDeepDetails">' + dv + '</div></div>';
  }

  function appliquerLangueVerset() {
    document.querySelectorAll('.lang-pill-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-lang') === currentLang));
    if (!window.SOURATE_DATA) return;
    const S = window.SOURATE_DATA, vData = S.versets[numVersetActuel - 1];
    if (!vData) return;
    const isAr = currentLang === 'ar', isEn = currentLang === 'en', isEs = currentLang === 'es';
    const estMec = S.typeSourateClasse === 'mecquoise';
    const typeL = isAr ? (estMec ? 'سورة مكية' : 'سورة مدنية') : (isEn ? (estMec ? 'Meccan Surah' : 'Medinan Surah') : (isEs ? (estMec ? 'Sura Mequí' : 'Sura Medinense') : S.typeSourateLabel));
    const lieuL = isAr ? (estMec ? 'مكة المكرمة' : 'المدينة المنورة') : (isEn ? (estMec ? 'Makkah' : 'Madinah') : (isEs ? (estMec ? 'La Meca' : 'Medina') : S.lieu));

    document.getElementById('homeBtnTextEl').textContent = isAr ? "‹ العودة إلى السور الـ 114" : (isEn ? "‹ Back to 114 Surahs" : (isEs ? "‹ Volver a las 114 Suras" : "‹ Retour aux 114 Sourates"));
    document.getElementById('typeSouratePillEl').textContent = typeL;
    const revEl = document.getElementById('revOrderTagEl');
    if (revEl) {
      revEl.textContent = isAr
        ? ("ترتيب النزول: " + S.ordreRev + " (سورة " + S.numSourate + ")")
        : (isEn ? ("Revelation #" + S.ordreRev + " (Surah #" + S.numSourate + ")") : (isEs ? (S.ordreRev + "ª revelada (Sura n°" + S.numSourate + ")") : (S.ordreRev + "e Sourate révélée (n°" + S.numSourate + ")")));
    }

    const nomT = isEn ? S.nomEn : (isEs ? S.nomEs : S.nomFr);
    const motS = isAr ? "سورة" : (isEn ? "Surah" : (isEs ? "Sura" : "Sourate"));
    const motV = isAr ? "الآية" : (isEn ? "Verse" : (isEs ? "Aleya" : "Verset"));
    const motMiracle = isAr ? "إعجاز" : (isEs ? "Milagro" : "Miracle");

    document.getElementById('mainTitleEl').textContent = isAr ? ("سورة " + S.nomArabe + " — الآية " + numVersetActuel) : (motS + " " + S.nomSourate + " (" + nomT + ") — " + motV + " " + numVersetActuel);

    const topMiracleLink = document.getElementById('topMiraclePillLink');
    if (topMiracleLink) {
      const vM = topMiracleLink.getAttribute('data-v');
      if (S.numSourate === 30) {
        topMiracleLink.innerHTML = '<span class="gold-star-icon">★</span> ' + (isAr ? '3 معجزات (آية 1-5)' : (isEs ? '3 Milagros (a.1-5)' : '3 Miracles (v.1-5)'));
      } else {
        topMiracleLink.innerHTML = '<span class="gold-star-icon">★</span> ' + (isAr ? ('إعجاز : آية ' + vM) : (isEs ? ('Milagro : a.' + vM) : ('Miracle : v.' + vM)));
      }
    }

    const subEl = document.getElementById('subHeaderInfoEl');
    if (subEl) {
      subEl.textContent = isAr
        ? (typeL + " (" + lieuL + ") • التفسير المختصر الصحيح")
        : (isEn ? (typeL + " (" + lieuL + ") • Saheeh International & Exegesis") : (isEs ? (typeL + " (" + lieuL + ") • Traducción Sheikh Isa García y Exégesis") : (typeL + " (" + lieuL + ") • Traduction Muhammad Hamidullah (1977) & Exégèse")));
    }

    const estMiracleActuel = Boolean(vData.miracle);
    if (stage) stage.classList.toggle('is-miracle-stage', estMiracleActuel);

    const jEl = document.getElementById('verseJumperSelect');
    if (jEl) {
      jEl.classList.toggle('is-miracle-gold', estMiracleActuel);
      for (let idx = 0; idx < jEl.options.length; idx++) {
        const opt = jEl.options[idx];
        const vNum = idx + 1;
        const vEstMir = Boolean(S.versets[idx] && S.versets[idx].miracle);
        opt.textContent = (vEstMir ? "★ " : "") + motV + " " + vNum + " / " + S.nbVersets + (vEstMir ? (" (" + motMiracle + ")") : "");
      }
    }

    const arEl = document.getElementById('arabicVerseEl'), frEl = document.getElementById('frenchVerseEl');
    arEl.innerHTML = vData.texteArabe;
    if (isAr) {
      frEl.innerHTML = ""; frEl.style.display = "none"; arEl.style.marginBottom = "0px";
    } else {
      frEl.innerHTML = numVersetActuel + ". " + (isEn ? (vData.tradEn || vData.tradPropre) : (isEs ? (vData.tradEs || vData.tradPropre) : vData.tradPropre));
      frEl.style.display = "block"; arEl.style.marginBottom = "22px";
    }

    playBtn.textContent = txtPlay();
    replayBtn.textContent = isAr ? "↺ إعادة" : (isEn ? "↺ Replay" : (isEs ? "↺ Repetir" : "↺ Rejouer"));
    document.getElementById('switchAutoTextEl').textContent = isAr ? "الانتقال التلقائي للآية التالية" : (isEn ? "Auto-advance" : (isEs ? "Avance automático" : "Enchaîner automatiquement"));

    const tBox = document.querySelector('.tafsir-box'), mExpl = document.getElementById('mainExplanationEl');
    tBox.setAttribute('dir', isAr ? 'rtl' : 'ltr'); tBox.style.textAlign = isAr ? 'right' : 'left';
    const _tafsirTags = { ar: "التفسير المختصر وبيان المعنى", en: "Tafsir & Verse Explanation", es: "Tafsir y Explicación de la Aleya", de: "Tafsir & Verserklärung", it: "Tafsir e Spiegazione del Versetto", id: "Tafsir & Penjelasan Ayat", ru: "Тафсир и толкование аята", fr: "Tafsir & Explication du verset" };
    document.getElementById('tafsirSectionTagEl').textContent = _tafsirTags[currentLang] || _tafsirTags.fr;
    const _explMap = { ar: vData.explicationAr, en: vData.explicationEn, es: vData.explicationEs, de: vData.explicationDe, it: vData.explicationIt, id: vData.explicationId, ru: vData.explicationRu, fr: vData.explicationUnanime };
    mExpl.innerHTML = _explMap[currentLang] || vData.explicationEn || vData.explicationUnanime;
    mExpl.style.fontFamily = isAr ? "'Scheherazade New','Amiri',serif" : "";

    appliquerTailleTexte();

    const exC = document.getElementById('extraNotesContainer');
    let exH = '';
    if (currentLang === 'fr' && vData.precisionConsensus) exH += '<div class="consensus-note">' + vData.precisionConsensus + '</div>';
    else if (isEn && vData.precisionEn) exH += '<div class="consensus-note">' + vData.precisionEn + '</div>';
    else if (isEs && vData.precisionEs) exH += '<div class="consensus-note">' + vData.precisionEs + '</div>';
    else if (isAr && vData.precisionAr) exH += '<div class="consensus-note" style="border-left:none;border-right:3px solid var(--sky-bright);border-radius:12px 0 0 12px;font-family:\'Scheherazade New\',serif;font-size:1.22rem;">' + vData.precisionAr + '</div>';
    exC.innerHTML = exH;

    document.getElementById('miracleContainer').innerHTML = construireMiracle(vData.miracle);
    document.getElementById('prevVerseLink').textContent = isAr ? "‹ السابقة" : (isEn ? "‹ Previous" : (isEs ? "‹ Anterior" : "‹ Précédent"));
    document.getElementById('nextVerseLink').textContent = isAr ? "التالية ›" : (isEn ? "Next ›" : (isEs ? "Siguiente ›" : "Suivant ›"));
  }

  function changerLangueVerset(l) { currentLang = l; /* CT_SYNC_USERLANG_V53 */ try { localStorage.setItem('site_lang_v32', l); localStorage.setItem('corantafsir_user_lang_v77', l); if (/^(fr|en|es|ar)$/i.test(l)) localStorage.removeItem('corantafsir_lang_ext_v77'); } catch(e){} appliquerLangueVerset(); }
  appliquerLangueVerset();

  function allerAuVerset(n, auto) {
    const _mLp = (window.location.pathname || "").match(/^\/(en|es|ar|de|it|id|ru)\//i); const _prefU = _mLp ? ("/" + _mLp[1].toLowerCase() + "/") : "/";
    if (!window.SOURATE_DATA || !window.SOURATE_DATA.versets[n - 1]) { window.location.href = _prefU + "sourate-" + numSourateActuelle + "-verset-" + n; return; }
    if (window.__wbwAudioClickPro) window.__wbwAudioClickPro.stopper(); if (!audio.paused) audio.pause(); arreterVisuel();
    numVersetActuel = n; const vD = window.SOURATE_DATA.versets[n - 1]; codeAudio = vD.codeAudio; majAudio();
    memoriserLecture(numSourateActuelle, n);
    document.getElementById('badgeNumEl').textContent = numSourateActuelle + " : " + n;
    const jEl = document.getElementById('verseJumperSelect');
    if (jEl) jEl.value = "/sourate-" + numSourateActuelle + "-verset-" + n;
    const _cleanU = u => String(u || '').replace(/^\/?(sourate-\d+-verset-\d+)\.html/i, _prefU + '$1').replace(/^\/?index\.html/i, _prefU);
    document.getElementById('prevVerseLink').setAttribute('href', _cleanU(vD.lienPrecedent));
    document.getElementById('nextVerseLink').setAttribute('href', _cleanU(vD.lienSuivant));
    appliquerLangueVerset();
    try { history.pushState({ verset: n }, '', _prefU + "sourate-" + numSourateActuelle + "-verset-" + n + (window.location.search || "")); } catch(e){}
    if (auto) toggleAudioSync();
  }

  function naviguerVerset(ev, lien, auto) {
    const m = String(lien || '').split('?')[0].match(/^(?:\/(?:en|es|ar|de|it|id|ru))?\/?sourate-(\d+)-verset-(\d+)(?:\.html)?$/i);
    if (m && Number(m[1]) === numSourateActuelle) {
      if (ev) ev.preventDefault();
      allerAuVerset(Number(m[2]), auto);
      return false;
    }
    const estClicSuivant = Boolean(
      (ev && ev.currentTarget && ev.currentTarget.id === 'nextVerseLink') ||
      (ev && ev.target && ev.target.closest && ev.target.closest('#nextVerseLink')) ||
      (!ev && auto)
    );
    if (estClicSuivant) {
      if (ev) ev.preventDefault();
      if (window.__wbwAudioClickPro) window.__wbwAudioClickPro.stopper();
      if (!audio.paused) audio.pause();
      arreterVisuel();
      if (typeof window.__ouvrirModalFinSourate === 'function') {
        window.__ouvrirModalFinSourate(numSourateActuelle);
      }
      return false;
    }
    return true;
  }
  audio.onended = () => {
    arreterVisuel();
    if (!autoCheck.checked) return;
    const nextHref = document.getElementById('nextVerseLink').getAttribute('href');
    const mNext = String(nextHref || '').split('?')[0].match(/^(?:\/(?:en|es|ar|de|it|id|ru))?\/?sourate-(\d+)-verset-(\d+)(?:\.html)?$/i);
    if (mNext && Number(mNext[1]) === numSourateActuelle) {
      naviguerVerset(null, nextHref, true);
    } else {
      setTimeout(() => {
        const totalV = (window.SOURATE_DATA && window.SOURATE_DATA.nbVersets) ? Number(window.SOURATE_DATA.nbVersets) : numVersetActuel;
        if (audio.paused && numVersetActuel >= totalV && typeof window.__ouvrirModalFinSourate === 'function') {
          window.__ouvrirModalFinSourate(numSourateActuelle);
        }
      }, 90);
    }
  };

  
;
let modeMotAMotActif = localStorage.getItem('coran_wbw_mode') === '1';
    let modeTajweedActif = localStorage.getItem('coran_tajweed_mode') === '1';
    let modeSuiviActif = true; try { localStorage.removeItem('coran_suivi_mode'); } catch(e){}
    // Karaoké réservé exclusivement à Mahmoud Khalil Al-Hussary
    /* __SUIVI_AUTO_TOUJOURS_V1__ */
function suiviDisponible() { return true; }
function majBoutonSuivi() {
modeSuiviActif = true;
try { localStorage.removeItem('coran_suivi_mode'); } catch(e){}
const b = document.getElementById('btnToggleSuivi'); if (b) b.remove();
const b2 = document.getElementById('btnSuiviUniverselV77'); if (b2) b2.remove();
}
function basculerSuivi() { modeSuiviActif = true; majBoutonSuivi(); }
    let cacheWbwData = {};
    let cacheTajweedVerset = {};
    let cacheTradMot = {};
    let cacheSegmentsRecitateur = {};
    let motsActuelsDuVerset = [];
    let dernierVersetCharge = '';

    let brownAudioCtx = null;
    let brownGainNode = null;
    let brownActif = false;
    let brownVolume = parseFloat(localStorage.getItem('coran_brown_vol') || '0.35');
    if (isNaN(brownVolume) || brownVolume < 0.02 || brownVolume > 1) brownVolume = 0.35;

    function initialiserBrownNoise() {
      if (brownAudioCtx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      brownAudioCtx = new AudioCtx();
      const bufferSize = brownAudioCtx.sampleRate * 5;
      const noiseBuffer = brownAudioCtx.createBuffer(2, bufferSize, brownAudioCtx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const output = noiseBuffer.getChannelData(ch);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = output[i];
          output[i] *= 3.2;
        }
      }
      const whiteNoise = brownAudioCtx.createBufferSource();
      whiteNoise.buffer = noiseBuffer;
      whiteNoise.loop = true;
      const filter = brownAudioCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      brownGainNode = brownAudioCtx.createGain();
      brownGainNode.gain.value = brownVolume;
      whiteNoise.connect(filter);
      filter.connect(brownGainNode);
      brownGainNode.connect(brownAudioCtx.destination);
      whiteNoise.start(0);
    }

    function basculerBrownNoise() {
      const btn = document.getElementById('btnToggleBrown');
      const volBox = document.getElementById('brownVolBox');
      const slider = document.getElementById('brownVolSlider');
      if (slider) slider.value = Math.round(brownVolume * 100);
      if (!brownActif) {
        initialiserBrownNoise();
        if (brownAudioCtx && brownAudioCtx.state === 'suspended') brownAudioCtx.resume();
        if (brownGainNode) brownGainNode.gain.setTargetAtTime(brownVolume, brownAudioCtx.currentTime, 0.08);
        brownActif = true;
        if (btn) btn.classList.add('active');
        if (volBox) volBox.style.display = 'inline-flex';
      } else {
        if (brownGainNode && brownAudioCtx) {
          brownGainNode.gain.setTargetAtTime(0.0001, brownAudioCtx.currentTime, 0.08);
          setTimeout(() => { if (!brownActif && brownAudioCtx) brownAudioCtx.suspend(); }, 120);
        }
        brownActif = false;
        if (btn) btn.classList.remove('active');
        if (volBox) volBox.style.display = 'none';
      }
    }

    function definirVolumeBrown(valPct) {
      brownVolume = Math.max(0.02, Math.min(1, parseFloat(valPct) / 100));
      try { localStorage.setItem('coran_brown_vol', String(brownVolume)); } catch(e){}
      if (brownGainNode && brownAudioCtx && brownActif) {
        brownGainNode.gain.setTargetAtTime(brownVolume, brownAudioCtx.currentTime, 0.05);
      }
    }

    function ajusterVolumeBrown(delta) {
      const nv = Math.max(0.02, Math.min(1, Math.round((brownVolume + delta) * 100) / 100));
      const slider = document.getElementById('brownVolSlider');
      if (slider) slider.value = Math.round(nv * 100);
      definirVolumeBrown(nv * 100);
    }

    const UI_WBW_I18N = {
      fr: { btnWbw: "📖 Mot à mot", btnSuivi: "✨ Suivi", btnTaj: "🎨 Tajwid", btnBrown: "🌊 Bruit Brun", pos: "Mot coranique", lemma: "Lemme / Forme dérivée :", root: "Racine (Root) :", close: "Fermer" },
      en: { btnWbw: "📖 Word by Word", btnSuivi: "✨ Follow", btnTaj: "🎨 Tajweed", btnBrown: "🌊 Brown Noise", pos: "Quranic Word", lemma: "Lemma / Derived form:", root: "Root:", close: "Cancel" },
      es: { btnWbw: "📖 Palabra por palabra", btnSuivi: "✨ Seguimiento", btnTaj: "🎨 Tajwid", btnBrown: "🌊 Ruido Marrón", pos: "Palabra coránica", lemma: "Lema / Forma derivada:", root: "Raíz (Root):", close: "Cerrar" },
      ar: { btnWbw: "📖 كلمة بكلمة", btnSuivi: "✨ المتابعة", btnTaj: "🎨 التجويد", btnBrown: "🌊 ضوضاء بنية", pos: "كلمة قرآنية", lemma: "الصيغة المشتقة :", root: "الجذر اللغوي :", close: "إغلاق" }
    };

    const QDC_RECITER_IDS = {
      "Yasser_Ad-Dussary_128kbps": 174,
      "Alafasy_128kbps": 7,
      "Abdurrahmaan_As-Sudais_192kbps": 3,
      "Saood_ash-Shuraym_128kbps": 10,
      "Husary_128kbps": 6,
      "Husary_128kbps_Mujawwad": null,
      "Husary_Muallim_128kbps": 12,
      "Minshawy_Murattal_128kbps": 9
    };

    const DICO_CORAN_EXACT = {
      "الم": { fr: "Alif, Lam, Mim", en: "Alif, Lam, Mim", es: "Alif, Lam, Mim", ar: "ألف لام ميم" },
      "فِيهِ": { fr: "en lui (à son sujet)", en: "in it", es: "en él", ar: "فِيهِ" },
      "رَيْبَ": { fr: "doute", en: "doubt", es: "duda", ar: "رَيْبَ" },
      "لَا": { fr: "aucun (pas de)", en: "no", es: "ninguna", ar: "لَا" },
      "ٱلْكِتَـٰبُ": { fr: "le Livre", en: "the Book", es: "el Libro", ar: "ٱلْكِتَـٰبُ" },
      "ذَٰلِكَ": { fr: "Ce (Voici)", en: "That / This", es: "Este", ar: "ذَٰلِكَ" },
      "لِّلْمُتَّقِينَ": { fr: "pour les pieux", en: "for the righteous", es: "para los piadosos", ar: "لِّلْمُتَّقِينَ" },
      "هُدًى": { fr: "un guide", en: "guidance", es: "una guía", ar: "هُدًى" }
    };

    const DICO_GLOSS_FR = {
      "in it": "en lui", "doubt": "doute", "no": "aucun", "the book": "le Livre", "that": "ce",
      "for the righteous": "pour les pieux", "guidance": "un guide", "a guidance": "un guide",
      "you may be": "tu sois", "in your body": "dans ton corps", "we will save you": "nous te sauverons"
    };
    const DICO_GLOSS_ES = {
      "in it": "en él", "doubt": "duda", "no": "ninguna", "the book": "el Libro", "that": "este",
      "for the righteous": "para los piadosos", "guidance": "una guía", "a guidance": "una guía"
    };

    function retirerBalisesHtml(str) {
      let out = '';
      let inTag = false;
      const s = str || '';
      for (let i = 0; i < s.length; i++) {
        if (s[i] === '<') inTag = true;
        else if (s[i] === '>') inTag = false;
        else if (!inTag) out += s[i];
      }
      return out;
    }

    function squeletteSansVoyelles(motArabe) {
      let s = '';
      const txt = retirerBalisesHtml(motArabe || '');
      for (let i = 0; i < txt.length; i++) {
        const c = txt.charCodeAt(i);
        if ((c >= 0x0621 && c <= 0x064A && c !== 0x0640) || c === 0x0671) {
          s += (c === 0x0671) ? 'ا' : txt[i];
        }
      }
      return s;
    }

    function extraireMotsTajweedPropres(htmlTajweedComplet) {
      if (!htmlTajweedComplet) return [];
      const temp = document.createElement('div'); temp.innerHTML = htmlTajweedComplet;
      temp.querySelectorAll('span.end').forEach(el => el.remove());
      const src = temp.innerHTML.trim();
      const tokens = [];
      let courant = '';
      let profTag = 0;

      for (let i = 0; i < src.length; i++) {
        const ch = src[i];
        const codeCh = src.charCodeAt(i);
        if (ch === '<') { profTag++; courant += ch; }
        else if (ch === '>') { if (profTag > 0) profTag--; courant += ch; }
        else if (codeCh <= 32 && profTag === 0) {
          if (courant.trim().length > 0) { tokens.push(courant.trim()); courant = ''; }
        } else { courant += ch; }
      }
      if (courant.trim().length > 0) tokens.push(courant.trim());
      return tokens.filter(tok => squeletteSansVoyelles(tok).length > 0);
    }

    
/* CT_WBW_LANGS_V42 */
if (typeof UI_WBW_I18N === 'object' && UI_WBW_I18N && UI_WBW_I18N.en) {
  UI_WBW_I18N.de = Object.assign({}, UI_WBW_I18N.en, {
    btnWbw: "📖 Wort für Wort", btnSuivi: "✨ Folgen", btnTaj: "🎨 Tadschwid",
    btnBrown: "🌊 Braunes Rauschen", pos: "Koranisches Wort", lemma: "Lemma / Abgeleitete Form"
  });
  UI_WBW_I18N.it = Object.assign({}, UI_WBW_I18N.en, {
    btnWbw: "📖 Parola per parola", btnSuivi: "✨ Segui", btnTaj: "🎨 Tajwid",
    btnBrown: "🌊 Rumore Marrone", pos: "Parola coranica", lemma: "Lemma / Forma derivata"
  });
  UI_WBW_I18N.id = Object.assign({}, UI_WBW_I18N.en, {
    btnWbw: "📖 Kata per Kata", btnSuivi: "✨ Ikuti", btnTaj: "🎨 Tajwid",
    btnBrown: "🌊 Derau Cokelat", pos: "Kata Al-Qur'an", lemma: "Lema / Bentuk turunan"
  });
  UI_WBW_I18N.ru = Object.assign({}, UI_WBW_I18N.en, {
    btnWbw: "📖 Слово за словом", btnSuivi: "✨ Следовать", btnTaj: "🎨 Таджвид",
    btnBrown: "🌊 Коричневый шум", pos: "Кораническое слово", lemma: "Лемма / Производная форма"
  });
}
/* END_CT_WBW_LANGS_V42 */

function majTextesInterfaceWbw() {
      const lg = (typeof currentLang !== 'undefined' && UI_WBW_I18N[currentLang]) ? currentLang : 'fr';
      const t = UI_WBW_I18N[lg];
      const bW = document.getElementById('btnToggleWbw');
      const bT = document.getElementById('btnToggleTajweed');
      const bB = document.getElementById('btnToggleBrown');
      if (bW) { bW.textContent = t.btnWbw; bW.style.display = (lg === 'ar') ? 'none' : 'inline-block'; }
      if (bT) bT.textContent = t.btnTaj;
      majBoutonSuivi();
      if (bB) bB.textContent = t.btnBrown;
      const lLem = document.getElementById('wbwLabelLemma');
      if (lLem) lLem.textContent = t.lemma;
      const lRoot = document.getElementById('wbwLabelRoot');
      if (lRoot) lRoot.textContent = t.root;
      const bCl = document.getElementById('wbwModalCancelBtn');
      if (bCl) bCl.textContent = t.close;
    }

    async function prechargerSegmentsKaraoke() {
      const selRec = document.getElementById('reciterSelect');
      if (!selRec) return null;
      const qdcId = QDC_RECITER_IDS[selRec.value] || 13;
      const cleChap = qdcId + '_chap_' + numSourateActuelle;
      if (cacheSegmentsRecitateur[cleChap]) return cacheSegmentsRecitateur[cleChap];
      try {
        const urlSeg = 'https://api.qurancdn.com/api/qdc/audio/reciters/' + qdcId + '/audio_files?chapter=' + numSourateActuelle + '&segments=true';
        const r = await fetch(urlSeg);
        const j = await r.json();
        if (j && j.audio_files && j.audio_files[0] && j.audio_files[0].verse_timings) {
          cacheSegmentsRecitateur[cleChap] = j.audio_files[0];
          return j.audio_files[0];
        }
      } catch (e) {}
      return null;
    }

    // Mot à mot calé directement sur la traduction de Muhammad Hamidullah (Zéro antislash pour compatibilité template literal)
    const GLOSE_HAMIDULLAH_FR = {
      "1:1": ["Au nom", "d'Allah", "le Tout Miséricordieux", "le Très Miséricordieux"],
      "1:2": ["Louange", "à Allah", "Seigneur", "des mondes"],
      "1:3": ["Le Tout Miséricordieux", "le Très Miséricordieux"],
      "1:4": ["Maître", "du Jour", "de la rétribution"],
      "1:5": ["C'est Toi [Seul]", "que nous adorons", "et c'est Toi [Seul]", "dont nous implorons secours"],
      "1:6": ["Guide-nous", "dans le droit", "chemin"],
      "1:7": ["le chemin", "de ceux que", "Tu as comblés de faveurs", "sur eux", "non pas de ceux", "qui ont encouru Ta colère", "sur eux", "ni", "des égarés"],
      "2:1": ["Alif, Lam, Mim"],
      "2:2": ["C'est", "le Livre", "il n'y a aucun", "doute", "au sujet duquel", "c'est un guide", "pour les pieux"],
      "2:3": ["Ceux qui", "croient", "à l'inconnaissable", "et accomplissent", "la Salât", "et de ce que", "Nous leur avons attribué", "dépensent"],
      "2:4": ["et qui", "croient", "à ce qui", "t'a été descendu (révélé)", "vers toi", "et à ce qui", "a été descendu", "avant", "toi", "et quant à l'au-delà", "ils", "ont la certitude"],
      "2:5": ["Ceux-là", "sont sur", "le bon chemin", "de", "leur Seigneur", "et ce sont", "eux", "qui réussissent"],
      "10:92": ["Nous allons aujourd'hui", "épargner", "ton corps", "afin que tu deviennes", "pour ceux qui", "sont tes successeurs", "un signe", "Cependant", "beaucoup", "de", "gens", "à", "Nos signes (d'avertissement)", "ne prêtent aucune attention."],
      "96:1": ["Lis", "au nom", "de ton Seigneur", "qui", "a créé"],
      "96:2": ["Il a créé", "l'homme", "d'une", "adhérence"],
      "96:3": ["Lis !", "Ton Seigneur", "est le Très Noble"],
      "96:4": ["qui", "a enseigné", "par la plume"],
      "96:5": ["a enseigné", "à l'homme", "ce qu'il", "ne savait pas"]
    };
    const PONT_SENS_HAMIDULLAH = {
      book:["livre"], doubt:["doute"], in:["sujet","duquel","dans","en"], it:["sujet","duquel","lui","elle"],
      no:["aucun","pas","point","nul"], that:["c'est","ce","cela","voici"], this:["c'est","ce","ceci"],
      guidance:["guide","chemin"], righteous:["pieux","craignent"], god:["pieux","allah"],
      believe:["croient","foi"], unseen:["inconnaissable","invisible"], prayer:["salat","priere"],
      spend:["depensent"], provided:["attribue"], sent:["descendu","revele"], before:["avant"],
      hereafter:["au-dela","future"], lord:["seigneur"], successful:["reussissent"]
    };
    function normaliserAsciiSimple(str) {
      const s = String(str || '').toLowerCase().normalize('NFD');
      let out = '';
      for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i);
        if (c >= 0x0300 && c <= 0x036f) continue;
        if ((c >= 97 && c <= 122) || (c >= 48 && c <= 57)) out += s[i];
        else out += ' ';
      }
      return out.trim();
    }
    function retirerNumeroVersetDebut(str) {
      let s = String(str || '').trim();
      let i = 0;
      while (i < s.length && s.charCodeAt(i) >= 48 && s.charCodeAt(i) <= 57) i++;
      if (i > 0 && i < s.length && (s[i] === '.' || s[i] === '-')) {
        return s.slice(i + 1).trim();
      }
      return s;
    }
    async function traduireGlossaireVerset(mots, langCible, cleVerset) {
      if (langCible === 'ar') {
        mots.forEach(w => { w.tradLocalisee = ''; });
        return;
      }
      const manuel = (langCible === 'fr') ? GLOSE_HAMIDULLAH_FR[cleVerset] : null;
      if (manuel && manuel.length === mots.length) {
        mots.forEach((w, i) => { w.tradLocalisee = manuel[i]; w.estManuelFr = true; });
        return;
      }
      const S = window.SOURATE_DATA;
      const vData = (S && S.versets) ? S.versets[numVersetActuel - 1] : null;
      const phrase = vData ? (langCible === 'en' ? (vData.tradEn || '') : (langCible === 'es' ? (vData.tradEs || '') : (vData.tradPropre || ''))) : '';
      if (false && (langCible === 'fr' || langCible === 'es') && phrase && mots.length > 0) {
        const txt = document.createElement('textarea');
        txt.innerHTML = phrase;
        const propre = retirerNumeroVersetDebut(txt.value);
        if (mots.length === 1) {
          mots[0].tradLocalisee = propre;
          return;
        }
        const outils = new Set(['le','la','les','l','un','une','des','du','de','d','au','aux','a','en','dans','sur','par','pour','vers','sans','avec','ce','cet','cette','ces','mon','ton','son','ma','ta','sa','mes','tes','ses','notre','votre','leur','nos','vos','leurs','je','tu','il','elle','on','nous','vous','ils','elles','me','te','se','lui','y','qui','que','qu','dont','ou','et','ni','mais','car','ne','n','pas','point','plus','aucun','aucune','c','est','sont','tout','tous','toute','toutes','tres','comme','afin','sujet']);
        const bruts = propre.split(' ').filter(Boolean);
        const groupes = [];
        let buf = [];
        const ponctForte = ',.;:!?])';
        for (let i = 0; i < bruts.length; i++) {
          const t = bruts[i];
          const sm = normaliserAsciiSimple(t).split(' ').filter(Boolean);
          const dernier = sm[sm.length - 1] || '';
          const estOutil = sm.length > 0 && sm.every(x => outils.has(x));
          buf.push(t);
          const rest = bruts.length - 1 - i;
          const manq = mots.length - (groupes.length + 1);
          const dernChar = t[t.length - 1] || '';
          if (rest <= manq) {
            groupes.push(buf.join(' '));
            buf = [];
          } else if ((!estOutil && !outils.has(dernier)) || ponctForte.includes(dernChar) || buf.length >= 4) {
            groupes.push(buf.join(' '));
            buf = [];
          }
        }
        if (buf.length) {
          if (groupes.length) groupes[groupes.length - 1] += ' ' + buf.join(' ');
          else groupes.push(buf.join(' '));
        }
        while (groupes.length > mots.length && groupes.length > 1) {
          let mI = 0, mL = 9999;
          for (let i = 0; i < groupes.length - 1; i++) {
            const l = groupes[i].length + groupes[i + 1].length;
            if (l < mL) { mL = l; mI = i; }
          }
          groupes.splice(mI, 2, groupes[mI] + ' ' + groupes[mI + 1]);
        }
        const pris = new Array(groupes.length).fill(false);
        mots.forEach((w, i) => {
          const enW = normaliserAsciiSimple((w.translation && w.translation.text) || '').split(' ').filter(Boolean);
          const cibleIdx = Math.min(groupes.length - 1, Math.round((i * (groupes.length - 1)) / Math.max(1, mots.length - 1)));
          let bestJ = -1, bestSc = -99;
          for (let j = Math.max(0, cibleIdx - 2); j <= Math.min(groupes.length - 1, cibleIdx + 2); j++) {
            if (pris[j]) continue;
            const gNorm = normaliserAsciiSimple(groupes[j]);
            let sc = -Math.abs(j - cibleIdx) * 0.6;
            enW.forEach(ew => {
              (PONT_SENS_HAMIDULLAH[ew] || [ew.slice(0,4)]).forEach(frK => {
                if (frK.length >= 3 && gNorm.includes(frK)) sc += 5;
              });
            });
            if (sc > bestSc) { bestSc = sc; bestJ = j; }
          }
          if (bestJ === -1) bestJ = pris.findIndex(p => !p);
          if (bestJ !== -1) {
            pris[bestJ] = true;
            w.tradLocalisee = groupes[bestJ];
          } else {
            w.tradLocalisee = groupes[cibleIdx] || '';
          }
        });
        return;
      }
      mots.forEach(w => { w.tradLocalisee = (w.translation && w.translation.text) ? w.translation.text : ''; });
    }

    async function chargerDonneesMotAMotEtTajweed() {
      majTextesInterfaceWbw();
      const langSite = (typeof window.__getCtTrueLang === 'function') ? window.__getCtTrueLang() : 'fr'; /* CT_ACTIVE_LANG_V52 */ window.__ctActiveLang = langSite;
      const afficherMotAMot = modeMotAMotActif && (langSite !== 'ar');

      const btnWbw = document.getElementById('btnToggleWbw');
      const btnTaj = document.getElementById('btnToggleTajweed');
      if (btnWbw) btnWbw.classList.toggle('active', afficherMotAMot);
      if (btnTaj) btnTaj.classList.toggle('active', modeTajweedActif);

      const arEl = document.getElementById('arabicVerseEl');
      const wbwBox = document.getElementById('wbwStageContainer');
      const legBar = document.getElementById('tajweedLegendBar');
      if (!arEl || !wbwBox) return;

      if (legBar) legBar.style.display = modeTajweedActif ? 'flex' : 'none';

      const cleVerset = numSourateActuelle + ':' + numVersetActuel;
      dernierVersetCharge = cleVerset + '_' + langSite + '_' + (modeMotAMotActif ? '1' : '0') + '_' + (modeTajweedActif ? '1' : '0');


      if (!cacheWbwData[cleVerset]) {
        try {
          const [respWords, respTaj] = await Promise.all([
            fetch('https://api.quran.com/api/v4/verses/by_key/' + cleVerset + '?language=en&words=true&word_fields=text_uthmani,text_uthmani_tajweed,audio_url'),
            fetch('https://api.quran.com/api/v4/quran/verses/uthmani_tajweed?verse_key=' + cleVerset)
          ]);
          const jsonWords = await respWords.json();
          const jsonTaj = await respTaj.json();
          if (jsonWords && jsonWords.verse) cacheWbwData[cleVerset] = jsonWords.verse;
          if (jsonTaj && jsonTaj.verses && jsonTaj.verses[0] && jsonTaj.verses[0].text_uthmani_tajweed) {
            cacheTajweedVerset[cleVerset] = jsonTaj.verses[0].text_uthmani_tajweed;
          }
        } catch (err) { return; }
      }

      const dataVerset = cacheWbwData[cleVerset];
      if (!dataVerset || !dataVerset.words) return;

      const htmlTajComplet = cacheTajweedVerset[cleVerset] || dataVerset.text_uthmani_tajweed || '';
      const vraisMots = dataVerset.words.filter(w => w.char_type_name === 'word');
      const tokensTajweed = extraireMotsTajweedPropres(htmlTajComplet);

      let totalPoidsLettres = 0;
      vraisMots.forEach((w, idx) => {
        w.indexMotReel = idx + 1;
        w.totalMotsVerset = vraisMots.length;
        w.poidsLettres = Math.max(2, squeletteSansVoyelles(w.text_uthmani).length);
        totalPoidsLettres += w.poidsLettres;
        if (tokensTajweed[idx]) w.htmlTajweedMot = tokensTajweed[idx];
        else if (w.text_uthmani_tajweed) w.htmlTajweedMot = w.text_uthmani_tajweed;
        else w.htmlTajweedMot = w.text_uthmani;
      });

      let cumul = 0;
      vraisMots.forEach(w => {
        w.ratioDebut = cumul / (totalPoidsLettres || 1);
        cumul += w.poidsLettres;
        w.ratioFin = cumul / (totalPoidsLettres || 1);
      });
      motsActuelsDuVerset = vraisMots;
      window.__wbwCleVersetActuelle = cleVerset;
      window.__wbwMotsCourants = vraisMots;
      if (window.__wbwAudioClickPro) { window.__wbwAudioClickPro.stopper(); window.__wbwAudioClickPro.attacherArretAuto(); }

      /* __WBW_FR_PRIMARY_V3__ */
      vraisMots.forEach(w => { w.estManuelFr = false; w.tradLocalisee = ''; });
      let __wbwStaticOk = false;
      if (langSite === 'fr') {
        try {
          window.__cacheWbwFrJson = window.__cacheWbwFrJson || {};
          window.__promWbwFrJson = window.__promWbwFrJson || {};
          const __sNum = String(numSourateActuelle);
          const __dataS = Object.prototype.hasOwnProperty.call(window.__cacheWbwFrJson, __sNum)
            ? window.__cacheWbwFrJson[__sNum]
            : await (window.__promWbwFrJson[__sNum] || (window.__promWbwFrJson[__sNum] = fetch('/assets/wbw-fr/' + encodeURIComponent(__sNum) + '.json?v=4')
                .then(r => r.ok ? r.json() : null)
                .then(d => { window.__cacheWbwFrJson[__sNum] = (d && typeof d === 'object') ? d : null; return window.__cacheWbwFrJson[__sNum]; })
                .catch(() => { window.__cacheWbwFrJson[__sNum] = null; return null; })));
          const __arrFr = __dataS && __dataS[cleVerset];
          if (Array.isArray(__arrFr) && __arrFr.length === vraisMots.length) {
            vraisMots.forEach((w, i) => {
              const t = String(__arrFr[i] || '').trim();
              if (t) { w.tradLocalisee = t; w.estManuelFr = true; }
            });
            __wbwStaticOk = true;
          }
        } catch (e) {}
      }
/* CT_WBW_LOCAL_4LANGS_V51 */
if (!__wbwStaticOk && /^(de|it|id)$/.test(langSite)) {
  try {
    window.__cacheWbwLocalLang = window.__cacheWbwLocalLang || {};
    window.__promWbwLocalLang = window.__promWbwLocalLang || {};
    var __sKey51 = langSite + ':' + String(numSourateActuelle);
    var __data51 = Object.prototype.hasOwnProperty.call(window.__cacheWbwLocalLang, __sKey51)
      ? window.__cacheWbwLocalLang[__sKey51]
      : await (window.__promWbwLocalLang[__sKey51] || (window.__promWbwLocalLang[__sKey51] = fetch('/assets/wbw-' + langSite + '/' + encodeURIComponent(String(numSourateActuelle)) + '.json?v=1')
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (d) { window.__cacheWbwLocalLang[__sKey51] = (d && typeof d === 'object') ? d : null; return window.__cacheWbwLocalLang[__sKey51]; })
          .catch(function () { window.__cacheWbwLocalLang[__sKey51] = null; return null; })));
    var __arr51 = __data51 && __data51[cleVerset];
    if (Array.isArray(__arr51) && __arr51.length === vraisMots.length) {
      var __ok51 = 0;
      for (var __i51 = 0; __i51 < vraisMots.length; __i51++) {
        var __t51 = String(__arr51[__i51] || '').trim();
        if (__t51) { vraisMots[__i51].tradLocalisee = __t51; __ok51++; }
      }
      if (__ok51 === vraisMots.length) __wbwStaticOk = true;
    }
  } catch (__e51) {}
}
/* END_CT_WBW_LOCAL_4LANGS_V51 */
/* CT_WBW_NATIVE_API_V42 */
if (!__wbwStaticOk && (langSite === 'de' || langSite === 'it' || langSite === 'id' || langSite === 'ru' || langSite === 'es')) {
  try {
    window.__cacheWbwFullLang = window.__cacheWbwFullLang || {};
    var __kFull = langSite + ':' + cleVerset;
    var __cachedArr = window.__cacheWbwFullLang[__kFull];

    if (Array.isArray(__cachedArr) && __cachedArr.length === vraisMots.length) {
      for (var __ci = 0; __ci < vraisMots.length; __ci++) {
        vraisMots[__ci].tradLocalisee = __cachedArr[__ci];
      }
      __wbwStaticOk = true;
    } else {
      var __resArr = new Array(vraisMots.length).fill('');

      // Etape A : tente les gloses natives Quran.com pour DE, ID, RU (en rejetant les doublons anglais non traduits)
      if (langSite === 'de' || langSite === 'id' || langSite === 'ru') {
        try {
          var __rApi = await fetch('https://api.quran.com/api/v4/verses/by_key/' + cleVerset + '?language=' + langSite + '&words=true');
          if (__rApi.ok) {
            var __jApi = await __rApi.json();
            var __wApi = (__jApi && __jApi.verse && Array.isArray(__jApi.verse.words))
              ? __jApi.verse.words.filter(function (x) { return x && x.char_type_name === 'word'; })
              : [];
            for (var __ai = 0; __ai < vraisMots.length && __ai < __wApi.length; __ai++) {
              var __tApi = (__wApi[__ai] && __wApi[__ai].translation && __wApi[__ai].translation.text) ? String(__wApi[__ai].translation.text).trim() : '';
              var __tEn = (vraisMots[__ai].translation && vraisMots[__ai].translation.text) ? String(vraisMots[__ai].translation.text).trim() : '';
              var __isSameAsEn = __tApi && __tEn && __tApi.toLowerCase() === __tEn.toLowerCase() && /[a-zA-Z]{3,}/.test(__tApi);
              if (__tApi && !__isSameAsEn) {
                __resArr[__ai] = __tApi;
              }
            }
          }
        } catch (__eApi) {}
      }

      // Etape B : traduit en 1 seule requete groupee tous les mots manquants (et tout l'italien IT) depuis l'anglais
      var __missingIdx = [];
      var __missingEn = [];
      for (var __mi = 0; __mi < vraisMots.length; __mi++) {
        if (!__resArr[__mi]) {
          var __enTxt = (vraisMots[__mi].translation && vraisMots[__mi].translation.text)
            ? String(vraisMots[__mi].translation.text).replace(/[\r\n]+/g, ' ').trim()
            : '';
          if (__enTxt) {
            __missingIdx.push(__mi);
            __missingEn.push(__enTxt);
          }
        }
      }

      if (__missingEn.length > 0) {
        try {
          var __gUrl = 'https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=' + encodeURIComponent(langSite) + '&dt=t&q=' + encodeURIComponent(__missingEn.join('\n'));
          var __gRes = await fetch(__gUrl);
          if (__gRes.ok) {
            var __gJson = await __gRes.json();
            var __gFull = (__gJson && Array.isArray(__gJson[0]))
              ? __gJson[0].map(function (seg) { return seg && seg[0] ? seg[0] : ''; }).join('')
              : '';
            var __gLines = __gFull.split(/\r?\n/);
            for (var __gi = 0; __gi < __missingIdx.length; __gi++) {
              var __trLine = (__gLines[__gi] || '').trim();
              if (__trLine) __resArr[__missingIdx[__gi]] = __trLine;
            }
          }
        } catch (__eGtx) {}
      }

      // Applique et met en cache
      var __okCount = 0;
      for (var __fi = 0; __fi < vraisMots.length; __fi++) {
        var __val = __resArr[__fi] || (vraisMots[__fi].translation && vraisMots[__fi].translation.text) || '';
        vraisMots[__fi].tradLocalisee = __val;
        __resArr[__fi] = __val;
        if (__val) __okCount++;
      }
      if (__okCount > 0) {
        window.__cacheWbwFullLang[__kFull] = __resArr;
        __wbwStaticOk = true;
      }
    }
  } catch (__eWbw43) {}
}
/* END_CT_WBW_NATIVE_API_V42 */
if (!__wbwStaticOk) await traduireGlossaireVerset(vraisMots, langSite, cleVerset);
      const signatureActuelle = cleVerset + '_' + langSite + '_' + (modeMotAMotActif ? '1' : '0') + '_' + (modeTajweedActif ? '1' : '0');
      if (signatureActuelle !== dernierVersetCharge) return;

      if (!afficherMotAMot) {
        wbwBox.style.display = 'none';
        arEl.style.display = 'block';
        arEl.innerHTML = '';
        vraisMots.forEach((w, idxW) => {
          const span = document.createElement('span');
          span.className = 'inline-clickable-word';
          span.dataset.wbwOrd = String(w.indexMotReel || (idxW + 1));
          span.dataset.wbwPos = String(w.position || w.indexMotReel || (idxW + 1));
          if (w.audio_url) span.dataset.wbwAudioUrl = w.audio_url;
          span.innerHTML = modeTajweedActif ? w.htmlTajweedMot : w.text_uthmani;
          span.onclick = (e) => { e.stopPropagation(); ouvrirModalMot(w); };
          arEl.appendChild(span);
          arEl.appendChild(document.createTextNode(' '));
        });
      } else {
        arEl.style.display = 'none';
        wbwBox.style.display = 'flex';
        wbwBox.innerHTML = '';
        vraisMots.forEach((w, idxW) => {
          const item = document.createElement('div');
          item.className = 'wbw-word-box';
          item.dataset.wbwOrd = String(w.indexMotReel || (idxW + 1));
          item.dataset.wbwPos = String(w.position || w.indexMotReel || (idxW + 1));
          if (w.audio_url) item.dataset.wbwAudioUrl = w.audio_url;
          const htmlMotArabe = modeTajweedActif ? w.htmlTajweedMot : w.text_uthmani;
          const motArabe = document.createElement('div');
          motArabe.className = 'wbw-ar';
          motArabe.innerHTML = htmlMotArabe;
          const traduction = document.createElement('div');
          traduction.className = 'wbw-tr';
          traduction.dataset.wbwEn = (w.translation && w.translation.text) ? w.translation.text : '';
          traduction.textContent = w.tradLocalisee || '';
          if (w.estManuelFr) {
            traduction.dataset.wbwManual = '1';
            traduction.dataset.wbwTrOk = langSite; /* CT_WBW_LOCK_V45 */ if (/^(de|it|id|ru)$/i.test(langSite)) { traduction.dataset.wbwTrLock = '1'; traduction.dataset.wbwManual = '1'; }
            traduction.dataset.wbwTrLock = '1';
            traduction.dataset.wbwTrFinal = w.tradLocalisee || '';
          }
          item.append(motArabe, traduction);
          item.onclick = () => ouvrirModalMot(w);
          wbwBox.appendChild(item);
        });
      }
    }

    function basculerMotAMot() {
      modeMotAMotActif = !modeMotAMotActif;
      try { localStorage.setItem('coran_wbw_mode', modeMotAMotActif ? '1' : '0'); } catch(e){}
      const bW = document.getElementById('btnToggleWbw');
      if (bW) bW.classList.toggle('active', modeMotAMotActif);
      Promise.resolve(chargerDonneesMotAMotEtTajweed()).then(() => {
        if (typeof window.__verifierV110 === 'function') window.__verifierV110();
      });
    }

    function basculerTajweed() {
      modeTajweedActif = !modeTajweedActif;
      try { localStorage.setItem('coran_tajweed_mode', modeTajweedActif ? '1' : '0'); } catch(e){}
      chargerDonneesMotAMotEtTajweed();
    }

    function ouvrirModalMot(w) {
      majTextesInterfaceWbw();
      const modal = document.getElementById('wbwWordModal');
      if (!modal) return;
      const lg = (typeof currentLang !== 'undefined' && UI_WBW_I18N[currentLang]) ? currentLang : 'fr';
      const t = UI_WBW_I18N[lg];

      const nomS = (window.SOURATE_DATA && window.SOURATE_DATA.nomSourate) ? window.SOURATE_DATA.nomSourate : ('Sourate ' + numSourateActuelle);
      const posReelle = w.indexMotReel || 1;
      document.getElementById('wbwModalRef').textContent = nomS + ' ' + numSourateActuelle + ':' + numVersetActuel + ':' + posReelle;
      document.getElementById('wbwModalAr').innerHTML = modeTajweedActif ? (w.htmlTajweedMot || w.text_uthmani) : w.text_uthmani;
      document.getElementById('wbwModalTr').textContent = (lg === 'ar') ? '' : (w.tradLocalisee || (w.translation && w.translation.text) || '');

      const squelette = squeletteSansVoyelles(w.text_uthmani);
      document.getElementById('wbwModalLemma').textContent = w.text_uthmani;
      document.getElementById('wbwModalRoot').textContent = squelette.split('').join(' ');

      const playerMot = document.getElementById('wbwSingleWordAudio');
      const pad3 = n => String(n).padStart(3, '0');
      const fichierMp3 = pad3(numSourateActuelle) + '_' + pad3(numVersetActuel) + '_' + pad3(posReelle) + '.mp3';
      const urlMot = 'https://audio.qurancdn.com/wbw/' + fichierMp3;

      const btnAudio = document.getElementById('wbwModalAudioBtn');
      btnAudio.onclick = () => { playerMot.src = urlMot; playerMot.play().catch(()=>{}); };

      modal.classList.add('open');
    }

    function fermerModalMot() {
      const playerMot = document.getElementById('wbwSingleWordAudio');
      if (playerMot) playerMot.pause();
      const modal = document.getElementById('wbwWordModal');
      if (modal) modal.classList.remove('open');
    }

    let rafKaraoke = 0, elsKaraoke = null, elsSigKaraoke = '', idxKaraoke = -1, vtCle = '', vtCache = null;

    function elementsKaraoke() {
      const sig = dernierVersetCharge + '|' + motsActuelsDuVerset.length;
      if (!elsKaraoke || elsSigKaraoke !== sig || (!elsKaraoke.longueur ? (document.querySelector('.wbw-word-box, .inline-clickable-word') !== null) : !elsKaraoke.longueur.isConnected)) {
        const boites = Array.from(document.querySelectorAll('.wbw-stage-grid .wbw-word-box'));
        const mots = Array.from(document.querySelectorAll('#arabicVerseEl .inline-clickable-word'));
        elsKaraoke = { boites: boites, mots: mots, longueur: boites[0] || mots[0] || null };
        elsSigKaraoke = sig; idxKaraoke = -1;
      }
      return elsKaraoke;
    }

    function mettreAJourSurlignageKaraoke() {
      const mainAudioEl = document.getElementById('ayahAudio');
      if (!mainAudioEl || mainAudioEl.paused || !mainAudioEl.duration || isNaN(mainAudioEl.duration)) return;
      if (!modeSuiviActif || !suiviDisponible()) { eteindreSurlignageKaraoke(); return; }

      const totalMots = motsActuelsDuVerset.length;
      if (totalMots === 0) return;

      let activeIndex = -1;
      let progressionMot = 0;
      const selRec = document.getElementById('reciterSelect');
      const qdcId = (selRec && QDC_RECITER_IDS[selRec.value]) ? QDC_RECITER_IDS[selRec.value] : null;
      const cleVerset = numSourateActuelle + ':' + numVersetActuel;
      const cleVt = qdcId + '|' + cleVerset;
      if (cleVt !== vtCle || (!vtCache && qdcId)) {
        const chapData = qdcId ? cacheSegmentsRecitateur[qdcId + '_chap_' + numSourateActuelle] : null;
        vtCache = (chapData && chapData.verse_timings) ? (chapData.verse_timings.find(v => v.verse_key === cleVerset) || null) : null;
        vtCle = cleVt;
      }
      const vt = vtCache;
      const ratioTemps = Math.min(0.999, Math.max(0, (mainAudioEl.currentTime + 0.03) / mainAudioEl.duration));

      if (vt && vt.segments && vt.segments.length > 0) {
        const audioDurMs = (mainAudioEl.duration && isFinite(mainAudioEl.duration)) ? mainAudioEl.duration * 1000 : 0;
        const elsDom = (typeof elementsKaraoke === 'function') ? elementsKaraoke() : { boites: [], mots: [] };
        const getWordText = (wIdx) => {
          if (wIdx < 0 || wIdx >= totalMots) return '';
          const m = motsActuelsDuVerset[wIdx];
          if (m && (m.arabe || m.ar || m.text || m.word)) return String(m.arabe || m.ar || m.text || m.word);
          if (elsDom.mots && elsDom.mots[wIdx]) return elsDom.mots[wIdx].textContent || '';
          if (elsDom.boites && elsDom.boites[wIdx]) {
            const arNode = elsDom.boites[wIdx].querySelector('.wbw-ar');
            return (arNode ? arNode.textContent : elsDom.boites[wIdx].textContent) || '';
          }
          return '';
        };
        const estWordMs = (txt, isLast) => {
          const clean = String(txt || '').trim();
          const base = clean.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '');
          let ms = Math.max(360, base.length * 140);
          const m1 = clean.match(/\u0653/g);
          if (m1) ms += m1.length * 900;
          if (/[اويى][أإآء]/.test(base)) ms += 800;
          const m2 = clean.match(/\u0651/g);
          if (m2) ms += m2.length * 180;
          if (isLast) ms = Math.round(ms * 1.65);
          return Math.min(3400, ms);
        };

        const normSegs = [];
        for (let i = 0; i < vt.segments.length; i++) {
          const s = vt.segments[i];
          if (s && s.length >= 3 && typeof s[1] === 'number' && typeof s[2] === 'number' && s[2] > s[1]) {
            normSegs.push([s[0], s[1], s[2]]);
          }
        }

        if (normSegs.length > 0) {
          let anchorStart = Infinity, anchorEnd = -Infinity;
          for (let i = 0; i < normSegs.length; i++) {
            if (normSegs[i][1] < anchorStart) anchorStart = normSegs[i][1];
            if (normSegs[i][2] > anchorEnd) anchorEnd = normSegs[i][2];
          }
          const rawQdcDur = anchorEnd - anchorStart;

          // 1) Trim des silences inter-versets inclus par QDC dans le 1er ou dernier segment (ex: 2:10 "في" = 4990ms -> 420ms)
          if (audioDurMs > 500 && rawQdcDur > audioDurMs + 450) {
            let excess = rawQdcDur - audioDurMs;
            const s0 = normSegs[0];
            const exp0 = estWordMs(getWordText(s0[0] - 1), normSegs.length === 1);
            const seg0Dur = s0[2] - s0[1];
            if (seg0Dur > exp0 + 500) {
              const trimLead = Math.min(excess, seg0Dur - exp0);
              anchorStart += trimLead;
              s0[1] += trimLead;
              excess -= trimLead;
            }
            if (excess > 450 && normSegs.length > 1) {
              const sl = normSegs[normSegs.length - 1];
              const expl = estWordMs(getWordText(sl[0] - 1), true);
              const seglDur = sl[2] - sl[1];
              if (seglDur > expl + 600) {
                const trimTail = Math.min(excess, seglDur - expl);
                anchorEnd -= trimTail;
                sl[2] -= trimTail;
              }
            }
          }

          // 2) Garde-fou d'alignement adjacent : corrige un mot Madd Muttasil ecrase (<1050ms) avant un mot court gonfle (>2400ms) (ex: 2:13 السفهاء -> ألا)
          for (let i = 0; i < normSegs.length - 1; i++) {
            const a = normSegs[i], b = normSegs[i + 1];
            if (b[0] === a[0] + 1 && Math.abs(b[1] - a[2]) <= 150) {
              const da = a[2] - a[1], db = b[2] - b[1];
              const wa = getWordText(a[0] - 1), wb = getWordText(b[0] - 1);
              const ba = wa.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '');
              const bb = wb.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '');
              const isAMadd = (wa.indexOf('\u0653') !== -1) || /[اويى][أإآء]/.test(ba);
              if (isAMadd && da < 1050 && bb.length <= 4 && db > 2400 && db > da * 2.5) {
                const shift = Math.min(2100, db - 950);
                if (shift > 200) {
                  a[2] += shift;
                  b[1] += shift;
                }
              }
            }
          }

          const dureeQdcMs = Math.max(300, anchorEnd - anchorStart);
          const msCalibre = ratioTemps * dureeQdcMs;
          let lastStartedIdx = -1;
          let firstValidIdx = -1;
          for (let i = 0; i < normSegs.length; i++) {
            const seg = normSegs[i];
            const wIdx = seg[0] - 1;
            if (firstValidIdx < 0 && wIdx >= 0 && wIdx < totalMots) firstValidIdx = wIdx;
            const startRel = seg[1] - anchorStart;
            const endRel = seg[2] - anchorStart;
            if (msCalibre >= startRel && wIdx >= 0 && wIdx < totalMots) {
              lastStartedIdx = wIdx;
            }
            if (msCalibre >= startRel && msCalibre <= endRel) {
              activeIndex = wIdx;
              progressionMot = Math.min(1, Math.max(0, (msCalibre - startRel) / Math.max(1, endRel - startRel)));
              break;
            }
          }
          if (activeIndex < 0) {
            activeIndex = lastStartedIdx >= 0 ? lastStartedIdx : firstValidIdx;
            progressionMot = 0.5;
          }
        }
      }

      if (activeIndex < 0 || activeIndex >= totalMots) {
        for (let i = 0; i < totalMots; i++) {
          if (ratioTemps >= motsActuelsDuVerset[i].ratioDebut && ratioTemps <= motsActuelsDuVerset[i].ratioFin) {
            activeIndex = i;
            progressionMot = (ratioTemps - motsActuelsDuVerset[i].ratioDebut) / Math.max(0.0001, motsActuelsDuVerset[i].ratioFin - motsActuelsDuVerset[i].ratioDebut);
            break;
          }
        }
      }

      const els = elementsKaraoke();
      if (activeIndex !== idxKaraoke) {
        if (idxKaraoke >= 0) {
          if (els.boites[idxKaraoke]) els.boites[idxKaraoke].classList.remove('playing');
          if (els.mots[idxKaraoke]) els.mots[idxKaraoke].classList.remove('playing');
        }
        if (activeIndex >= 0) {
          if (els.boites[activeIndex]) els.boites[activeIndex].classList.add('playing');
          if (els.mots[activeIndex]) els.mots[activeIndex].classList.add('playing');
        }
        idxKaraoke = activeIndex;
      }
      if (activeIndex >= 0) {
        const v = progressionMot.toFixed(3);
        if (els.boites[activeIndex]) els.boites[activeIndex].style.setProperty('--p', v);
        if (els.mots[activeIndex]) els.mots[activeIndex].style.setProperty('--p', v);
      }
    }

    function boucleKaraoke() {
      rafKaraoke = 0;
      const a = document.getElementById('ayahAudio');
      if (!a || a.paused || a.ended) return;
      mettreAJourSurlignageKaraoke();
      rafKaraoke = requestAnimationFrame(boucleKaraoke);
    }
    function demarrerBoucleKaraoke() {
      if (rafKaraoke) cancelAnimationFrame(rafKaraoke);
      rafKaraoke = requestAnimationFrame(boucleKaraoke);
    }

    function eteindreSurlignageKaraoke() {
      if (rafKaraoke) { cancelAnimationFrame(rafKaraoke); rafKaraoke = 0; }
      document.querySelectorAll('.wbw-word-box.playing, .inline-clickable-word.playing').forEach(el => el.classList.remove('playing'));
      idxKaraoke = -1;
    }

    window.addEventListener('DOMContentLoaded', () => {
      setTimeout(chargerDonneesMotAMotEtTajweed, 60);

      const mainAudioEl = document.getElementById('ayahAudio');
      const selRecitateur = document.getElementById('reciterSelect');
      if (selRecitateur) selRecitateur.addEventListener('change', majBoutonSuivi);
      majBoutonSuivi();
      if (mainAudioEl) {
        mainAudioEl.addEventListener('play', () => {
          if (suiviDisponible() && modeSuiviActif) {
            prechargerSegmentsKaraoke().then(() => { vtCle = ''; demarrerBoucleKaraoke(); });
            demarrerBoucleKaraoke();
          } else {
            eteindreSurlignageKaraoke();
          }
        });
        mainAudioEl.addEventListener('timeupdate', mettreAJourSurlignageKaraoke);
        mainAudioEl.addEventListener('pause', eteindreSurlignageKaraoke);
        mainAudioEl.addEventListener('ended', eteindreSurlignageKaraoke);
      }
      document.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT' || e.target.tagName === 'TEXTAREA') return;
        if (e.code === 'Space') { e.preventDefault(); toggleAudioSync(); }
        else if (e.code === 'ArrowRight') { const n = document.getElementById('nextVerseLink'); if (n) n.click(); }
        else if (e.code === 'ArrowLeft') { const p = document.getElementById('prevVerseLink'); if (p) p.click(); }
      });

      const verifierMajWbw = () => {
        const lg = (typeof window.__getCtTrueLang === 'function') ? window.__getCtTrueLang() : 'fr';
        const signatureActuelle = numSourateActuelle + ':' + numVersetActuel + '_' + lg + '_' + (modeMotAMotActif ? '1' : '0') + '_' + (modeTajweedActif ? '1' : '0');
        const arEl = document.getElementById('arabicVerseEl');
        const besoinMaj = (signatureActuelle !== dernierVersetCharge) || (!modeMotAMotActif && arEl && arEl.children.length === 0 && motsActuelsDuVerset.length > 0);
        if (besoinMaj) chargerDonneesMotAMotEtTajweed();
      };
      /* CT_EXPOSE_WBW_V54 */ window.__ctVerifierMajWbw = verifierMajWbw;
      document.addEventListener('click', () => setTimeout(verifierMajWbw, 25));
      document.addEventListener('change', () => setTimeout(verifierMajWbw, 25));
      window.addEventListener('popstate', () => setTimeout(verifierMajWbw, 25));
      const badgeObsEl = document.getElementById('badgeNumEl');
      if (badgeObsEl && typeof MutationObserver !== 'undefined') {
        new MutationObserver(() => setTimeout(verifierMajWbw, 20)).observe(badgeObsEl, { childList: true, characterData: true, subtree: true });
      }
    });

;
(function codeClientV77() {
  var LANGUES_EXT_SUPPORTEES = { de: 27, it: 153, id: 33, ru: 45 };
  var QURANENC_EXT_KEYS = { it: "italian_mokhtasar", id: "indonesian_mokhtasar", ru: "russian_mokhtasar" };
  var cacheTafsirQenc = {};
  var reqTafsirQenc = {};
  try {
    var sauvQenc = localStorage.getItem("cache_tafsir_qenc_v113");
    if (sauvQenc) cacheTafsirQenc = JSON.parse(sauvQenc);
  } catch (e) {}

  function nettoyerTafsirQencClient(raw) {
    if (!raw) return "";
    return String(raw)
      .replace(/^\s*\d+\s*[\)\.\-]\s*/, "")
      .replace(/\[\d+\]/g, "")
      .replace(/\x60/g, "’")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function chargerTafsirOfficielExt(codeLang, chap) {
    var qKey = QURANENC_EXT_KEYS[codeLang];
    if (!qKey || !chap) return;
    var cle = codeLang + "_" + chap;
    if (cacheTafsirQenc[cle] || reqTafsirQenc[cle]) return;
    reqTafsirQenc[cle] = true;

    var estHttp = (window.location.protocol === "http:" || window.location.protocol === "https:");
    var url = estHttp
      ? ("/api/tafsir?lang=" + encodeURIComponent(codeLang) + "&s=" + encodeURIComponent(chap) + "&v=2")
      : ("https://quranenc.com/api/v1/translation/sura/" + qKey + "/" + chap);

    fetch(url)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d) return;
        var map = {};
        if (Array.isArray(d.result)) {
          for (var i = 0; i < d.result.length; i++) {
            var it = d.result[i];
            if (it && it.aya && it.translation) map[String(it.aya)] = nettoyerTafsirQencClient(it.translation);
          }
        } else if (typeof d === "object" && !d.error) {
          map = d;
        }
        if (Object.keys(map).length > 0) {
          cacheTafsirQenc[cle] = map;
          try { localStorage.setItem("cache_tafsir_qenc_v113", JSON.stringify(cacheTafsirQenc)); } catch (e) {}
          if (langExtActive === codeLang) appliquerInterfaceEtContenuExt();
        }
      })
      .catch(function () {})
      .finally(function () { reqTafsirQenc[cle] = false; });
  }
  var TOUTES_LANGUES_8 = { fr: true, en: true, es: true, ar: true, de: true, it: true, id: true, ru: true };
  var langExtActive = "";
  var langueNativeCible = "";
  var IgnoreClicInterneFr = false;

  try {
    var oldIds = ["khatmPlannerWidgetV66", "khatmPlannerWidgetV67", "khatmPlannerWidgetV68", "khatmPlannerWidgetV69", "khatmPlannerWidgetV70", "khatmPlannerWidgetV73", "khatmPlannerWidgetV75", "khatmPlannerWidgetV76"];
    for (var w = 0; w < oldIds.length; w++) {
      var elOld = document.getElementById(oldIds[w]);
      if (elOld && elOld.parentNode) elOld.parentNode.removeChild(elOld);
    }

    var urlParams = new URLSearchParams(window.location.search);
    var pLang = (urlParams.get("lang") || "").split("-")[0].toLowerCase();

    if (pLang && TOUTES_LANGUES_8[pLang]) {
      localStorage.setItem("corantafsir_user_lang_v77", pLang);
      if (LANGUES_EXT_SUPPORTEES[pLang]) {
        langExtActive = pLang;
        localStorage.setItem("corantafsir_lang_ext_v77", pLang);
      } else {
        langExtActive = "";
        langueNativeCible = pLang;
        localStorage.setItem("corantafsir_lang_ext_v77", "native");
      }
    } else {
      var estRobotSeo = /bot|googlebot|crawler|spider|yandex|bingbot|slurp|duckduckbot|baiduspider|lighthouse/i.test(navigator.userAgent || "");
      if (!estRobotSeo && localStorage.getItem("corantafsir_manual_click_v77") === "1") {
        var savedManual = localStorage.getItem("corantafsir_user_lang_v77") || "fr";
        if (LANGUES_EXT_SUPPORTEES[savedManual]) {
          langExtActive = savedManual;
        } else if (TOUTES_LANGUES_8[savedManual] && savedManual !== "fr") {
          langExtActive = "";
          langueNativeCible = savedManual;
        }
      }
    }
  } catch (e) {}

  function synchroniserUrlEtSeoAvecLangueEtVerset() {
    try {
      var lang = obtenirLangueActive();
      var vk = obtenirCleVerset();
      var parts = vk ? vk.split(":") : [];
      var numS = parts.length === 2 ? Number(parts[0]) : 0;
      var numV = parts.length === 2 ? Number(parts[1]) : 0;

      if (document.documentElement) {
        if (document.documentElement.getAttribute("lang") !== lang) {
          document.documentElement.setAttribute("lang", lang);
        }
        var dirAttendu = lang === "ar" ? "rtl" : "ltr";
        if (document.documentElement.getAttribute("dir") !== dirAttendu) {
          document.documentElement.setAttribute("dir", dirAttendu);
        }
      }

      var pathBase = (numS && numV) ? ("/sourate-" + numS + "-verset-" + numV) : "/";
      var urlBaseFr = "https://corantafsir.com" + pathBase;
      var urlCanoniqueLang = lang === "fr" ? urlBaseFr : (urlBaseFr + "?lang=" + lang);

      var linkCanon = document.querySelector("link[rel='canonical']");
      if (!linkCanon) {
        linkCanon = document.createElement("link");
        linkCanon.setAttribute("rel", "canonical");
        document.head.appendChild(linkCanon);
      }
      if (linkCanon.getAttribute("href") !== urlCanoniqueLang) {
        linkCanon.setAttribute("href", urlCanoniqueLang);
      }

      var languesSeo = ["fr", "en", "es", "ar", "de", "it", "id", "ru"];
      for (var l = 0; l < languesSeo.length; l++) {
        var codeL = languesSeo[l];
        var linkAlt = document.querySelector("link[rel='alternate'][hreflang='" + codeL + "']");
        if (!linkAlt) {
          linkAlt = document.createElement("link");
          linkAlt.setAttribute("rel", "alternate");
          linkAlt.setAttribute("hreflang", codeL);
          document.head.appendChild(linkAlt);
        }
        var hrefAlt = codeL === "fr" ? urlBaseFr : (urlBaseFr + "?lang=" + codeL);
        if (linkAlt.getAttribute("href") !== hrefAlt) {
          linkAlt.setAttribute("href", hrefAlt);
        }
      }
      var linkXDef = document.querySelector("link[rel='alternate'][hreflang='x-default']");
      if (!linkXDef) {
        linkXDef = document.createElement("link");
        linkXDef.setAttribute("rel", "alternate");
        linkXDef.setAttribute("hreflang", "x-default");
        document.head.appendChild(linkXDef);
      }
      if (linkXDef.getAttribute("href") !== urlBaseFr) {
        linkXDef.setAttribute("href", urlBaseFr);
      }

      // Mettre à jour les liens internes vers les sourates pour conserver ?lang=xx
      var liensInternes = document.querySelectorAll("a[href*='sourate-'], a[href*='/']");
      for (var aIdx = 0; aIdx < liensInternes.length; aIdx++) {
        var aEl = liensInternes[aIdx];
        if (aEl.closest("#khatmPlannerWidgetV77")) continue;
        var rawHref = aEl.getAttribute("href") || "";
        var baseHref = rawHref.split("?")[0];
        var nvHref = lang === "fr" ? baseHref : (baseHref + "?lang=" + lang);
        if (rawHref !== nvHref) aEl.setAttribute("href", nvHref);
      }

      if (window.location.protocol === "http:" || window.location.protocol === "https:") {
        var sp = new URLSearchParams(window.location.search);
        if (lang === "fr") {
          sp.delete("lang");
        } else {
          sp.set("lang", lang);
        }
        sp.delete("khatm_verse");
        var qs = sp.toString();
        var nouvelleUrlRelative = pathBase + (qs ? "?" + qs : "");
        if (window.location.pathname + window.location.search !== nouvelleUrlRelative) {
          window.history.replaceState(null, "", nouvelleUrlRelative);
        }
      }

      var nomS = (numS && NOMS_SOURATES_COURT[numS]) ? NOMS_SOURATES_COURT[numS] : "";
      var TITRES_META_I18N = {
        fr: numS ? ("Sourate " + nomS + " (" + numS + ":" + numV + ") — Coran, Audio, Mot à Mot & Tafsir") : "Le Noble Coran & Tafsir Al-Mukhtasar — Audio, Tajwid & Mot à Mot (8 Langues)",
        en: numS ? ("Surah " + nomS + " (" + numS + ":" + numV + ") — Noble Quran, Audio, Word by Word & Tafsir") : "The Noble Quran & Tafsir Al-Mukhtasar — Audio, Tajwid & Word by Word (8 Languages)",
        es: numS ? ("Sura " + nomS + " (" + numS + ":" + numV + ") — El Noble Corán, Audio, Palabra por Palabra y Tafsir") : "El Noble Corán y Tafsir Al-Mukhtasar — Audio, Tajwid y Palabra por Palabra (8 Idiomas)",
        ar: numS ? ("سورة " + nomS + " (" + numS + ":" + numV + ") — القرآن الكريم والتفسير المختصر") : "القرآن الكريم والتفسير المختصر — تلاوة، تجويد وترجمة كلمة بكلمة (8 لغات)",
        de: numS ? ("Sure " + nomS + " (" + numS + ":" + numV + ") — Der Edle Koran, Audio, Wort für Wort & Tafsir") : "Der Edle Koran & Tafsir Al-Mukhtasar — Audio, Tajwid & Wort für Wort (Bubenheim & Elyas)",
        it: numS ? ("Sura " + nomS + " (" + numS + ":" + numV + ") — Il Nobile Corano, Audio, Parola per Parola e Tafsir") : "Il Nobile Corano e Tafsir Al-Mukhtasar — Audio, Tajwid e Parola per Parola (Piccardo)",
        id: numS ? ("Surah " + nomS + " (" + numS + ":" + numV + ") — Al-Qur'an Mulia, Audio, Kata demi Kata & Tafsir") : "Al-Qur'an Mulia & Tafsir Al-Mukhtasar — Audio, Tajwid & Kata demi Kata (Kemenag RI)",
        ru: numS ? ("Сура " + nomS + " (" + numS + ":" + numV + ") — Священный Коран, Аудио, Пословный перевод и Тафсир") : "Священный Коран и Тафсир аль-Мухтасар — Аудио, Таджвид и Пословный перевод (Э. Кулиев)"
      };
      var DESC_META_I18N = {
        fr: "Lisez et écoutez le Noble Coran (6 236 versets) avec suivi audio mot à mot, Tajwid coloré, planificateur Khatm et exégèse (Tafsir Al-Mukhtasar & Ibn Kathir) en 8 langues : Français, Anglais, Espagnol, Arabe, Allemand, Italien, Indonésien et Russe.",
        en: "Read and listen to the Noble Quran (6,236 verses) with word-by-word audio tracking, color Tajwid, Khatm planner and Tafsir Al-Mukhtasar & Ibn Kathir in 8 languages: French, English, Spanish, Arabic, German, Italian, Indonesian and Russian.",
        es: "Lea y escuche el Noble Corán (6.236 aleyas) con seguimiento de audio palabra por palabra, Tajwid, planificador Khatm y Tafsir Al-Mukhtasar en 8 idiomas: Francés, Inglés, Español, Árabe, Alemán, Italiano, Indonesio y Ruso.",
        ar: "اقرأ واستمع إلى القرآن الكريم (6236 آية) مع التتبع الصوتي كلمة بكلمة، التجويد المصور، برنامج ختم القرآن والتفسير المختصر وابن كثير بـ 8 لغات.",
        de: "Lesen und hören Sie den Edlen Koran (6.236 Verse, Übersetzung Bubenheim & Elyas) mit Wort-für-Wort-Audioverfolgung, Tajwid, Leseplaner (Khatm) und Tafsir Al-Mukhtasar & Ibn Kathir in 8 Sprachen.",
        it: "Leggi e ascolta il Nobile Corano (6.236 versetti, traduzione Hamza Roberto Piccardo) con seguito audio parola per parola, Tajwid, pianificatore Khatm e Tafsir Al-Mukhtasar in 8 lingue.",
        id: "Baca dan dengarkan Al-Qur'an Mulia (6.236 ayat, Terjemahan Kemenag RI) dengan pelacakan audio kata demi kata, Tajwid, perencana Khatam, dan Tafsir Al-Mukhtasar & Ibnu Katsir dalam 8 bahasa.",
        ru: "Читайте и слушайте Священный Коран (6 236 аятов, перевод Эльмира Кулиева) с пословным аудио-слежением, Таджвидом, планом чтения (Хатм) и Тафсиром аль-Мухтасар и Ибн Касира на 8 языках."
      };

      if (TITRES_META_I18N[lang] && document.title !== TITRES_META_I18N[lang]) {
        document.title = TITRES_META_I18N[lang];
      }
      var metaDesc = document.querySelector("meta[name='description']");
      if (!metaDesc) {
        metaDesc = document.createElement("meta");
        metaDesc.setAttribute("name", "description");
        document.head.appendChild(metaDesc);
      }
      if (DESC_META_I18N[lang] && metaDesc.getAttribute("content") !== DESC_META_I18N[lang]) {
        metaDesc.setAttribute("content", DESC_META_I18N[lang]);
      }
    } catch (e) {}
  }

  function cliquerBoutonNatifSiNecessaire(codeNat) {
    if (!codeNat || langExtActive) return;
    var btnDeRef = document.getElementById("btnLangDeV77");
    if (!btnDeRef || !btnDeRef.parentElement) return;
    var parentBar = btnDeRef.parentElement;
    var codeUpper = codeNat.toUpperCase();
    for (var i = 0; i < parentBar.children.length; i++) {
      var btn = parentBar.children[i];
      if (btn.id && btn.id.indexOf("V77") !== -1) continue;
      var txt = (btn.textContent || "").toUpperCase();
      if (txt.indexOf(codeUpper) !== -1) {
        if (!btn.classList.contains("active")) {
          IgnoreClicInterneFr = true;
          btn.click();
          IgnoreClicInterneFr = false;
        }
        langueNativeCible = "";
        break;
      }
    }
  }

  // ==========================================================================
  // 0. MOTEUR DU PLANIFICATEUR KHATM (VALIDATION EXPLICITE REQUISE POUR 6236/6236)
  // ==========================================================================
  var NB_VERSETS_PAR_SOURATE = [
    0,
    7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,
    112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,
    54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,
    14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,
    29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,
    11,8,3,9,5,4,7,3,6,3,5,4,5,6
  ];

  var ORDRE_REVELATION_114 = [
    96,68,73,74,1,111,81,87,92,89,93,94,103,100,108,102,107,109,105,113,
    114,112,53,80,97,91,85,95,106,101,75,104,77,50,90,86,54,38,7,72,
    36,25,35,19,20,56,26,27,28,17,10,11,12,15,6,37,31,34,39,40,
    41,42,43,44,45,46,51,88,18,16,71,14,21,23,32,52,67,69,70,78,
    79,82,84,30,29,83,2,8,3,33,60,4,99,57,47,13,55,76,65,98,
    59,24,22,63,58,49,66,64,61,62,48,5,9,110
  ];

  var NOMS_SOURATES_COURT = [
    "",
    "Al-Fatihah","Al-Baqarah","Al 'Imran","An-Nisa'","Al-Ma'idah","Al-An'am","Al-A'raf","Al-Anfal","At-Tawbah","Yunus",
    "Hud","Yusuf","Ar-Ra'd","Ibrahim","Al-Hijr","An-Nahl","Al-Isra'","Al-Kahf","Maryam","Ta-Ha",
    "Al-Anbiya'","Al-Hajj","Al-Mu'minun","An-Nur","Al-Furqan","Ash-Shu'ara'","An-Naml","Al-Qasas","Al-'Ankabut","Ar-Rum",
    "Luqman","As-Sajdah","Al-Ahzab","Saba'","Fatir","Ya-Sin","As-Saffat","Sad","Az-Zumar","Ghafir",
    "Fussilat","Ash-Shura","Az-Zukhruf","Ad-Dukhan","Al-Jathiyah","Al-Ahqaf","Muhammad","Al-Fath","Al-Hujurat","Qaf",
    "Adh-Dhariyat","At-Tur","An-Najm","Al-Qamar","Ar-Rahman","Al-Waqi'ah","Al-Hadid","Al-Mujadilah","Al-Hashr","Al-Mumtahanah",
    "As-Saff","Al-Jumu'ah","Al-Munafiqun","At-Taghabun","At-Talaq","At-Tahrim","Al-Mulk","Al-Qalam","Al-Haqqah","Al-Ma'arij",
    "Nuh","Al-Jinn","Al-Muzzammil","Al-Muddaththir","Al-Qiyamah","Al-Insan","Al-Mursalat","An-Naba'","An-Nazi'at","'Abasa",
    "At-Takwir","Al-Infitar","Al-Mutaffifin","Al-Inshiqaq","Al-Buruj","At-Tariq","Al-A'la","Al-Ghashiyah","Al-Fajr","Al-Balad",
    "Ash-Shams","Al-Layl","Ad-Duha","Ash-Sharh","At-Tin","Al-'Alaq","Al-Qadr","Al-Bayyinah","Az-Zalzalah","Al-'Adiyat",
    "Al-Qari'ah","At-Takathur","Al-'Asr","Al-Humazah","Al-Fil","Quraysh","Al-Ma'un","Al-Kawthar","Al-Kafirun","An-Nasr",
    "Al-Masad","Al-Ikhlas","Al-Falaq","An-Nas"
  ];

  var TOTAL_VERSETS_CORAN = 6236;
  window.__CORAN_META_114 = { nbVersets: NB_VERSETS_PAR_SOURATE, ordreRev: ORDRE_REVELATION_114, noms: NOMS_SOURATES_COURT };
  var etatKhatm = {
    months: 1,
    order: "revelation",
    idxByOrder: {
      revelation: 0,
      croissant: 0,
      decroissant: 0
    }
  };

  try {
    var sauvKhatm = localStorage.getItem("corantafsir_khatm_v77") || localStorage.getItem("corantafsir_khatm_v76") || localStorage.getItem("corantafsir_khatm_v75");
    if (sauvKhatm) {
      var parsedK = JSON.parse(sauvKhatm);
      if (parsedK && parsedK.idxByOrder) {
        etatKhatm.months = Number(parsedK.months) || 1;
        etatKhatm.order = parsedK.order || "revelation";
        etatKhatm.idxByOrder = parsedK.idxByOrder;
      }
    }
  } catch (e) {}

  function sauvegarderEtatKhatm() {
    try {
      localStorage.setItem("corantafsir_khatm_v77", JSON.stringify(etatKhatm));
    } catch (e) {}
  }

  function obtenirListeSouratesSelonOrdre(ord) {
    if (ord === "revelation") return ORDRE_REVELATION_114;
    var arr = [];
    if (ord === "decroissant") {
      for (var d = 114; d >= 1; d--) arr.push(d);
    } else {
      for (var c = 1; c <= 114; c++) arr.push(c);
    }
    return arr;
  }

  function obtenirSourateSuivanteSelonOrdre(ord, numSActuel) {
    var liste = obtenirListeSouratesSelonOrdre(ord);
    var idx = liste.indexOf(Number(numSActuel));
    if (idx !== -1 && idx + 1 < liste.length) {
      return liste[idx + 1];
    }
    return null;
  }

  function convertirIndexGlobalVersSourateVerset(ord, globalIdx) {
    var idx = Math.max(0, Math.min(TOTAL_VERSETS_CORAN - 1, Math.floor(globalIdx || 0)));
    var listeS = obtenirListeSouratesSelonOrdre(ord);
    var reste = idx;
    for (var i = 0; i < listeS.length; i++) {
      var numS = listeS[i];
      var nbV = NB_VERSETS_PAR_SOURATE[numS];
      if (reste < nbV) {
        return { s: numS, v: reste + 1, rangSourate: i + 1 };
      }
      reste -= nbV;
    }
    var dernS = listeS[listeS.length - 1];
    return { s: dernS, v: NB_VERSETS_PAR_SOURATE[dernS], rangSourate: 114 };
  }

  function convertirSourateVersetVersIndexGlobal(ord, numS, numV) {
    var listeS = obtenirListeSouratesSelonOrdre(ord);
    var cumul = 0;
    for (var i = 0; i < listeS.length; i++) {
      var s = listeS[i];
      if (s === Number(numS)) {
        var vClamp = Math.max(1, Math.min(NB_VERSETS_PAR_SOURATE[s] || 1, Number(numV) || 1));
        return cumul + (vClamp - 1);
      }
      cumul += NB_VERSETS_PAR_SOURATE[s];
    }
    return 0;
  }

  function obtenirVersetsParJour(m) {
    var mm = Math.max(1, Math.min(12, Number(m) || 1));
    return Math.ceil(TOTAL_VERSETS_CORAN / (mm * 30));
  }

  function obtenirCleVerset() {
    var urlFull = window.location.pathname.match(/sourate-(\d+)-verset-(\d+)/i);
    var aVersetArabe = Boolean(document.querySelector("#arabicVerse, .arabic-glow-verse"));
    if (!urlFull && !aVersetArabe) {
      return "";
    }
    var numS = urlFull ? urlFull[1] : "";
    var selects = document.querySelectorAll("select");
    for (var i = 0; i < selects.length; i++) {
      var s = selects[i];
      if (s.classList.contains("khatm-reciter-select")) continue;
      if (s.options && s.selectedIndex >= 0) {
        var optTxt = s.options[s.selectedIndex].textContent || "";
        var vm = optTxt.match(/(?:Verset|Verse|Aleya|Vers|Versetto|Ayat|Аят|آية)\s*(\d+)/i);
        if (vm && numS) return numS + ":" + vm[1];
      }
    }
    var badges = document.querySelectorAll("span, div");
    for (var b = 0; b < badges.length; b++) {
      var el = badges[b];
      if (el.children.length > 0 || el.closest("#khatmPlannerWidgetV77")) continue;
      var txt = (el.textContent || "").trim();
      var bm = txt.match(/^(\d{1,3})\s*:\s*(\d{1,3})$/);
      if (bm) return bm[1] + ":" + bm[2];
    }
    if (urlFull) return urlFull[1] + ":" + urlFull[2];
    return "";
  }

  function allerAuVersetSurMemePage(numV) {
    var selects = document.querySelectorAll("select");
    for (var i = 0; i < selects.length; i++) {
      var sel = selects[i];
      if (sel.classList.contains("khatm-reciter-select")) continue;
      if (sel.options && sel.options.length >= numV) {
        var opt0 = (sel.options[0].textContent || "").toLowerCase();
        if (opt0.indexOf("vers") !== -1 || opt0.indexOf("aleya") !== -1 || opt0.indexOf("ayat") !== -1 || opt0.indexOf("аят") !== -1 || opt0.indexOf("آية") !== -1 || /\d+\s*\/\s*\d+/.test(opt0)) {
          if (sel.selectedIndex !== numV - 1) {
            sel.selectedIndex = numV - 1;
            sel.dispatchEvent(new Event("change", { bubbles: true }));
          }
          return true;
        }
      }
    }
    return false;
  }

  var tentativesKhatmVerse = 0;
  function verifierSautDirectVersetKhatm() {
    if (tentativesKhatmVerse > 8) return;
    try {
      var up = new URLSearchParams(window.location.search);
      var kv = Number(up.get("khatm_verse"));
      if (kv && kv >= 1 && obtenirCleVerset()) {
        tentativesKhatmVerse++;
        allerAuVersetSurMemePage(kv);
      }
    } catch (e) {}
  }

  var dernierVersetAutoSyncKhatm = "";
  function synchroniserPositionKhatmAutomatique() {
    var vk = obtenirCleVerset();
    if (!vk || vk === dernierVersetAutoSyncKhatm) return;
    dernierVersetAutoSyncKhatm = vk;
    var p = vk.split(":");
    var sAct = Number(p[0]);
    var vAct = Number(p[1]);
    if (!sAct || !vAct) return;

    var ord = etatKhatm.order;
    var idxActuel = etatKhatm.idxByOrder[ord] || 0;
    if (idxActuel >= TOTAL_VERSETS_CORAN) return;
    var idxPage = convertirSourateVersetVersIndexGlobal(ord, sAct, vAct);
    if (idxPage > idxActuel && idxPage - idxActuel <= 220) {
      etatKhatm.idxByOrder[ord] = Math.min(TOTAL_VERSETS_CORAN - 1, idxPage);
      sauvegarderEtatKhatm();
    }
  }

  var TEXTES_KHATM_I18N = {
    fr: {
      m1: "🗓️ 1 Mois (208 v./j)", m4: "🗓️ 4 Mois (52 v./j)", m6: "🗓️ 6 Mois (35 v./j)", m12: "🗓️ 12 Mois (18 v./j)",
      ordRev: "📜 Ordre : Révélation",
      ordAsc: "⬆️ Ordre : Croissant (1➔114)",
      ordDesc: "⬇️ Ordre : Décroissant (114➔1)",
      jours: "j. restants",
      termine: "🎉 Khatm terminé !",
      posActuelle: "Position :",
      objJour: "Objectif du jour :",
      reprendre: "📖 Reprendre :",
      validerEtape: "✅ Valider étape",
      memoriserIci: "📍 Mémoriser",
      sourateSuiv: "⏭️ Suiv. :",
      reset: "↺"
    },
    en: {
      m1: "🗓️ 1 Month (208 v./d)", m4: "🗓️ 4 Months (52 v./d)", m6: "🗓️ 6 Months (35 v./d)", m12: "🗓️ 12 Months (18 v./d)",
      ordRev: "📜 Order: Revelation",
      ordAsc: "⬆️ Order: Ascending (1➔114)",
      ordDesc: "⬇️ Order: Descending (114➔1)",
      jours: "d. left",
      termine: "🎉 Khatm Completed!",
      posActuelle: "Position:",
      objJour: "Today's goal:",
      reprendre: "📖 Resume:",
      validerEtape: "✅ Complete step",
      memoriserIci: "📍 Save here",
      sourateSuiv: "⏭️ Next:",
      reset: "↺"
    },
    es: {
      m1: "🗓️ 1 Mes (208 a./d)", m4: "🗓️ 4 Meses (52 a./d)", m6: "🗓️ 6 Meses (35 a./d)", m12: "🗓️ 12 Meses (18 a./d)",
      ordRev: "📜 Orden: Revelación",
      ordAsc: "⬆️ Orden: Creciente (1➔114)",
      ordDesc: "⬇️ Orden: Decreciente (114➔1)",
      jours: "d. restantes",
      termine: "🎉 ¡Khatm completado!",
      posActuelle: "Posición:",
      objJour: "Meta de hoy:",
      reprendre: "📖 Continuar:",
      validerEtape: "✅ Validar meta",
      memoriserIci: "📍 Guardar",
      sourateSuiv: "⏭️ Sig.:",
      reset: "↺"
    },
    ar: {
      m1: "🗓️ شهر واحد (208 آية/ي)", m4: "🗓️ 4 أشهر (52 آية/ي)", m6: "🗓️ 6 أشهر (35 آية/ي)", m12: "🗓️ 12 شهراً (18 آية/ي)",
      ordRev: "📜 الترتيب: النزول",
      ordAsc: "⬆️ الترتيب: تصاعدي (1⬅114)",
      ordDesc: "⬇️ الترتيب: تنازلي (114⬅1)",
      jours: "يوم متبقي",
      termine: "🎉 تم ختم القرآن الكريم!",
      posActuelle: "الموضع:",
      objJour: "ورد اليوم:",
      reprendre: "📖 متابعة:",
      validerEtape: "✅ إتمام الورد",
      memoriserIci: "📍 حفظ هنا",
      sourateSuiv: "⏭️ التالية:",
      reset: "↺"
    },
    de: {
      m1: "🗓️ 1 Monat (208 V./T)", m4: "🗓️ 4 Monate (52 V./T)", m6: "🗓️ 6 Monate (35 V./T)", m12: "🗓️ 12 Monate (18 V./T)",
      ordRev: "📜 Reihenfolge: Offenbarung",
      ordAsc: "⬆️ Reihenfolge: Aufsteigend (1➔114)",
      ordDesc: "⬇️ Reihenfolge: Absteigend (114➔1)",
      jours: "T. übrig",
      termine: "🎉 Khatm abgeschlossen!",
      posActuelle: "Position:",
      objJour: "Tagesziel:",
      reprendre: "📖 Weiterlesen:",
      validerEtape: "✅ Tagesziel",
      memoriserIci: "📍 Speichern",
      sourateSuiv: "⏭️ Nächste:",
      reset: "↺"
    },
    it: {
      m1: "🗓️ 1 Mese (208 v./g)", m4: "🗓️ 4 Mesi (52 v./g)", m6: "🗓️ 6 Mesi (35 v./g)", m12: "🗓️ 12 Mesi (18 v./g)",
      ordRev: "📜 Ordine: Rivelazione",
      ordAsc: "⬆️ Ordine: Crescente (1➔114)",
      ordDesc: "⬇️ Ordine: Decrescente (114➔1)",
      jours: "g. rimasti",
      termine: "🎉 Khatm completato!",
      posActuelle: "Posizione:",
      objJour: "Obiettivo:",
      reprendre: "📖 Riprendi:",
      validerEtape: "✅ Convalida",
      memoriserIci: "📍 Salva qui",
      sourateSuiv: "⏭️ Succ.:",
      reset: "↺"
    },
    id: {
      m1: "🗓️ 1 Bulan (208 a./h)", m4: "🗓️ 4 Bulan (52 a./h)", m6: "🗓️ 6 Bulan (35 a./h)", m12: "🗓️ 12 Bulan (18 a./h)",
      ordRev: "📜 Urutan: Wahyu",
      ordAsc: "⬆️ Urutan: Menaik (1➔114)",
      ordDesc: "⬇️ Urutan: Menurun (114➔1)",
      jours: "h. tersisa",
      termine: "🎉 Khatam Selesai!",
      posActuelle: "Posisi:",
      objJour: "Target hari ini:",
      reprendre: "📖 Lanjutkan:",
      validerEtape: "✅ Selesai",
      memoriserIci: "📍 Simpan",
      sourateSuiv: "⏭️ Berikut:",
      reset: "↺"
    },
    ru: {
      m1: "🗓️ 1 мес. (208 а./д)", m4: "🗓️ 4 мес. (52 а./д)", m6: "🗓️ 6 мес. (35 а./д)", m12: "🗓️ 12 мес. (18 а./д)",
      ordRev: "📜 Порядок: Ниспослание",
      ordAsc: "⬆️ Порядок: Возрастание (1➔114)",
      ordDesc: "⬇️ Порядок: Убывание (114➔1)",
      jours: "дн. ост.",
      termine: "🎉 Хатм завершён!",
      posActuelle: "Позиция:",
      objJour: "Цель дня:",
      reprendre: "📖 Продолжить:",
      validerEtape: "✅ Завершить",
      memoriserIci: "📍 Сохранить",
      sourateSuiv: "⏭️ След.:",
      reset: "↺"
    }
  };

  function trouverBoiteHeroPourInsertionInterne() {
    var h1 = document.querySelector("h1, h2");
    if (h1) {
      var curr = h1.parentElement;
      while (curr && curr !== document.body) {
        var st = window.getComputedStyle(curr);
        var r = curr.getBoundingClientRect();
        if (st.borderRadius && parseFloat(st.borderRadius) >= 12 && r.width >= 500) {
          curr.classList.add("panneau-opaque-v77");
          return curr;
        }
        curr = curr.parentElement;
      }
      if (h1.parentElement) return h1.parentElement;
    }
    return null;
  }

  
  function construireOptionsMoisKhatmV2(lang, mActuel) {
    var html = '';
    var mSel = Math.max(1, Math.min(12, Number(mActuel) || 1));
    for (var mm = 1; mm <= 12; mm++) {
      var vpj = Math.ceil(6236 / (mm * 30));
      var lbl = '';
      if (lang === 'en') lbl = mm + (mm === 1 ? ' Month' : ' Months') + ' (' + vpj + ' v./d)';
      else if (lang === 'es') lbl = mm + (mm === 1 ? ' Mes' : ' Meses') + ' (' + vpj + ' a./d)';
      else if (lang === 'ar') {
        var mAr = mm === 1 ? 'شهر واحد' : (mm === 2 ? 'شهران' : (mm <= 10 ? (mm + ' أشهر') : (mm + ' شهراً')));
        lbl = mAr + ' (' + vpj + ' آية/ي)';
      }
      else if (lang === 'de') lbl = mm + (mm === 1 ? ' Monat' : ' Monate') + ' (' + vpj + ' V./T)';
      else if (lang === 'it') lbl = mm + (mm === 1 ? ' Mese' : ' Mesi') + ' (' + vpj + ' v./g)';
      else if (lang === 'id') lbl = mm + ' Bulan (' + vpj + ' a./h)';
      else if (lang === 'ru') lbl = mm + ' мес. (' + vpj + ' а./д)';
      else lbl = mm + ' Mois (' + vpj + ' v./j)';
      html += '<option value="' + mm + '"' + (mSel === mm ? ' selected="selected"' : '') + '>🗓️ ' + lbl + '</option>';
    }
    return html;
  }

  function afficherOuMettreAJourPlanificateurKhatm() {
    if (!document.body) return;
    var lang = obtenirLangueActive();
    var t = TEXTES_KHATM_I18N[lang] || TEXTES_KHATM_I18N.fr;
    var vkPage = obtenirCleVerset();
    var estSurPageVerset = Boolean(vkPage);

    var boiteHero = trouverBoiteHeroPourInsertionInterne();
    if (!boiteHero) return;

    var liensInternes = boiteHero.querySelectorAll("a, button");
    for (var l = 0; l < liensInternes.length; l++) {
      var elL = liensInternes[l];
      if (elL.closest("#khatmPlannerWidgetV77")) continue;
      var txtL = (elL.textContent || "").trim();
      if (
        txtL.indexOf("Reprendre :") !== -1 ||
        txtL.indexOf("Resume:") !== -1 ||
        txtL.indexOf("Continuar:") !== -1 ||
        txtL.indexOf("Weiterlesen:") !== -1 ||
        txtL.indexOf("Riprendi") !== -1 ||
        txtL.indexOf("Lanjutkan") !== -1 ||
        txtL.indexOf("Продолжить") !== -1 ||
        txtL.indexOf("متابعة") !== -1
      ) {
        elL.classList.add("khatm-doublon-reprendre-masque");
      }
    }

    var widget = document.getElementById("khatmPlannerWidgetV77");
    if (!widget) {
      widget = document.createElement("div");
      widget.id = "khatmPlannerWidgetV77";
      widget.setAttribute("translate", "no");
      widget.className = "notranslate";
      boiteHero.appendChild(widget);
    } else if (widget.parentElement !== boiteHero) {
      boiteHero.appendChild(widget);
    }

    var ord = etatKhatm.order;
    var m = etatKhatm.months;
    var versetsValides = Math.max(0, Math.min(TOTAL_VERSETS_CORAN, etatKhatm.idxByOrder[ord] || 0));
    var estTermine = versetsValides >= TOTAL_VERSETS_CORAN;
    var idxLectureCourant = Math.min(TOTAL_VERSETS_CORAN - 1, versetsValides);
    var vParJour = obtenirVersetsParJour(m);
    var idxCibleJour = Math.min(TOTAL_VERSETS_CORAN - 1, idxLectureCourant + vParJour - 1);

    var posInfo = convertirIndexGlobalVersSourateVerset(ord, idxLectureCourant);
    var cibleInfo = convertirIndexGlobalVersSourateVerset(ord, idxCibleJour);
    var pct = estTermine ? "100.0" : ((versetsValides / TOTAL_VERSETS_CORAN) * 100).toFixed(1);
    var joursRestants = estTermine ? 0 : Math.max(0, Math.ceil((TOTAL_VERSETS_CORAN - versetsValides) / vParJour));

    var nomSourateAct = NOMS_SOURATES_COURT[posInfo.s] || ("Sourate " + posInfo.s);
    var nomSourateCible = NOMS_SOURATES_COURT[cibleInfo.s] || ("Sourate " + cibleInfo.s);
    var suffixeLangUrl = lang !== "fr" ? ("&lang=" + lang) : "";
    var urlReprise = "/sourate-" + posInfo.s + "-verset-" + posInfo.v + "?khatm_verse=" + posInfo.v + suffixeLangUrl;

    var cleSignatureRendu = [lang, m, ord, versetsValides, vkPage].join("|");
    if (widget.getAttribute("data-render-sig") === cleSignatureRendu) return;
    widget.setAttribute("data-render-sig", cleSignatureRendu);
    widget.style.direction = lang === "ar" ? "rtl" : "ltr";

    var controlePositionHtml = "";
    if (estSurPageVerset) {
      var partsVk = vkPage.split(":");
      var sPage = Number(partsVk[0]);
      var sSuiv = obtenirSourateSuivanteSelonOrdre(ord, sPage);
      var btnSuivHtml = "";
      if (sSuiv) {
        var urlSuiv = "/sourate-" + sSuiv + "-verset-1?khatm_verse=1" + suffixeLangUrl;
        btnSuivHtml = '<a href="' + urlSuiv + '" class="khatm-btn-cyan-compact">' + t.sourateSuiv + ' ' + NOMS_SOURATES_COURT[sSuiv] + ' (' + sSuiv + ':1)</a>';
      }
      controlePositionHtml =
        '<button type="button" class="khatm-btn-cyan-compact" data-khatm-act="save-here">' + t.memoriserIci + " (" + vkPage + ")</button>" +
        btnSuivHtml;
    } else {
      var listeSOrd = obtenirListeSouratesSelonOrdre(ord);
      var optsHtml = "";
      for (var idxS = 0; idxS < listeSOrd.length; idxS++) {
        var numSOpt = listeSOrd[idxS];
        var selAttr = numSOpt === posInfo.s ? ' selected="selected"' : "";
        var vAffiche = numSOpt === posInfo.s ? posInfo.v : 1;
        optsHtml += '<option value="' + numSOpt + '"' + selAttr + '>📍 ' + (idxS + 1) + '. ' + NOMS_SOURATES_COURT[numSOpt] + ' (' + numSOpt + ':' + vAffiche + ')</option>';
      }
      controlePositionHtml = '<select class="khatm-reciter-select" data-khatm-sel="pos">' + optsHtml + '</select>';
    }

    var texteStatutFin = estTermine
      ? ('6236 / 6236 (100%) • ' + t.termine)
      : (versetsValides + ' / 6236 (' + pct + '%) • ~' + joursRestants + ' ' + t.jours);

    widget.innerHTML =
      '<div class="khatm-compact-row">' +
        '<select class="khatm-reciter-select" data-khatm-sel="months">' + construireOptionsMoisKhatmV2(lang, m) + '</select>' +
        '<select class="khatm-reciter-select" data-khatm-sel="order">' +
          '<option value="revelation"' + (ord === "revelation" ? ' selected="selected"' : '') + '>' + t.ordRev + '</option>' +
          '<option value="croissant"' + (ord === "croissant" ? ' selected="selected"' : '') + '>' + t.ordAsc + '</option>' +
          '<option value="decroissant"' + (ord === "decroissant" ? ' selected="selected"' : '') + '>' + t.ordDesc + '</option>' +
        '</select>' +
        controlePositionHtml +
        '<a href="' + urlReprise + '" class="khatm-btn-green-compact" data-khatm-act="resume" data-target-s="' + posInfo.s + '" data-target-v="' + posInfo.v + '">' +
          t.reprendre + ' ' + nomSourateAct + ' (v.' + posInfo.v + ')' +
        '</a>' +
        '<button type="button" class="khatm-btn-cyan-compact" data-khatm-act="step-day">' +
          t.validerEtape + ' (+' + vParJour + ')' +
        '</button>' +
        '<button type="button" class="khatm-btn-reset-mini" data-khatm-act="reset" title="Reset">' + t.reset + '</button>' +
      '</div>' +
      '<div class="khatm-mini-footer">' +
        '<span class="khatm-stat-pill">' + t.posActuelle + ' <strong class="khatm-stat-pos">' + nomSourateAct + ' (' + posInfo.s + ':' + posInfo.v + ')</strong></span>' +
        '<span class="khatm-stat-pill">' + t.objJour + ' <strong class="khatm-stat-goal">' + nomSourateCible + ' (' + cibleInfo.s + ':' + cibleInfo.v + ')</strong></span>' +
        '<div class="khatm-mini-bar-wrap"><div class="khatm-mini-bar-fill" style="width:' + Math.max(2, Number(pct)) + '%;"></div></div>' +
        '<span dir="ltr" class="khatm-stat-pct" style="display:inline-block;">' + texteStatutFin + '</span>' +
      '</div>';

    var selMonths = widget.querySelector("select[data-khatm-sel='months']");
    if (selMonths) {
      selMonths.addEventListener("change", function () {
        etatKhatm.months = Number(this.value) || 1;
        sauvegarderEtatKhatm();
        afficherOuMettreAJourPlanificateurKhatm();
      });
    }

    var selOrder = widget.querySelector("select[data-khatm-sel='order']");
    if (selOrder) {
      selOrder.addEventListener("change", function () {
        etatKhatm.order = this.value || "revelation";
        sauvegarderEtatKhatm();
        afficherOuMettreAJourPlanificateurKhatm();
      });
    }

    var selPos = widget.querySelector("select[data-khatm-sel='pos']");
    if (selPos) {
      selPos.addEventListener("change", function () {
        var sChoisi = Number(this.value) || 1;
        etatKhatm.idxByOrder[etatKhatm.order] = convertirSourateVersetVersIndexGlobal(etatKhatm.order, sChoisi, 1);
        sauvegarderEtatKhatm();
        afficherOuMettreAJourPlanificateurKhatm();
      });
    }
  }

  var NOMS_114_ACCUEIL = {
    de: {
      1: "Al-Fatihah (Die Eröffnende)", 2: "Al-Baqarah (Die Kuh)", 3: "Al 'Imran (Die Sippe 'Imrans)", 4: "An-Nisa' (Die Frauen)",
      5: "Al-Ma'idah (Der Tisch)", 6: "Al-An'am (Das Vieh)", 7: "Al-A'raf (Die Höhen)", 8: "Al-Anfal (Die Beute)",
      9: "At-Tawbah (Die Reue)", 10: "Yunus (Jonas)", 11: "Hud", 12: "Yusuf (Josef)", 13: "Ar-Ra'd (Der Donner)",
      14: "Ibrahim (Abraham)", 15: "Al-Hijr", 16: "An-Nahl (Die Biene)", 17: "Al-Isra' (Die Nachtreise)", 18: "Al-Kahf (Die Höhle)",
      19: "Maryam (Maria)", 20: "Ta-Ha", 21: "Al-Anbiya' (Die Propheten)", 22: "Al-Hajj (Die Pilgerfahrt)", 23: "Al-Mu'minun (Die Gläubigen)",
      24: "An-Nur (Das Licht)", 25: "Al-Furqan (Die Unterscheidung)", 26: "Ash-Shu'ara' (Die Dichter)", 27: "An-Naml (Die Ameisen)",
      28: "Al-Qasas (Die Geschichten)", 29: "Al-'Ankabut (Die Spinne)", 30: "Ar-Rum (Die Römer)", 31: "Luqman",
      32: "As-Sajdah (Die Niederwerfung)", 33: "Al-Ahzab (Die Gruppierungen)", 34: "Saba'", 35: "Fatir (Der Schöpfer)", 36: "Ya-Sin",
      37: "As-Saffat (Die Gereihten)", 38: "Sad", 39: "Az-Zumar (Die Scharen)", 40: "Ghafir (Der Vergebende)", 41: "Fussilat (Ausführlich dargelegt)",
      42: "Ash-Shura (Die Beratung)", 43: "Az-Zukhruf (Der Prunk)", 44: "Ad-Dukhan (Der Rauch)", 45: "Al-Jathiyah (Das Knien)",
      46: "Al-Ahqaf (Die Dünen)", 47: "Muhammad", 48: "Al-Fath (Der Sieg)", 49: "Al-Hujurat (Die Gemächer)", 50: "Qaf",
      51: "Adh-Dhariyat (Die Aufwirbelnden)", 52: "At-Tur (Der Berg)", 53: "An-Najm (Der Stern)", 54: "Al-Qamar (Der Mond)",
      55: "Ar-Rahman (Der Allerbarmer)", 56: "Al-Waqi'ah (Das Ereignis)", 57: "Al-Hadid (Das Eisen)", 58: "Al-Mujadilah (Die Streitende)",
      59: "Al-Hashr (Die Versammlung)", 60: "Al-Mumtahanah (Die Geprüfte)", 61: "As-Saff (Die Reihe)", 62: "Al-Jumu'ah (Der Freitag)",
      63: "Al-Munafiqun (Die Heuchler)", 64: "At-Taghabun (Die Übervorteilung)", 65: "At-Talaq (Die Scheidung)", 66: "At-Tahrim (Das Verbot)",
      67: "Al-Mulk (Die Herrschaft)", 68: "Al-Qalam (Das Schreibrohr)", 69: "Al-Haqqah (Die Fällige)", 70: "Al-Ma'arij (Die Aufstiegswege)",
      71: "Nuh (Noah)", 72: "Al-Jinn (Die Dschinn)", 73: "Al-Muzzammil (Der Eingehüllte)", 74: "Al-Muddaththir (Der Bedeckte)",
      75: "Al-Qiyamah (Die Auferstehung)", 76: "Al-Insan (Der Mensch)", 77: "Al-Mursalat (Die Gesandten)", 78: "An-Naba' (Die Kunde)",
      79: "An-Nazi'at (Die Entreißenden)", 80: "'Abasa (Er runzelte die Stirn)", 81: "At-Takwir (Das Umschlingen)", 82: "Al-Infitar (Das Zerbrechen)",
      83: "Al-Mutaffifin (Die Betrüger)", 84: "Al-Inshiqaq (Das Zerreißen)", 85: "Al-Buruj (Die Türme)", 86: "At-Tariq (Der Nachtstern)",
      87: "Al-A'la (Der Höchste)", 88: "Al-Ghashiyah (Die Überdeckende)", 89: "Al-Fajr (Die Morgenröte)", 90: "Al-Balad (Die Stadt)",
      91: "Ash-Shams (Die Sonne)", 92: "Al-Layl (Die Nacht)", 93: "Ad-Duha (Der Vormittag)", 94: "Ash-Sharh (Das Weiten)",
      95: "At-Tin (Die Feige)", 96: "Al-'Alaq (Das Anhängsel)", 97: "Al-Qadr (Die Bestimmung)", 98: "Al-Bayyinah (Der klare Beweis)",
      99: "Az-Zalzalah (Das Beben)", 100: "Al-'Adiyat (Die Rennenden)", 101: "Al-Qari'ah (Die Pochende)", 102: "At-Takathur (Die Vermehrung)",
      103: "Al-'Asr (Die Zeit)", 104: "Al-Humazah (Der Stichler)", 105: "Al-Fil (Der Elefant)", 106: "Quraysh (Quraisch)",
      107: "Al-Ma'un (Die Hilfeleistung)", 108: "Al-Kawthar (Die Fülle)", 109: "Al-Kafirun (Die Ungläubigen)", 110: "An-Nasr (Die Hilfe)",
      111: "Al-Masad (Die Palmfasern)", 112: "Al-Ikhlas (Die Reinheit)", 113: "Al-Falaq (Das Morgenrot)", 114: "An-Nas (Die Menschen)"
    },
    it: {
      1: "Al-Fatihah (L'Aprente)", 2: "Al-Baqarah (La Giovenca)", 3: "Al 'Imran (La Famiglia di 'Imran)", 4: "An-Nisa' (Le Donne)",
      5: "Al-Ma'idah (La Mensa)", 18: "Al-Kahf (La Caverna)", 36: "Ya-Sin", 55: "Ar-Rahman (Il Compassionevole)",
      56: "Al-Waqi'ah (L'Evento)", 67: "Al-Mulk (La Sovranità)", 68: "Al-Qalam (Il Calamo)",
      73: "Al-Muzzammil (L'Avvolto)", 74: "Al-Muddaththir (Il Rivestito)", 81: "At-Takwir (L'Oscuramento)",
      87: "Al-A'la (L'Altissimo)", 89: "Al-Fajr (L'Alba)", 92: "Al-Layl (La Notte)", 93: "Ad-Duha (La Luce del Mattino)",
      94: "Ash-Sharh (L'Apertura del Petto)", 96: "Al-'Alaq (L'Aderenza)", 100: "Al-'Adiyat (Le Galoppanti)",
      102: "At-Takathur (La Rivalità)", 103: "Al-'Asr (Il Tempo)", 107: "Al-Ma'un (L'Utensile)",
      108: "Al-Kawthar (L'Abbondanza)", 109: "Al-Kafirun (I Miscredenti)", 111: "Al-Masad (Le Fibre di Palma)",
      112: "Al-Ikhlas (Il Puro Monoteismo)", 113: "Al-Falaq (L'Alba Nascente)", 114: "An-Nas (Gli Uomini)"
    },
    id: {
      1: "Al-Fatihah (Pembukaan)", 2: "Al-Baqarah (Sapi Betina)", 68: "Al-Qalam (Pena)", 73: "Al-Muzzammil (Orang yang Berselimut)",
      74: "Al-Muddaththir (Orang yang Berkemul)", 81: "At-Takwir (Menggulung)", 87: "Al-A'la (Yang Paling Tinggi)", 89: "Al-Fajr (Fajar)",
      92: "Al-Layl (Malam)", 93: "Ad-Duha (Waktu Duha)", 94: "Ash-Sharh (Melapangkan)", 96: "Al-'Alaq (Segumpal Darah)",
      100: "Al-'Adiyat (Kuda Perang)", 102: "At-Takathur (Bermegah-megahan)", 103: "Al-'Asr (Masa)", 107: "Al-Ma'un (Barang yang Berguna)",
      108: "Al-Kawthar (Nikmat yang Banyak)", 109: "Al-Kafirun (Orang-Orang Kafir)", 111: "Al-Masad (Gejolak Api)",
      112: "Al-Ikhlas (Kemurnian Keesaan Allah)", 113: "Al-Falaq (Waktu Subuh)", 114: "An-Nas (Manusia)"
    },
    ru: {
      1: "Аль-Фатиха (Открывающая Коран)", 2: "Аль-Бакара (Корова)", 68: "Аль-Калам (Письменная трость)", 73: "Аль-Муззаммиль (Закутавшийся)",
      74: "Аль-Муддассир (Завернувшийся)", 81: "Ат-Таквир (Скручивание)", 87: "Аль-Аля (Всевышний)", 89: "Аль-Фаджр (Заря)",
      92: "Аль-Лейл (Ночь)", 93: "Ад-Духа (Утро)", 94: "Аш-Шарх (Раскрытие)", 96: "Аль-Аляк (Сгусток крови)",
      100: "Аль-Адият (Скачущие)", 102: "Ат-Такасур (Страсть к приумножению)", 103: "Аль-Аср (Предвечернее время)", 107: "Аль-Маун (Мелочь)",
      108: "Аль-Каусар (Изобилие)", 109: "Аль-Кафирун (Неверующие)", 111: "Аль-Масад (Пальмовые волокна)",
      112: "Аль-Ихляс (Очищение веры)", 113: "Аль-Фаляк (Рассвет)", 114: "Ан-Нас (Люди)"
    }
  };

  var cacheChapitresExt = {};
  var requetesChapExtEnCours = {};
  var cacheTexteUnitaireExt = {};
  var requeteTexteExtEnCours = {};
  var noeudsTextesModifies = [];

  try {
    var sauvChapExt = localStorage.getItem("cache_ext_chap_v66");
    if (sauvChapExt) cacheChapitresExt = JSON.parse(sauvChapExt);
    var sauvTxtExt = localStorage.getItem("cache_txt_unit_ext_v66");
    if (sauvTxtExt) cacheTexteUnitaireExt = JSON.parse(sauvTxtExt);
  } catch (e) {}

  function restaurerTextesOriginauxDepuisExt() {
    var mExplRest = document.getElementById("mainExplanationEl");
    if (mExplRest && mExplRest.hasAttribute("data-qenc-official")) {
      mExplRest.removeAttribute("data-qenc-official");
      if (typeof appliquerLangueVerset === "function") appliquerLangueVerset();
    }
    for (var i = 0; i < noeudsTextesModifies.length; i++) {
      var item = noeudsTextesModifies[i];
      if (item.node && item.orig !== undefined) {
        item.node.nodeValue = item.orig;
      }
    }
    noeudsTextesModifies = [];
  }

  function modifierNoeudTexteSeul(textNode, nouveauTexte) {
    if (!textNode || textNode.nodeType !== 3) return;
    if (textNode.__origExtV77 === undefined) {
      textNode.__origExtV77 = textNode.nodeValue;
      noeudsTextesModifies.push({ node: textNode, orig: textNode.__origExtV77 });
    }
    if (textNode.nodeValue !== nouveauTexte) {
      textNode.nodeValue = nouveauTexte;
    }
  }

  function nettoyerVersetBrutApi(rawHtml) {
    if (!rawHtml) return "";
    return rawHtml
      .replace(/<sup[^>]*>[\s\S]*?<\/sup>/gi, "")
      .replace(/<[^>]+>/g, "")
      .replace(/\[\d+\]|\(\d+\)/g, "")
      .replace(/\s+(\d+)\s*([\.!\?;:])/g, "$2")
      .replace(/\s+([\.!\?,;:])/g, "$1")
      .replace(/\s{2,}/g, " ")
      .trim();
  }

  function affinerTraductionTheologique(str, codeLang) {
    if (!str) return "";
    var out = str.trim();
    if (codeLang === "it") {
      out = out.replace(/soddisfatto di lui/gi, "soddisfatto di lei").replace(/Il suo personaggio era il Corano/gi, "Il suo carattere era il Corano").replace(/r[eé]pondit\s*:/gi, "rispose:");
    } else if (codeLang === "de") {
      out = out.replace(/mit ihm zufrieden/gi, "mit ihr zufrieden").replace(/Sein Charakter war der Koran/gi, "Sein Wesen (Charakter) war der Koran").replace(/r[eé]pondit\s*:/gi, "antwortete:");
    } else if (codeLang === "id") {
      out = out.replace(/r[eé]pondit\s*:/gi, "menjawab:").replace(/karakternya adalah Al-Qur'an/gi, "akhlaknya adalah Al-Qur'an");
    } else if (codeLang === "ru") {
      out = out.replace(/доволен им Аллах/gi, "доволен ею Аллах").replace(/Его персонажем был Коран/gi, "Его нравом был Коран").replace(/r[eé]pondit\s*:/gi, "ответила:");
    }
    return out;
  }

  function basculerDepuisArabeSurClicUtilisateur(conteneurLang, btnActif) {
    if (!conteneurLang) return;
    var btnSaAr = null;
    var btnFr = null;
    for (var i = 0; i < conteneurLang.children.length; i++) {
      var c = conteneurLang.children[i];
      var t = (c.textContent || "").replace(/\s+/g, "").toUpperCase();
      if (t.indexOf("FR") !== -1) btnFr = c;
      if (t === "SAAR" || /AR$/.test(t)) btnSaAr = c;
    }

    var frEstActif = btnFr && btnFr.classList.contains("active");
    if (!frEstActif && btnFr) {
      IgnoreClicInterneFr = true;
      btnFr.click();
      IgnoreClicInterneFr = false;
    }

    for (var f = 0; f < conteneurLang.children.length; f++) {
      if (conteneurLang.children[f] !== btnActif) {
        conteneurLang.children[f].classList.remove("active");
        conteneurLang.children[f].classList.remove("active-ext-v77");
      }
    }
    if (btnActif) btnActif.classList.add("active-ext-v77");
  }

  function assurerBoutonsLanguesEtendues() {
    var oldBtns = document.querySelectorAll("[id^='btnLangTrV'], [id^='btnLangDeV']:not(#btnLangDeV77), [id^='btnLangItV']:not(#btnLangItV77), [id^='btnLangIdV']:not(#btnLangIdV77), [id^='btnLangRuV']:not(#btnLangRuV77)");
    for (var b = 0; b < oldBtns.length; b++) {
      if (oldBtns[b].parentNode) oldBtns[b].parentNode.removeChild(oldBtns[b]);
    }

    var mapIds = { de: "btnLangDeV77", it: "btnLangItV77", id: "btnLangIdV77", ru: "btnLangRuV77" };
    if (document.getElementById("btnLangDeV77") && document.getElementById("btnLangIdV77") && document.getElementById("btnLangRuV77")) {
      var parentBar = document.getElementById("btnLangDeV77").parentElement;
      if (parentBar) {
        parentBar.setAttribute("translate", "no");
        parentBar.classList.add("notranslate");
      }
      for (var code in mapIds) {
        var bEl = document.getElementById(mapIds[code]);
        if (!bEl) continue;
        if (langExtActive === code) {
          bEl.classList.add("active-ext-v77");
          if (parentBar) {
            for (var k = 0; k < parentBar.children.length; k++) {
              if (parentBar.children[k] !== bEl) parentBar.children[k].classList.remove("active");
            }
          }
        } else {
          bEl.classList.remove("active-ext-v77");
        }
      }
      if (!langExtActive && langueNativeCible) {
        cliquerBoutonNatifSiNecessaire(langueNativeCible);
      }
      return;
    }

    var tous = document.querySelectorAll("button, a, span, div, li");
    var btnFrFr = null;
    var btnSaAr = null;
    for (var i = 0; i < tous.length; i++) {
      var el = tous[i];
      var rect = el.getBoundingClientRect();
      if (rect.width < 18 || rect.width > 110 || rect.height < 14 || rect.height > 60) continue;
      var tSansEspace = (el.textContent || "").replace(/\s+/g, "").toUpperCase();
      if (tSansEspace === "SAAR" || tSansEspace === "\uD83C\uDDF8\uD83C\uDDE6AR" || /AR$/.test(tSansEspace)) {
        var parent = el.parentElement;
        if (parent) {
          var pTxt = (parent.textContent || "").toUpperCase();
          if (pTxt.indexOf("FR") !== -1 && pTxt.indexOf("EN") !== -1 && pTxt.indexOf("ES") !== -1) {
            btnSaAr = el;
            for (var c = 0; c < parent.children.length; c++) {
              if ((parent.children[c].textContent || "").toUpperCase().indexOf("FR") !== -1) {
                btnFrFr = parent.children[c];
                break;
              }
            }
            break;
          }
        }
      }
    }

    if (btnSaAr && btnSaAr.parentElement) {
      var conteneurLang = btnSaAr.parentElement;
      conteneurLang.setAttribute("translate", "no");
      conteneurLang.classList.add("notranslate");
      conteneurLang.style.setProperty("overflow", "visible", "important");
      conteneurLang.style.setProperty("flex-wrap", "wrap", "important");
      var modeleBtn = btnFrFr || btnSaAr;

      var freresInit = Array.prototype.slice.call(conteneurLang.children);
      var mapDrapeauxNatifs = {
        FR: { flag: "\uD83C\uDDEB\uD83C\uDDF7", code: "FR" },
        EN: { flag: "\uD83C\uDDEC\uD83C\uDDE7", code: "EN" },
        ES: { flag: "\uD83C\uDDEA\uD83C\uDDF8", code: "ES" },
        AR: { flag: "\uD83C\uDDF8\uD83C\uDDE6", code: "AR" }
      };
      for (var nIdx = 0; nIdx < freresInit.length; nIdx++) {
        var btnNat = freresInit[nIdx];
        var txtNat = (btnNat.textContent || "").toUpperCase();
        for (var cleNat in mapDrapeauxNatifs) {
          if (txtNat.indexOf(cleNat) !== -1) {
            var infoNat = mapDrapeauxNatifs[cleNat];
            if (btnNat.children && btnNat.children.length >= 2) {
              btnNat.children[0].textContent = infoNat.flag;
              btnNat.children[btnNat.children.length - 1].textContent = infoNat.code;
            } else {
              btnNat.innerHTML = '<span style="margin-right:3px;">' + infoNat.flag + '</span><span>' + infoNat.code + '</span>';
            }
            break;
          }
        }
      }

      function creerBoutonLangExt(idBtn, codeIso, emojiDrapeau, labelCourt) {
        var nvBtn = modeleBtn.cloneNode(true);
        nvBtn.id = idBtn;
        nvBtn.setAttribute("translate", "no");
        nvBtn.classList.add("notranslate");
        nvBtn.classList.remove("active");
        nvBtn.removeAttribute("onclick");
        nvBtn.removeAttribute("data-lang");
        if (nvBtn.children && nvBtn.children.length >= 2) {
          nvBtn.children[0].textContent = emojiDrapeau;
          nvBtn.children[nvBtn.children.length - 1].textContent = labelCourt;
        } else {
          nvBtn.innerHTML = '<span style="margin-right:3px;">' + emojiDrapeau + "</span><span>" + labelCourt + "</span>";
        }
        if (langExtActive === codeIso) nvBtn.classList.add("active-ext-v77");

        nvBtn.addEventListener("click", function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          restaurerTextesOriginauxDepuisExt();
          langExtActive = codeIso;
          langueNativeCible = "";
          try {
            localStorage.setItem("corantafsir_lang_ext_v77", codeIso);
            localStorage.setItem("corantafsir_user_lang_v77", codeIso);
            localStorage.setItem("corantafsir_manual_click_v77", "1");
          } catch (e) {}
          basculerDepuisArabeSurClicUtilisateur(conteneurLang, nvBtn);
          setTimeout(synchroniserTout, 15);
          /* CT_TRIGGER_WBW_EXT_V54 */ if (typeof window.__ctVerifierMajWbw === 'function') { setTimeout(window.__ctVerifierMajWbw, 30); setTimeout(window.__ctVerifierMajWbw, 160); }
          /* CT_CALL_TOOLBAR_EXT_V57 */ if (typeof window.__ctSyncToolbarLabelsV57 === 'function') { window.__ctSyncToolbarLabelsV57(); setTimeout(window.__ctSyncToolbarLabelsV57, 80); setTimeout(window.__ctSyncToolbarLabelsV57, 260); }
        });
        return nvBtn;
      }

      var btnDe = creerBoutonLangExt("btnLangDeV77", "de", "\uD83C\uDDE9\uD83C\uDDEA", "DE");
      var btnIt = creerBoutonLangExt("btnLangItV77", "it", "\uD83C\uDDEE\uD83C\uDDF9", "IT");
      var btnId = creerBoutonLangExt("btnLangIdV77", "id", "\uD83C\uDDEE\uD83C\uDDE9", "ID");
      var btnRu = creerBoutonLangExt("btnLangRuV77", "ru", "\uD83C\uDDF7\uD83C\uDDFA", "RU");

      for (var a = 0; a < freresInit.length; a++) {
        (function (autre) {
          autre.setAttribute("translate", "no");
          autre.classList.add("notranslate");
          autre.addEventListener("click", function () {
            if (IgnoreClicInterneFr) return;
            var etaitEnWbw = obtenirCartesMotAMotVisibles().length >= 2;
            langExtActive = "";
            langueNativeCible = "";
            var txtAutre = (autre.textContent || "").toUpperCase();
            var codeNatClique = txtAutre.indexOf("EN") !== -1 ? "en" : (txtAutre.indexOf("ES") !== -1 ? "es" : (txtAutre.indexOf("AR") !== -1 ? "ar" : "fr"));
            try {
              localStorage.setItem("corantafsir_lang_ext_v77", "native");
              localStorage.setItem("corantafsir_user_lang_v77", codeNatClique);
              localStorage.setItem("corantafsir_manual_click_v77", "1");
            } catch (e) {}
            btnDe.classList.remove("active-ext-v77");
            btnIt.classList.remove("active-ext-v77");
            btnId.classList.remove("active-ext-v77");
            btnRu.classList.remove("active-ext-v77");
            restaurerTextesOriginauxDepuisExt();

            setTimeout(function () {
              if (etaitEnWbw && obtenirCartesMotAMotVisibles().length === 0) {
                var btns = document.querySelectorAll("button, .btn");
                for (var bIdx = 0; bIdx < btns.length; bIdx++) {
                  var bt = (btns[bIdx].textContent || "").trim();
                  if (bt.indexOf("Mot à mot") !== -1 || bt.indexOf("Word by Word") !== -1 || bt.indexOf("كلمة بكلمة") !== -1 || bt.indexOf("Palabra por palabra") !== -1) {
                    btns[bIdx].click();
                    break;
                  }
                }
              }
              synchroniserTout();
              /* CT_CALL_TOOLBAR_NAT_V57 */ if (typeof window.__ctSyncToolbarLabelsV57 === 'function') { window.__ctSyncToolbarLabelsV57(); setTimeout(window.__ctSyncToolbarLabelsV57, 120); }
            }, 25);
          });
        })(freresInit[a]);
      }

      conteneurLang.appendChild(btnDe);
      conteneurLang.appendChild(btnIt);
      conteneurLang.appendChild(btnId);
      conteneurLang.appendChild(btnRu);

      if (langExtActive && mapIds[langExtActive]) {
        basculerDepuisArabeSurClicUtilisateur(conteneurLang, document.getElementById(mapIds[langExtActive]));
      } else if (langueNativeCible) {
        cliquerBoutonNatifSiNecessaire(langueNativeCible);
      }
    }
  }

  function chargerChapitreOfficielExt(codeLang, chap) {
    var translationId = LANGUES_EXT_SUPPORTEES[codeLang];
    if (!chap || !translationId) return;
    var cle = codeLang + "_chap_" + chap;
    if (cacheChapitresExt[cle] || requetesChapExtEnCours[cle]) return;
    requetesChapExtEnCours[cle] = true;
    cacheChapitresExt[cle] = {};

    var urlApi = "https://api.quran.com/api/v4/quran/translations/" + translationId + "?chapter_number=" + chap;
    fetch(urlApi)
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (d && d.translations && d.translations.length > 0) {
          for (var j = 0; j < d.translations.length; j++) {
            var vk = chap + ":" + (j + 1);
            cacheChapitresExt[cle][vk] = nettoyerVersetBrutApi(d.translations[j].text || "");
          }
          try { localStorage.setItem("cache_ext_chap_v66", JSON.stringify(cacheChapitresExt)); } catch (e) {}
          if (langExtActive === codeLang) appliquerInterfaceEtContenuExt();
        }
      })
      .catch(function () {})
      .finally(function () {
        requetesChapExtEnCours[cle] = false;
      });
  }

  function traduireNoeudVersExtAsync(textNode, origTxt, codeLang) {
    if (!origTxt || origTxt.length < 3 || !LANGUES_EXT_SUPPORTEES[codeLang]) return;
    var cle = codeLang + "_" + origTxt.slice(0, 140) + "_" + origTxt.length;
    var esp1 = (textNode.__origExtV77 || textNode.nodeValue).match(/^\s*/)[0];
    var esp2 = (textNode.__origExtV77 || textNode.nodeValue).match(/\s*$/)[0];

    if (cacheTexteUnitaireExt[cle]) {
      modifierNoeudTexteSeul(textNode, esp1 + cacheTexteUnitaireExt[cle] + esp2);
      return;
    }

    if (requeteTexteExtEnCours[cle]) return;
    requeteTexteExtEnCours[cle] = true;

    var urlGtx = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=" + codeLang + "&dt=t&q=" + encodeURIComponent(origTxt);
    fetch(urlGtx)
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res[0]) {
          var tr = "";
          for (var s = 0; s < res[0].length; s++) {
            if (res[0][s][0]) tr += res[0][s][0];
          }
          tr = affinerTraductionTheologique(tr, codeLang);
          if (tr) {
            cacheTexteUnitaireExt[cle] = tr;
            try { localStorage.setItem("cache_txt_unit_ext_v66", JSON.stringify(cacheTexteUnitaireExt)); } catch (e) {}
            if (langExtActive === codeLang) {
              modifierNoeudTexteSeul(textNode, esp1 + tr + esp2);
            }
          }
        }
      })
      .catch(function () {})
      .finally(function () {
        requeteTexteExtEnCours[cle] = false;
      });
  }

  var DICO_UI_PAR_LANG = {
    de: {
      "le noble coran & tafsir": "DER EDLE KORAN & TAFSIR",
      "le noble coran & tafsir": "DER EDLE KORAN & TAFSIR",
      "the noble quran & tafsir": "DER EDLE KORAN & TAFSIR",
      "el noble corán y tafsir": "DER EDLE KORAN & TAFSIR",
      "le noble coran & tafsir al-mukhtasar": "Der Edle Koran & Tafsir Al-Mukhtasar",
      "the noble quran & tafsir al-mukhtasar": "Der Edle Koran & Tafsir Al-Mukhtasar",
      "‹ retour aux 114 sourates": "‹ Zurück zu den 114 Suren",
      "‹ back to 114 surahs": "‹ Zurück zu den 114 Suren",
      "‹ volver a las 114 suras": "‹ Zurück zu den 114 Suren",
      "sourate médinoise": "MEDINENSISCHE SURE",
      "medinan surah": "MEDINENSISCHE SURE",
      "sura medinense": "MEDINENSISCHE SURE",
      "sourate mecquoise": "MEKKANISCHE SURE",
      "makkan surah": "MEKKANISCHE SURE",
      "sura mequí": "MEKKANISCHE SURE",
      "📖 mot à mot": "📖 Wort für Wort",
      "mot à mot": "Wort für Wort",
      "📖 word by word": "📖 Wort für Wort",
      "word by word": "Wort für Wort",
      "🌊 bruit brun": "🌊 Braunes Rauschen",
      "bruit brun": "Braunes Rauschen",
      "🌊 brown noise": "🌊 Braunes Rauschen",
      "brown noise": "Braunes Rauschen",
      "✨ suivi": "✨ Verfolgung",
      "suivi": "Verfolgung",
      "✨ follow": "✨ Verfolgung",
      "follow": "Verfolgung",
      "enchaîner automatiquement": "Automatisch weiter",
      "auto-advance": "Automatisch weiter",
      "‹ précédent": "‹ Zurück",
      "‹ previous": "‹ Zurück",
      "suivant ›": "Weiter ›",
      "next ›": "Weiter ›",
      "▶ écouter le verset": "▶ Vers anhören",
      "▶ listen to verse": "▶ Vers anhören",
      "⏸ pause": "⏸ Pause",
      "↺ rejouer": "↺ Wiederholen",
      "↺ replay": "↺ Wiederholen",
      "tafsir & explication du verset": "TAFSIR & ERKLÄRUNG DES VERSES",
      "tafsir & verse explanation": "TAFSIR & ERKLÄRUNG DES VERSES",
      "tafsir y explicación de la aleya": "TAFSIR & ERKLÄRUNG DES VERSES",
      "madd (prolongation)": "Madd (Dehnung)",
      "lettre muette": "Stummer Buchstabe",
      "silent letter": "Stummer Buchstabe",
      "qu'est-ce qu'une sourate mecquoise ?": "Was ist eine mekkanische Sure?",
      "what is a meccan surah?": "Was ist eine mekkanische Sure?",
      "¿qué es una sura mequí?": "Was ist eine mekkanische Sure?",
      "qu'est-ce qu'une sourate médinoise ?": "Was ist eine medinensische Sure?",
      "what is a medinan surah?": "Was ist eine medinensische Sure?",
      "¿qué es una sura medinense?": "Was ist eine medinensische Sure?",
      "mecquoise • 86 sourates": "MEKKANISCH • 86 SUREN",
      "meccan • 86 surahs": "MEKKANISCH • 86 SUREN",
      "mequí • 86 suras": "MEKKANISCH • 86 SUREN",
      "médinoise • 28 sourates": "MEDINENSISCH • 28 SUREN",
      "medinan • 28 surahs": "MEDINENSISCH • 28 SUREN",
      "medinense • 28 suras": "MEDINENSISCH • 28 SUREN",
      "1. ordre de révélation (1 à 114)": "1. Offenbarungsreihenfolge (1–114)",
      "1. revelation order (1 to 114)": "1. Offenbarungsreihenfolge (1–114)",
      "1. orden de revelación (1 a 114)": "1. Offenbarungsreihenfolge (1–114)",
      "2. ordre du mushaf (1 à 114)": "2. Klassische Reihenfolge (1–114)",
      "2. ordre classique (1 à 114)": "2. Klassische Reihenfolge (1–114)",
      "2. traditional order (1 to 114)": "2. Klassische Reihenfolge (1–114)",
      "2. orden tradicional (1 a 114)": "2. Klassische Reihenfolge (1–114)",
      "⭐ 3. versets des miracles scientifiques": "3. ⭐ Wunder des Korans",
      "3. ⭐ miracles du coran": "3. ⭐ Wunder des Korans",
      "3. ⭐ les miracles du coran": "3. ⭐ Wunder des Korans",
      "les miracles du coran": "Wunder des Korans",
      "miracles du coran": "Wunder des Korans",
      "3. ⭐ miracles of the quran": "3. ⭐ Wunder des Korans",
      "miracles of the quran": "Wunder des Korans",
      "3. ⭐ milagros del corán": "3. ⭐ Wunder des Korans",
      "milagros del corán": "Wunder des Korans",
      "mecquoise": "MEKKANISCH",
      "meccan": "MEKKANISCH",
      "mequí": "MEKKANISCH",
      "médinoise": "MEDINENSISCH",
      "medinan": "MEDINENSISCH",
      "medinense": "MEDINENSISCH"
    },
    it: {
      "le noble coran & tafsir": "IL NOBILE CORANO E TAFSIR",
      "le noble coran & tafsir": "IL NOBILE CORANO E TAFSIR",
      "the noble quran & tafsir": "IL NOBILE CORANO E TAFSIR",
      "el noble corán y tafsir": "IL NOBILE CORANO E TAFSIR",
      "le noble coran & tafsir al-mukhtasar": "Il Nobile Corano e Tafsir Al-Mukhtasar",
      "the noble quran & tafsir al-mukhtasar": "Il Nobile Corano e Tafsir Al-Mukhtasar",
      "‹ retour aux 114 sourates": "‹ Torna alle 114 Sure",
      "‹ back to 114 surahs": "‹ Torna alle 114 Sure",
      "‹ volver a las 114 suras": "‹ Torna alle 114 Sure",
      "sourate médinoise": "SURA MEDINESE",
      "medinan surah": "SURA MEDINESE",
      "sura medinense": "SURA MEDINESE",
      "sourate mecquoise": "SURA MECCANA",
      "makkan surah": "SURA MECCANA",
      "sura mequí": "SURA MECCANA",
      "📖 mot à mot": "📖 Parola per parola",
      "mot à mot": "Parola per parola",
      "📖 word by word": "📖 Parola per parola",
      "word by word": "Parola per parola",
      "🌊 bruit brun": "🌊 Rumore Marrone",
      "bruit brun": "Rumore Marrone",
      "🌊 brown noise": "🌊 Rumore Marrone",
      "brown noise": "Rumore Marrone",
      "✨ suivi": "✨ Seguito",
      "suivi": "Seguito",
      "✨ follow": "✨ Seguito",
      "follow": "Seguito",
      "enchaîner automatiquement": "Riproduzione automatica",
      "auto-advance": "Riproduzione automatica",
      "‹ précédent": "‹ Precedente",
      "‹ previous": "‹ Precedente",
      "suivant ›": "Successivo ›",
      "next ›": "Successivo ›",
      "▶ écouter le verset": "▶ Ascolta il versetto",
      "▶ listen to verse": "▶ Ascolta il versetto",
      "⏸ pause": "⏸ Pausa",
      "↺ rejouer": "↺ Riascolta",
      "↺ replay": "↺ Riascolta",
      "tafsir & explication du verset": "TAFSIR E SPIEGAZIONE DEL VERSETTO",
      "tafsir & verse explanation": "TAFSIR E SPIEGAZIONE DEL VERSETTO",
      "tafsir y explicación de la aleya": "TAFSIR E SPIEGAZIONE DEL VERSETTO",
      "madd (prolongation)": "Madd (Prolungamento)",
      "lettre muette": "Lettera muta",
      "silent letter": "Lettera muta",
      "qu'est-ce qu'une sourate mecquoise ?": "Cos'è una Sura Meccana?",
      "what is a meccan surah?": "Cos'è una Sura Meccana?",
      "¿qué es una sura mequí?": "Cos'è una Sura Meccana?",
      "qu'est-ce qu'une sourate médinoise ?": "Cos'è una Sura Medinese?",
      "what is a medinan surah?": "Cos'è una Sura Medinese?",
      "¿qué es una sura medinense?": "Cos'è una Sura Medinese?",
      "mecquoise • 86 sourates": "MECCANA • 86 SURE",
      "meccan • 86 surahs": "MECCANA • 86 SURE",
      "mequí • 86 suras": "MECCANA • 86 SURE",
      "médinoise • 28 sourates": "MEDINESE • 28 SURE",
      "medinan • 28 surahs": "MEDINESE • 28 SURE",
      "medinense • 28 suras": "MEDINESE • 28 SURE",
      "1. ordre de révélation (1 à 114)": "1. Ordine di Rivelazione (1–114)",
      "1. revelation order (1 to 114)": "1. Ordine di Rivelazione (1–114)",
      "1. orden de revelación (1 a 114)": "1. Ordine di Rivelazione (1–114)",
      "2. ordre du mushaf (1 à 114)": "2. Ordine Classico (1–114)",
      "2. ordre classique (1 à 114)": "2. Ordine Classico (1–114)",
      "2. traditional order (1 to 114)": "2. Ordine Classico (1–114)",
      "2. orden tradicional (1 a 114)": "2. Ordine Classico (1–114)",
      "⭐ 3. versets des miracles scientifiques": "3. ⭐ I Miracoli del Corano",
      "3. ⭐ miracles du coran": "3. ⭐ I Miracoli del Corano",
      "3. ⭐ les miracles du coran": "3. ⭐ I Miracoli del Corano",
      "les miracles du coran": "I Miracoli del Corano",
      "miracles du coran": "I Miracoli del Corano",
      "3. ⭐ miracles of the quran": "3. ⭐ I Miracoli del Corano",
      "miracles of the quran": "I Miracoli del Corano",
      "3. ⭐ milagros del corán": "3. ⭐ I Miracoli del Corano",
      "milagros del corán": "I Miracoli del Corano",
      "mecquoise": "MECCANA",
      "meccan": "MECCANA",
      "mequí": "MECCANA",
      "médinoise": "MEDINESE",
      "medinan": "MEDINESE",
      "medinense": "MEDINESE"
    },
    id: {
      "le noble coran & tafsir": "AL-QUR'AN MULIA & TAFSIR",
      "le noble coran & tafsir": "AL-QUR'AN MULIA & TAFSIR",
      "the noble quran & tafsir": "AL-QUR'AN MULIA & TAFSIR",
      "el noble corán y tafsir": "AL-QUR'AN MULIA & TAFSIR",
      "le noble coran & tafsir al-mukhtasar": "Al-Qur'an Mulia & Tafsir Al-Mukhtasar",
      "the noble quran & tafsir al-mukhtasar": "Al-Qur'an Mulia & Tafsir Al-Mukhtasar",
      "‹ retour aux 114 sourates": "‹ Kembali ke 114 Surah",
      "‹ back to 114 surahs": "‹ Kembali ke 114 Surah",
      "‹ volver a las 114 suras": "‹ Kembali ke 114 Surah",
      "sourate médinoise": "SURAH MADANIYAH",
      "medinan surah": "SURAH MADANIYAH",
      "sura medinense": "SURAH MADANIYAH",
      "sourate mecquoise": "SURAH MAKKIYAH",
      "makkan surah": "SURAH MAKKIYAH",
      "sura mequí": "SURAH MAKKIYAH",
      "📖 mot à mot": "📖 Kata demi Kata",
      "mot à mot": "Kata demi Kata",
      "📖 word by word": "📖 Kata demi Kata",
      "word by word": "Kata demi Kata",
      "🌊 bruit brun": "🌊 Derau Cokelat",
      "bruit brun": "Derau Cokelat",
      "🌊 brown noise": "🌊 Derau Cokelat",
      "brown noise": "Derau Cokelat",
      "✨ suivi": "✨ Ikuti Bacaan",
      "suivi": "Ikuti Bacaan",
      "✨ follow": "✨ Ikuti Bacaan",
      "follow": "Ikuti Bacaan",
      "enchaîner automatiquement": "Putar otomatis",
      "auto-advance": "Putar otomatis",
      "‹ précédent": "‹ Sebelumnya",
      "‹ previous": "‹ Sebelumnya",
      "suivant ›": "Berikutnya ›",
      "next ›": "Berikutnya ›",
      "▶ écouter le verset": "▶ Dengarkan Ayat",
      "▶ listen to verse": "▶ Dengarkan Ayat",
      "⏸ pause": "⏸ Jeda",
      "↺ rejouer": "↺ Ulangi",
      "↺ replay": "↺ Ulangi",
      "tafsir & explication du verset": "TAFSIR & PENJELASAN AYAT",
      "tafsir & verse explanation": "TAFSIR & PENJELASAN AYAT",
      "tafsir y explicación de la aleya": "TAFSIR & PENJELASAN AYAT",
      "madd (prolongation)": "Mad (Bacaan Panjang)",
      "lettre muette": "Huruf Bisu",
      "silent letter": "Huruf Bisu",
      "qu'est-ce qu'une sourate mecquoise ?": "Apa itu Surah Makkiyah?",
      "what is a meccan surah?": "Apa itu Surah Makkiyah?",
      "¿qué es una sura mequí?": "Apa itu Surah Makkiyah?",
      "qu'est-ce qu'une sourate médinoise ?": "Apa itu Surah Madaniyah?",
      "what is a medinan surah?": "Apa itu Surah Madaniyah?",
      "¿qué es una sura medinense?": "Apa itu Surah Madaniyah?",
      "mecquoise • 86 sourates": "MAKKIYAH • 86 SURAH",
      "meccan • 86 surahs": "MAKKIYAH • 86 SURAH",
      "mequí • 86 suras": "MAKKIYAH • 86 SURAH",
      "médinoise • 28 sourates": "MADANIYAH • 28 SURAH",
      "medinan • 28 surahs": "MADANIYAH • 28 SURAH",
      "medinense • 28 suras": "MADANIYAH • 28 SURAH",
      "1. ordre de révélation (1 à 114)": "1. Urutan Turunnya Wahyu (1–114)",
      "1. revelation order (1 to 114)": "1. Urutan Turunnya Wahyu (1–114)",
      "1. orden de revelación (1 a 114)": "1. Urutan Turunnya Wahyu (1–114)",
      "2. ordre du mushaf (1 à 114)": "2. Urutan Mushaf (1–114)",
      "2. ordre classique (1 à 114)": "2. Urutan Mushaf (1–114)",
      "2. traditional order (1 to 114)": "2. Urutan Mushaf (1–114)",
      "2. orden tradicional (1 a 114)": "2. Urutan Mushaf (1–114)",
      "⭐ 3. versets des miracles scientifiques": "3. ⭐ Mukjizat Al-Qur'an",
      "3. ⭐ miracles du coran": "3. ⭐ Mukjizat Al-Qur'an",
      "3. ⭐ les miracles du coran": "3. ⭐ Mukjizat Al-Qur'an",
      "les miracles du coran": "Mukjizat Al-Qur'an",
      "miracles du coran": "Mukjizat Al-Qur'an",
      "3. ⭐ miracles of the quran": "3. ⭐ Mukjizat Al-Qur'an",
      "miracles of the quran": "Mukjizat Al-Qur'an",
      "3. ⭐ milagros del corán": "3. ⭐ Mukjizat Al-Qur'an",
      "milagros del corán": "Mukjizat Al-Qur'an",
      "mecquoise": "MAKKIYAH",
      "meccan": "MAKKIYAH",
      "mequí": "MAKKIYAH",
      "médinoise": "MADANIYAH",
      "medinan": "MADANIYAH",
      "medinense": "MADANIYAH"
    },
    ru: {
      "le noble coran & tafsir": "СВЯЩЕННЫЙ КОРАН И ТАФСИР",
      "le noble coran & tafsir": "СВЯЩЕННЫЙ КОРАН И ТАФСИР",
      "the noble quran & tafsir": "СВЯЩЕННЫЙ КОРАН И ТАФСИР",
      "el noble corán y tafsir": "СВЯЩЕННЫЙ КОРАН И ТАФСИР",
      "le noble coran & tafsir al-mukhtasar": "Священный Коран и Тафсир аль-Мухтасар",
      "the noble quran & tafsir al-mukhtasar": "Священный Коран и Тафсир аль-Мухтасар",
      "‹ retour aux 114 sourates": "‹ Назад к 114 сурам",
      "‹ back to 114 surahs": "‹ Назад к 114 сурам",
      "‹ volver a las 114 suras": "‹ Назад к 114 сурам",
      "sourate médinoise": "МЕДИНСКАЯ СУРА",
      "medinan surah": "МЕДИНСКАЯ СУРА",
      "sura medinense": "МЕДИНСКАЯ СУРА",
      "sourate mecquoise": "МЕККАНСКАЯ СУРА",
      "makkan surah": "МЕККАНСКАЯ СУРА",
      "sura mequí": "МЕККАНСКАЯ СУРА",
      "📖 mot à mot": "📖 Пословный перевод",
      "mot à mot": "Пословный перевод",
      "📖 word by word": "📖 Пословный перевод",
      "word by word": "Пословный перевод",
      "🌊 bruit brun": "🌊 Коричневый шум",
      "bruit brun": "Коричневый шум",
      "🌊 brown noise": "🌊 Коричневый шум",
      "brown noise": "Коричневый шум",
      "✨ suivi": "✨ Слежение",
      "suivi": "Слежение",
      "✨ follow": "✨ Слежение",
      "follow": "Слежение",
      "enchaîner automatiquement": "Автопереход",
      "auto-advance": "Автопереход",
      "‹ précédent": "‹ Назад",
      "‹ previous": "‹ Назад",
      "suivant ›": "Далее ›",
      "next ›": "Далее ›",
      "▶ écouter le verset": "▶ Слушать аят",
      "▶ listen to verse": "▶ Слушать аят",
      "⏸ pause": "⏸ Пауза",
      "↺ rejouer": "↺ Повторить",
      "↺ replay": "↺ Повторить",
      "tafsir & explication du verset": "ТАФСИР И ТОЛКОВАНИЕ АЯТА",
      "tafsir & verse explanation": "ТАФСИР И ТОЛКОВАНИЕ АЯТА",
      "tafsir y explicación de la aleya": "ТАФСИР И ТОЛКОВАНИЕ АЯТА",
      "madd (prolongation)": "Мадд (Удлинение)",
      "lettre muette": "Немая буква",
      "silent letter": "Немая буква",
      "qu'est-ce qu'une sourate mecquoise ?": "Что такое мекканская сура?",
      "what is a meccan surah?": "Что такое мекканская сура?",
      "¿qué es una sura mequí?": "Что такое мекканская сура?",
      "qu'est-ce qu'une sourate médinoise ?": "Что такое мединская сура?",
      "what is a medinan surah?": "Что такое мединская сура?",
      "¿qué es una sura medinense?": "Что такое мединская сура?",
      "mecquoise • 86 sourates": "МЕККАНСКАЯ • 86 СУР",
      "meccan • 86 surahs": "МЕККАНСКАЯ • 86 СУР",
      "mequí • 86 suras": "МЕККАНСКАЯ • 86 СУР",
      "médinoise • 28 sourates": "МЕДИНСКАЯ • 28 СУР",
      "medinan • 28 surahs": "МЕДИНСКАЯ • 28 СУР",
      "medinense • 28 suras": "МЕДИНСКАЯ • 28 СУР",
      "1. ordre de révélation (1 à 114)": "1. По порядку ниспослания (1–114)",
      "1. revelation order (1 to 114)": "1. По порядку ниспослания (1–114)",
      "1. orden de revelación (1 a 114)": "1. По порядку ниспослания (1–114)",
      "2. ordre du mushaf (1 à 114)": "2. По порядку Мусхафа (1–114)",
      "2. ordre classique (1 à 114)": "2. По порядку Мусхафа (1–114)",
      "2. traditional order (1 to 114)": "2. По порядку Мусхафа (1–114)",
      "2. orden tradicional (1 a 114)": "2. По порядку Мусхафа (1–114)",
      "⭐ 3. versets des miracles scientifiques": "3. ⭐ Чудеса Корана",
      "3. ⭐ miracles du coran": "3. ⭐ Чудеса Корана",
      "3. ⭐ les miracles du coran": "3. ⭐ Чудеса Корана",
      "les miracles du coran": "Чудеса Корана",
      "miracles du coran": "Чудеса Корана",
      "3. ⭐ miracles of the quran": "3. ⭐ Чудеса Корана",
      "miracles of the quran": "Чудеса Корана",
      "3. ⭐ milagros del corán": "3. ⭐ Чудеса Корана",
      "milagros del corán": "Чудеса Корана",
      "mecquoise": "МЕККАНСКАЯ",
      "meccan": "МЕККАНСКАЯ",
      "mequí": "МЕККАНСКАЯ",
      "médinoise": "МЕДИНСКАЯ",
      "medinan": "МЕДИНСКАЯ",
      "medinense": "МЕДИНСКАЯ"
    }
  };

  var TEXTES_INTRO_ACCUEIL = {
    de: {
      mecq: "Offenbart zu Beginn der Prophetie (vor der Hidschra), als die Gläubigen in Mekka noch wenige waren: begründet die reine Einheit Allahs (Tawhid), die Beweise des Glaubens, das Jüngste Gericht und die Geschichten der Propheten.",
      med: "Offenbart nach der Hidschra, als die Muslime zahlreich wurden, vereint in Medina, siegreich in den großen Schlachten (wie Badr) bis zur Eroberung Mekkas: regelt die Gottesdienste, die sozialen Gesetze und die Gerechtigkeit."
    },
    it: {
      mecq: "Rivelata all'inizio della profezia (prima dell'Egira), quando i credenti erano ancora pochi alla Mecca: fonda la pura Unicità di Allah (Tawhid), le prove della fede, il Giudizio Finale e la storia dei Profeti.",
      med: "Rivelata dopo l'Egira, quando i musulmani divennero numerosi, uniti a Medina, vittoriosi nelle grandi battaglie (come Badr) fino alla conquista della Mecca: dettaglia le adorazioni, le leggi sociali e la giustizia."
    },
    id: {
      mecq: "Diturunkan pada awal kenabian (sebelum Hijrah), ketika kaum mukminin masih sedikit di Mekkah: menegakkan kemurnian Tauhid kepada Allah, bukti-bukti keimanan, Hari Kiamat, dan kisah para Nabi.",
      med: "Diturunkan setelah Hijrah, ketika umat Islam telah banyak dan bersatu di Madinah, menang dalam pertempuran besar (seperti Badar) hingga penaklukan Mekkah: merinci ibadah, hukum sosial, dan keadilan."
    },
    ru: {
      mecq: "Ниспослана в начале пророчества (до Хиджры), когда верующих в Мекке было ещё мало: утверждает чистое Единобожие Аллаха (Таухид), доказательства веры, Судный день и истории Пророков.",
      med: "Ниспослана после Хиджры, когда мусульмане стали многочисленными и объединились в Медине, одержав победу в великих битвах (как при Бадре) вплоть до открытия Мекки: разъясняет поклонение, общественные законы и справедливость."
    }
  };

  function trouverBoiteTafsirBas() {
    var els = document.querySelectorAll("div, p, span, h3, h4");
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.children.length > 0) continue;
      var t = (el.textContent || "").trim().toUpperCase();
      if (t.indexOf("TAFSIR") !== -1 || t.indexOf("ТАФСИР") !== -1 || t.indexOf("تفسير") !== -1) {
        return el.parentElement;
      }
    }
    return null;
  }

  function appliquerInterfaceEtContenuExt() {
    var codeL = langExtActive;
    if (!LANGUES_EXT_SUPPORTEES[codeL] || !document.body) return;

    var vk = obtenirCleVerset();
    var parts = vk ? vk.split(":") : [];
    var numS = parts.length === 2 ? Number(parts[0]) : 0;
    var numV = parts.length === 2 ? Number(parts[1]) : 0;

    var cleChap = codeL + "_chap_" + numS;
    if (numS && !cacheChapitresExt[cleChap]) {
      chargerChapitreOfficielExt(codeL, numS);
    }
    if (numS && numV && QURANENC_EXT_KEYS[codeL]) {
      var cleTafQ = codeL + "_" + numS;
      if (!cacheTafsirQenc[cleTafQ]) {
        chargerTafsirOfficielExt(codeL, numS);
      } else {
        var tafOff = cacheTafsirQenc[cleTafQ][String(numV)];
        var mExplQ = document.getElementById("mainExplanationEl");
        if (tafOff && mExplQ) {
          var tafPropre = String(tafOff).replace(/&#39;/g, "'").replace(/&quot;/g, '"').replace(/&amp;/g, '&');
          mExplQ.setAttribute("data-qenc-official", codeL);
          if (mExplQ.textContent !== tafPropre) mExplQ.textContent = tafPropre;
        }
      }
    }
    var texteOfficielVerset = (numS && cacheChapitresExt[cleChap]) ? cacheChapitresExt[cleChap][vk] : null;
    var dicoUi = DICO_UI_PAR_LANG[codeL];
    var noms114 = NOMS_114_ACCUEIL[codeL] || {};
    var introTxt = TEXTES_INTRO_ACCUEIL[codeL];

    var placeholders = {
      de: "Suche nach einer Sure oder einem Vers (z.B. 2:255, 30:1, Al-Kahf...)",
      it: "Cerca una Sura o un versetto (es. 2:255, 30:1, Al-Kahf...)",
      id: "Cari Surah atau ayat (misal: 2:255, 30:1, Al-Kahf...)",
      ru: "Поиск суры или аята (например: 2:255, 30:1, Аль-Кахф...)"
    };
    var inputs = document.querySelectorAll("input[type='text'], input[type='search'], input:not([type])");
    for (var inp = 0; inp < inputs.length; inp++) {
      inputs[inp].setAttribute("placeholder", placeholders[codeL]);
    }

    var cartesAccueil = document.querySelectorAll("a[href*='sourate-']");
    for (var ca = 0; ca < cartesAccueil.length; ca++) {
      var lienCarte = cartesAccueil[ca];
      if (lienCarte.closest("#khatmPlannerWidgetV77")) continue;
      var mHref = (lienCarte.getAttribute("href") || "").match(/sourate-(\d+)/i);
      if (mHref) {
        var sId = Number(mHref[1]);
        if (noms114[sId]) {
          var titresEl = lienCarte.querySelectorAll("h2, h3, h4, div, span");
          for (var te = 0; te < titresEl.length; te++) {
            var candT = titresEl[te];
            if (candT.children.length === 0) {
              var origT = (candT.__origTitreV77 || candT.textContent || "").trim();
              if (origT.indexOf("(") !== -1 && origT.indexOf(")") !== -1 && origT.indexOf("Miracle") === -1 && origT.indexOf("Wunder") === -1 && origT.indexOf("Milagro") === -1) {
                if (!candT.__origTitreV77) candT.__origTitreV77 = origT;
                if (candT.firstChild && candT.firstChild.nodeType === 3) {
                  modifierNoeudTexteSeul(candT.firstChild, noms114[sId]);
                }
                break;
              }
            }
          }
        }
      }
    }

    var conteneurArabe = document.querySelector("#arabicVerse, .arabic-glow-verse");
    var rectArabe = conteneurArabe ? conteneurArabe.getBoundingClientRect() : null;
    var boiteTafsir = trouverBoiteTafsirBas();
    var versetHautDejaRemplace = false;

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      var pEl = node.parentElement;
      if (!pEl) continue;
      var tag = pEl.tagName;
      if (tag === "SCRIPT" || tag === "STYLE") continue;
      if (pEl.closest(".wbw-card-unit") || pEl.id === "wbwSensLectureBanner" || pEl.closest(".notranslate") || pEl.closest("#khatmPlannerWidgetV77") || pEl.closest("#asbabNuzulContainer") || (QURANENC_EXT_KEYS[codeL] && pEl.closest("#mainExplanationEl"))) continue;

      var val = (node.__origExtV77 !== undefined ? node.__origExtV77 : node.nodeValue || "").replace(/\u00A0/g, " ").trim();
      if (!val || /[\u0600-\u06FF]/.test(val)) continue;
      var valLower = val.toLowerCase();

      if (dicoUi[valLower]) {
        modifierNoeudTexteSeul(node, dicoUi[valLower]);
        continue;
      }

      if (introTxt && (valLower.indexOf("tawhid") !== -1 || valLower.indexOf("hégire") !== -1 || valLower.indexOf("hijrah") !== -1)) {
        if (valLower.indexOf("tawhid") !== -1) {
          modifierNoeudTexteSeul(node, introTxt.mecq);
        } else {
          modifierNoeudTexteSeul(node, introTxt.med);
        }
        pEl.classList.add("panneau-opaque-v77");
        continue;
      }

      var matchVersetsCourt = val.match(/^(\d+)\s*(?:v\.|a\.|versets|verses|aleyas)$/i);
      if (matchVersetsCourt) {
        var nbV = matchVersetsCourt[1];
        var unitV = { de: nbV + " Verse", it: nbV + " versetti", id: nbV + " ayat", ru: nbV + " аятов" }[codeL];
        modifierNoeudTexteSeul(node, unitV);
        continue;
      }

      if (valLower.indexOf("safari") !== -1 || valLower.indexOf("android") !== -1 || valLower.indexOf("iphone") !== -1) {
        var txtPwa = {
          de: "📲 App auf Ihrem Telefon installieren (iPhone / Android)",
          it: "📲 Installa l'App sul tuo telefono (iPhone / Android)",
          id: "📲 Pasang Aplikasi di ponsel Anda (iPhone / Android)",
          ru: "📲 Установить приложение на телефон (iPhone / Android)"
        }[codeL];
        modifierNoeudTexteSeul(node, txtPwa);
        continue;
      }

      if (/(?:Verset|Verse|Aleya)\s+\d+\s*\/\s*\d+/i.test(val)) {
        var mapMotVers = { de: "Vers", it: "Versetto", id: "Ayat", ru: "Аят" };
        var mapMotMir = { de: "Wunder", it: "Miracolo", id: "Mukjizat", ru: "Чудо" };
        modifierNoeudTexteSeul(node, val.replace(/Verset|Verse|Aleya/gi, mapMotVers[codeL]).replace(/Miracle/gi, mapMotMir[codeL]));
        continue;
      }

      var mRev = val.match(/^(\d+)e\s+Sourate\s+révélée\s+\(n°(\d+)\)$/i);
      if (mRev) {
        var fmtRev = {
          de: "Offenbarung Nr. " + mRev[1] + " (Sure Nr. " + mRev[2] + ")",
          it: mRev[1] + "ª Sura rivelata (n°" + mRev[2] + ")",
          id: "Wahyu ke-" + mRev[1] + " (Surah ke-" + mRev[2] + ")",
          ru: mRev[1] + "-я по ниспосланию (Сура №" + mRev[2] + ")"
        }[codeL];
        if (fmtRev) { modifierNoeudTexteSeul(node, fmtRev); continue; }
      }
      var mMirBadge = val.match(/(?:Miracle|Milagro)\s*[:\(]\s*(?:V\.?|A\.?|Verset|Verse)\s*(\d+)\)?/i);
      if (mMirBadge) {
        var vNumMir = mMirBadge[1];
        var txtMir = {
          de: "⭐ WUNDER (VERS " + vNumMir + ")",
          it: "⭐ MIRACOLO (V. " + vNumMir + ")",
          id: "⭐ MUKJIZAT (AYAT " + vNumMir + ")",
          ru: "⭐ ЧУДО (АЯТ " + vNumMir + ")"
        }[codeL];
        modifierNoeudTexteSeul(node, txtMir);
        continue;
      }

      if ((val.indexOf("Sourate ") === 0 || val.indexOf("Surah ") === 0 || val.indexOf("Sure ") === 0 || val.indexOf("Sura ") === 0) && (val.indexOf(" — Verset ") !== -1 || val.indexOf(" — Verse ") !== -1 || val.indexOf(" — Aleya ") !== -1)) {
        var prefS = { de: "Sure ", it: "Sura ", id: "Surah ", ru: "Сура " }[codeL];
        var prefV = { de: " — Vers ", it: " — Versetto ", id: " — Ayat ", ru: " — Аят " }[codeL];
        if (numS && noms114[numS]) {
          modifierNoeudTexteSeul(node, prefS + noms114[numS] + prefV + numV);
        } else {
          modifierNoeudTexteSeul(node, val.replace(/^Sourate |^Surah |^Sura /, prefS).replace(/ — Verset | — Verse | — Aleya /, prefV));
        }
        continue;
      }

      var rectP = pEl.getBoundingClientRect();
      var estDansTafsir = boiteTafsir && boiteTafsir.contains(pEl);
      if (
        !estDansTafsir &&
        !versetHautDejaRemplace &&
        numV &&
        rectArabe &&
        rectP.top >= rectArabe.top &&
        rectP.top <= rectArabe.bottom + 180 &&
        new RegExp("^" + numV + "\\s*[\\.-]\\s+").test(val)
      ) {
        versetHautDejaRemplace = true;
        if (texteOfficielVerset) {
          modifierNoeudTexteSeul(node, numV + ". " + texteOfficielVerset);
        } else {
          traduireNoeudVersExtAsync(node, val, codeL);
        }
        continue;
      }

      var estSousVerset = (estDansTafsir || (rectArabe && rectP.top > rectArabe.bottom + 75)) && val.length >= 3;
      if (estSousVerset) {
        if (
          val.indexOf("Traduction originale") === -1 &&
          val.indexOf("Deutsche Übersetzung") === -1 &&
          val.indexOf("Traduzione italiana") === -1 &&
          val.indexOf("Terjemahan Kementerian") === -1 &&
          val.indexOf("Смысловой перевод") === -1 &&
          val.indexOf("Translation by Saheeh") === -1 &&
          val.indexOf("Traducción de Sheikh Isa García") === -1 &&
          val.indexOf("TAFSIR") === -1
        ) {
          traduireNoeudVersExtAsync(node, val, codeL);
        }
      }
    }
  }

  function corrigerCoquillesNativesEtTafsir() {
    var lang = obtenirLangueActive();
    var pEls = document.querySelectorAll("p, button, strong, b, span");
    for (var i = 0; i < pEls.length; i++) {
      var el = pEls[i];
      if (el.children.length > 0 || el.closest("#khatmPlannerWidgetV77")) continue;
      var t = el.textContent || "";
      if (t.indexOf("y le temen") !== -1) {
        el.textContent = t.replace("y le temen", "y le temen");
      }
      if ((lang === "es" || lang === "it") && t.trim() === "⏸ Pause") {
        el.textContent = "⏸ Pausa";
      }
      if (/^\d+\s*\.\s+(?:Le Livre par excellence|This is the Qur'an|El Libro por excelencia|Das Buch schlechthin|Il Libro per eccellenza|Kitab yang paling|Лучшей книгой)/i.test(t.trim())) {
        el.textContent = t.trim().replace(/^\d+\s*\.\s+/, "");
      }
    }
  }

  var suiviEstActif = true;

  function assurerBoutonSuiviVisible() {
suiviEstActif = true;
window.__wbwSuiviBoutonActif = true;
var ids = ['btnToggleSuivi', 'btnSuiviUniverselV77'];
for (var i = 0; i < ids.length; i++) { var el = document.getElementById(ids[i]); if (el) el.remove(); }
var rx = /^(?:\u2728\s*)?(?:Suivi|Follow|Seguimiento|Verfolgung|Seguito|Ikuti(?:\s+Bacaan)?|\u0421\u043B\u0435\u0436\u0435\u043D\u0438\u0435|\u0627\u0644\u0645\u062A\u0627\u0628\u0639\u0629|\u062A\u062A\u0628\u0639)$/i;
var btns = document.querySelectorAll('button, .btn, span[role="button"]');
for (var j = 0; j < btns.length; j++) {
var b = btns[j], t = (b.textContent || '').trim();
if (b.id === 'btnToggleSuivi' || b.id === 'btnSuiviUniverselV77' || rx.test(t)) {
b.style.setProperty('display', 'none', 'important');
b.remove();
}
}
}

  var astresDejaVerrouilles = false;
  function reparerSoleilEtLuneEnOrbite() { /* NO_ASTRE_SCAN */ return;
    if (astresDejaVerrouilles && document.querySelector(".astre-soleil-pur-v77") && document.querySelector(".astre-lune-pure-v77")) {
      return;
    }

    var tousDivs = document.querySelectorAll("div, span, canvas");
    var spheresTrouvees = [];

    for (var i = 0; i < tousDivs.length; i++) {
      var el = tousDivs[i];
      var idCls = ((el.id || "") + " " + (el.className && typeof el.className === "string" ? el.className : "")).toLowerCase();

      var estNommeSun = idCls.indexOf("sun") !== -1 || idCls.indexOf("soleil") !== -1 || el.getAttribute("data-astre-role") === "sun";
      var estNommeMoon = idCls.indexOf("moon") !== -1 || idCls.indexOf("lune") !== -1 || el.getAttribute("data-astre-role") === "moon";

      var r = el.getBoundingClientRect();
      var estRondVide =
        r.width >= 55 &&
        r.width <= 320 &&
        Math.abs(r.width - r.height) <= 10 &&
        (el.textContent || "").trim() === "" &&
        !el.querySelector("button, input, select, p, a, img");

      if (estNommeSun || estNommeMoon || estRondVide) {
        var st = window.getComputedStyle(el);
        var br = st.borderRadius || "";
        if (estNommeSun || estNommeMoon || br.indexOf("50%") !== -1 || parseFloat(br) >= r.width * 0.4) {
          var styleStr = ((el.getAttribute("style") || "") + " " + (st.boxShadow || "") + " " + (st.backgroundImage || "") + " " + (st.backgroundColor || "")).toLowerCase();
          var aCouleurSoleil =
            styleStr.indexOf("250, 204, 21") !== -1 || styleStr.indexOf("245, 158, 11") !== -1 ||
            styleStr.indexOf("253, 224, 71") !== -1 || styleStr.indexOf("234, 88, 12") !== -1 ||
            styleStr.indexOf("255, 215") !== -1 || styleStr.indexOf("255, 180") !== -1 ||
            styleStr.indexOf("facc15") !== -1 || styleStr.indexOf("fde047") !== -1 ||
            styleStr.indexOf("f59e0b") !== -1 || styleStr.indexOf("0, 210, 255") !== -1 ||
            styleStr.indexOf("56, 189, 248") !== -1;

          spheresTrouvees.push({
            el: el, cx: r.left + r.width / 2, cy: r.top + r.height / 2, w: r.width,
            isSun: estNommeSun || (!estNommeMoon && aCouleurSoleil), isMoon: estNommeMoon
          });
        }
      }
    }

    var astresPrincipaux = [];
    for (var j = 0; j < spheresTrouvees.length; j++) {
      var s = spheresTrouvees[j];
      var doublonSuperpose = false;
      for (var k = 0; k < astresPrincipaux.length; k++) {
        var p = astresPrincipaux[k];
        if (Math.hypot(s.cx - p.cx, s.cy - p.cy) < 48) {
          doublonSuperpose = true;
          s.el.style.setProperty("display", "none", "important");
          break;
        }
      }
      if (!doublonSuperpose) astresPrincipaux.push(s);
    }

    var soleilDejaTrouve = false;
    for (var m = 0; m < astresPrincipaux.length; m++) {
      if (astresPrincipaux[m].isSun) soleilDejaTrouve = true;
    }

    for (var n = 0; n < astresPrincipaux.length; n++) {
      var astre = astresPrincipaux[n];
      var node = astre.el;
      if (node.children && node.children.length > 0) node.innerHTML = "";

      var role = node.getAttribute("data-astre-role");
      if (!role) {
        if (astre.isSun || (!soleilDejaTrouve && !astre.isMoon && n === 0)) {
          role = "sun";
          soleilDejaTrouve = true;
        } else {
          role = "moon";
        }
        node.setAttribute("data-astre-role", role);
      }

      if (role === "sun") {
        node.classList.remove("astre-lune-pure-v77");
        node.classList.add("astre-soleil-pur-v77");
      } else {
        node.classList.remove("astre-soleil-pur-v77");
        node.classList.add("astre-lune-pure-v77");
      }
    }
    if (astresPrincipaux.length >= 2) {
      astresDejaVerrouilles = true;
    }
  }

  function retirerRecitateurMaher() {
    var imgs = document.querySelectorAll("img");
    for (var im = 0; im < imgs.length; im++) {
      var src = (imgs[im].getAttribute("src") || "").toLowerCase();
      imgs[im].setAttribute("loading", "lazy");
      if (src.indexOf("maher") !== -1 || src.indexOf("muaiqly") !== -1) {
        var row = imgs[im].parentElement;
        if (row && row.getBoundingClientRect().height < 110) {
          row.classList.add("maher-supprime-v77");
          if (row.parentNode) row.parentNode.removeChild(row);
        }
      }
    }
  }

  function obtenirLangueActive() {
    if (langExtActive && LANGUES_EXT_SUPPORTEES[langExtActive]) return langExtActive;

    var btnDeRef = document.getElementById("btnLangDeV77");
    if (btnDeRef && btnDeRef.parentElement) {
      var ch = btnDeRef.parentElement.children;
      for (var i = 0; i < ch.length; i++) {
        if (ch[i].classList.contains("active")) {
          var t = (ch[i].textContent || "").toUpperCase();
          if (t.indexOf("EN") !== -1) return "en";
          if (t.indexOf("ES") !== -1) return "es";
          if (t.indexOf("AR") !== -1) return "ar";
          if (t.indexOf("FR") !== -1) return "fr";
        }
      }
    }

    var bodyTxt = document.body ? document.body.innerText : "";
    if (bodyTxt.indexOf("Escuchar aleya") !== -1 || bodyTxt.indexOf("EXPLICACIÓN DE LA ALEYA") !== -1 || bodyTxt.indexOf("EL NOBLE CORÁN") !== -1 || bodyTxt.indexOf("¿Qué es una Sura") !== -1) return "es";
    if (bodyTxt.indexOf("Listen to verse") !== -1 || bodyTxt.indexOf("VERSE EXPLANATION") !== -1 || bodyTxt.indexOf("THE NOBLE QURAN") !== -1 || bodyTxt.indexOf("What is a Meccan") !== -1) return "en";
    if (bodyTxt.indexOf("استمع للآية") !== -1 || bodyTxt.indexOf("تفسير الآية") !== -1 || bodyTxt.indexOf("ترتيب النزول") !== -1 || bodyTxt.indexOf("ما هي السورة المكية") !== -1) return "ar";
    return "fr";
  }

  function mettreAJourMentionsTraducteurEtExegese() {
    var lang = obtenirLangueActive();
    var textesBas = {
      fr: "Traduction originale de Muhammad Hamidullah (1977) • Exégèse (Tafsir) Al-Mukhtasar & Ibn Kathir",
      en: "Translation by Saheeh International • Exegesis (Tafsir) Al-Mukhtasar & Ibn Kathir",
      es: "Traducción de Sheikh Isa García • Exégesis (Tafsir) Al-Mukhtasar & Ibn Kathir",
      de: "Deutsche Übersetzung von Frank Bubenheim & Nadeem Elyas • Exegese (Tafsir) Al-Mukhtasar & Ibn Kathir",
      it: "Traduzione italiana di Hamza Roberto Piccardo • Esegesi (Tafsir) Al-Mukhtasar & Ibn Kathir",
      id: "Terjemahan Kementerian Agama RI (Kemenag) • Tafsir Al-Mukhtasar & Ibnu Katsir",
      ru: "Смысловой перевод Эльмира Кулиева • Тафсир аль-Мухтасар и Ибн Касир",
      ar: "النص القرآني بالرسم العثماني • التفسير المختصر وتفسير ابن كثير وأسباب النزول"
    };
    var textesHaut = {
      fr: "Traduction Muhammad Hamidullah (1977) & Exégèse",
      en: "Saheeh International & Exegesis",
      es: "Traducción Sheikh Isa García y Exégesis",
      de: "Übersetzung Bubenheim & Elyas & Exegese (Tafsir)",
      it: "Traduzione Hamza Roberto Piccardo & Esegesi (Tafsir)",
      id: "Terjemahan Kemenag RI & Tafsir Al-Mukhtasar",
      ru: "Перевод Э. Кулиева и Тафсир аль-Мухтасар",
      ar: "التفسير المختصر وتفسير ابن كثير وأسباب النزول"
    };

    var srcEl = document.getElementById("sourcesLineEl");
    if (srcEl && textesBas[lang]) {
      if (srcEl.textContent !== textesBas[lang]) {
        srcEl.textContent = textesBas[lang];
      }
      srcEl.style.setProperty("direction", lang === "ar" ? "rtl" : "ltr", "important");
    }

    var subEl = document.getElementById("subHeaderInfoEl");
    if (subEl && textesHaut[lang]) {
      var estMec = window.SOURATE_DATA
        ? (window.SOURATE_DATA.typeSourateClasse === "mecquoise")
        : /mecqu|mecc|makk|мекк|مكية/i.test(subEl.textContent || "");
      var mapLieu = {
        fr: estMec ? "Sourate Mecquoise (La Mecque)" : "Sourate Médinoise (Médine)",
        en: estMec ? "Meccan Surah (Makkah)" : "Medinan Surah (Madinah)",
        es: estMec ? "Sura Mequí (La Meca)" : "Sura Medinense (Medina)",
        ar: estMec ? "سورة مكية (مكة المكرمة)" : "سورة مدنية (المدينة المنورة)",
        de: estMec ? "Mekkanische Sure (Mekka)" : "Medinensische Sure (Medina)",
        it: estMec ? "Sura Meccana (La Mecca)" : "Sura Medinese (Medina)",
        id: estMec ? "Surah Makkiyah (Mekkah)" : "Surah Madaniyah (Madinah)",
        ru: estMec ? "Мекканская сура (Мекка)" : "Мединская сура (Медина)"
      };
      var nvSub = (mapLieu[lang] || "") + " • " + textesHaut[lang];
      if (subEl.textContent !== nvSub) subEl.textContent = nvSub;
    }
  }

  var DICO_MULTILINGUE = {
    fr: {
      "الم": "Alif, Lam, Mim", "ن": "Nun", "ق": "Qaf", "ص": "Sad", "يس": "Ya-Sin", "طه": "Ta-Ha",
      "ذلك": "Ce (C'est)", "الكتاب": "le Livre", "لا": "ne...pas / point de", "ريب": "doute", "فيه": "en lui", "هدى": "un guide", "للمتقين": "pour les pieux",
      "ختم": "a scellé", "الله": "Allah", "على": "sur", "قلوبهم": "leurs cœurs", "وعلى": "et sur", "سمعهم": "leur ouïe", "وأبصارهم": "et sur leurs regards", "أبصارهم": "leurs regards", "غشاوة": "un voile", "غشوة": "un voile", "ولهم": "et pour eux", "عذاب": "un châtiment", "عظيم": "immense",
      "والقلم": "Par la plume", "يسطرون": "ils écrivent !", "أنت": "toi", "بنعمة": "par la grâce de", "ربك": "ton Seigneur", "بمجنون": "un possédé"
    },
    de: {
      "الم": "Alif, Lam, Mim", "ن": "Nun", "ق": "Qaf", "ص": "Sad", "يس": "Ya-Sin", "طه": "Ta-Ha",
      "ذلك": "Dieses (Das ist)", "الكتاب": "das Buch", "لا": "kein", "ريب": "Zweifel", "فيه": "darin", "هدى": "eine Rechtleitung", "للمتقين": "für die Gottesfürchtigen",
      "ختم": "Versiegelt hat", "الله": "Allah", "على": "auf", "قلوبهم": "ihre Herzen", "وعلى": "und auf", "سمعهم": "ihr Gehör", "أبصارهم": "ihre Blicke", "غشاوة": "eine Hülle", "غشوة": "eine Hülle", "ولهم": "und für sie", "عذاب": "eine Strafe", "عظيم": "gewaltige",
      "والقلم": "Beim Schreibrohr", "يسطرون": "sie niederschreiben!"
    },
    it: {
      "الم": "Alif, Lam, Mim", "ن": "Nun", "ق": "Qaf", "ص": "Sad", "يس": "Ya-Sin", "طه": "Ta-Ha",
      "ذلك": "Questo (è)", "الكتاب": "il Libro", "لا": "non c'è", "ريب": "dubbio", "فيه": "in esso", "هدى": "una guida", "للمتقين": "per i timorati",
      "ختم": "Ha suggellato", "الله": "Allah", "على": "sui", "قلوبهم": "loro cuori", "وعلى": "e sul", "سمعهم": "loro udito", "أبصارهم": "loro sguardi", "غشاوة": "un velo", "غشوة": "un velo", "ولهم": "e per loro", "عذاب": "un castigo", "عظيم": "immenso",
      "والقلم": "Per il calamo", "يسطرون": "scrivono!"
    },
    id: {
      "الم": "Alif Lam Mim", "ن": "Nun", "ق": "Qaf", "ص": "Sad", "يس": "Ya-Sin", "طه": "Ta-Ha",
      "ذلك": "Kitab (ini)", "الكتاب": "Al-Kitab", "لا": "tidak ada", "ريب": "keraguan", "فيه": "padanya", "هدى": "petunjuk", "للمتقين": "bagi orang-orang bertakwa",
      "ختم": "telah mengunci", "الله": "Allah", "على": "atas", "قلوبهم": "hati mereka", "وعلى": "dan atas", "سمعهم": "pendengaran mereka", "أبصارهم": "penglihatan mereka", "غشاوة": "penutup", "غشوة": "penutup", "ولهم": "dan bagi mereka", "عذاب": "azab", "عظيم": "yang besar",
      "والقلم": "Demi pena", "وما": "dan apa yang", "يسطرون": "mereka tuliskan"
    },
    ru: {
      "الم": "Алиф, Лам, Мим", "ن": "Нун", "ق": "Каф", "ص": "Сад", "يس": "Йа Син", "طه": "Та Ха",
      "ذلك": "Это", "الكتاب": "Писание (Книга)", "لا": "нет", "ريب": "сомнения", "فيه": "в нём", "هدى": "верное руководство", "للمتقين": "для богобоязненных",
      "ختم": "Запечатал", "الله": "Аллах", "على": "на", "قلوبهم": "их сердца", "وعلى": "и на", "سمعهم": "их слух", "أبصارهم": "их взорах", "غشاوة": "пелена (завеса)", "غشوة": "пелена (завеса)", "ولهم": "и для них", "عذاب": "наказание", "عظيم": "великое",
      "والقلم": "Клянусь письменной тростью", "وما": "и тем, что", "يسطرون": "они пишут!"
    },
    es: {
      "الم": "Alif, Lam, Mim", "ن": "Nun", "ق": "Qaf", "ص": "Sad", "يس": "Ya-Sin",
      "ذلك": "Ese (Este es)", "الكتاب": "el Libro", "لا": "no hay", "ريب": "duda", "فيه": "en él", "هدى": "una guía", "للمتقين": "para los piadosos",
      "ختم": "ha sellado", "الله": "Allah (Dios)", "على": "sobre", "قلوبهم": "sus corazones", "وعلى": "y sobre", "سمعهم": "su oído", "وأبصارهم": "y sus miradas", "أبصارهم": "sus miradas (ojos)", "غشاوة": "un velo", "غشوة": "un velo", "ولهم": "y para ellos", "عذاب": "un castigo", "عظيم": "inmenso"
    }
  };

  var cacheVersetMotsExact = {};
  var requetesVersetEnCours = {};
  var sensGrilleRtl = true;

  try {
    try { localStorage.removeItem("cache_wbw_exact_v64"); localStorage.removeItem("cache_wbw_exact_v65"); localStorage.removeItem("cache_wbw_exact_v125"); } catch (e) {}
    var sauv = localStorage.getItem("cache_wbw_exact_v125");
    if (sauv) cacheVersetMotsExact = JSON.parse(sauv);
  } catch (e) {}

  function normaliserArabeCle(str) {
    if (!str) return "";
    return str
      .replace(/[\u06D6-\u06ED\u064B-\u065F\u0670\u0640\u0653\u0654\u0655]/g, "")
      .replace(/[إأآٱ]/g, "ا")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/ة/g, "ه")
      .replace(/ى/g, "ي")
      .replace(/\s+/g, "")
      .trim();
  }

  function chercherDansDicoCertifie(motAr, lang) {
    var cle = normaliserArabeCle(motAr);
    if (!cle) return "";

    if (cle === "من") {
      var aKasra = motAr.indexOf("\u0650") !== -1;
      if (lang === "fr") return aKasra ? "de / avant" : "qui (quiconque)";
      if (lang === "de") return aKasra ? "von / vor" : "wer (jemand)";
      if (lang === "it") return aKasra ? "da / prima" : "chi (colui che)";
      if (lang === "id") return aKasra ? "dari / sebelum" : "siapa (orang yang)";
      if (lang === "ru") return aKasra ? "из / от" : "кто (тот, кто)";
      if (lang === "es") return aKasra ? "de / antes" : "quien";
    }

    var dico = DICO_MULTILINGUE[lang];
    if (!dico) return "";
    for (var k in dico) {
      if (normaliserArabeCle(k) === cle) return dico[k];
    }
    return "";
  }

  function chargerVraiMotAMotVerset(vk, lang) {if (!vk) return;
    var __tlE1 = (typeof window.__getCtTrueLang === 'function' ? String(window.__getCtTrueLang() || '').toLowerCase() : '');
    if (/^(fr|en|es|de|it|id|ru|ar)$/.test(__tlE1)) lang = __tlE1;
    var cleCache = vk + "_" + lang;
    if (cacheVersetMotsExact[cleCache] || requetesVersetEnCours[cleCache]) return;
    requetesVersetEnCours[cleCache] = true;

    var urlQdc = "https://api.quran.com/api/v4/verses/by_key/" + vk + "?language=en&words=true&word_fields=text_uthmani,translation";
    fetch(urlQdc)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data || !data.verse || !data.verse.words) return;
        var motsQdc = [];
        for (var i = 0; i < data.verse.words.length; i++) {
          var w = data.verse.words[i];
          if (w.char_type_name === "word") {
            var arTxt = w.text_uthmani || "";
            var trTxt = w.translation && w.translation.text ? w.translation.text : "";
            motsQdc.push({ ar: arTxt, en: trTxt, tr: trTxt });
          }
        }

        if (lang === "en" || lang === "ar") {
          cacheVersetMotsExact[cleCache] = motsQdc;
          try { localStorage.setItem("cache_wbw_exact_v125", JSON.stringify(cacheVersetMotsExact)); } catch (e) {}
          appliquerVraiMotAMotSurDOM();
          return;
        }

        function lancerFallbackAncienWbw() {
        var aTraduireIdx = [];
        var aTraduireTextes = [];
        for (var j = 0; j < motsQdc.length; j++) {
          var cert2 = chercherDansDicoCertifie(motsQdc[j].ar, lang);
          if (cert2) {
            motsQdc[j].tr = cert2;
          } else {
            var propreEn = motsQdc[j].en.replace(/[\(\)\[\]]/g, "").trim();
            if (lang === "fr" && propreEn) {
              var arNBatch = normaliserArabeCle(motsQdc[j].ar);
              propreEn = propreEn
                .replace(/\band\s+out\s+of\s+what\b/gi, "and from that which")
                .replace(/\bout\s+of\s+what\b/gi, "from that which")
                .replace(/\band\s+from\s+what\b/gi, "and from that which")
                .replace(/\bfrom\s+what\b/gi, "from that which");
              if (/^(و|ف|ل)?ي.+ون$/.test(arNBatch) && !/^(they|those|who|he|we|you|i|in|on|of|for|the|a|an|to|with)\b/i.test(propreEn)) {
                propreEn = /^and\s+/i.test(propreEn)
                  ? propreEn.replace(/^and\s+/i, "and they ")
                  : ("they " + propreEn);
              } else if (/^(و|ف|ل)?ت.+ون$/.test(arNBatch) && !/^(you|they|we|he|i|in|on|of|for|the|a|an|to|with)\b/i.test(propreEn)) {
                propreEn = /^and\s+/i.test(propreEn)
                  ? propreEn.replace(/^and\s+/i, "and you all ")
                  : ("you all " + propreEn);
              }
            }
            aTraduireIdx.push(j);
            aTraduireTextes.push(propreEn || motsQdc[j].ar);
          }
        }

        if (aTraduireTextes.length === 0) {
          cacheVersetMotsExact[cleCache] = motsQdc;
          try { localStorage.setItem("cache_wbw_exact_v125", JSON.stringify(cacheVersetMotsExact)); } catch (e) {}
          appliquerVraiMotAMotSurDOM();
          return;
        }

        var sep = String.fromCharCode(10);
        var blocTexte = aTraduireTextes.join(" " + sep + " ");
        var gtxUrl = "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=" + lang + "&dt=t&q=" + encodeURIComponent(blocTexte);
        fetch(gtxUrl)
          .then(function (r2) { return r2.json(); })
          .then(function (resGtx) {
            if (resGtx && resGtx[0]) {
              var texteCompletTraduit = "";
              for (var s = 0; s < resGtx[0].length; s++) {
                if (resGtx[0][s][0]) texteCompletTraduit += resGtx[0][s][0];
              }
              var lignes = texteCompletTraduit.split(sep);
              for (var k = 0; k < aTraduireIdx.length; k++) {
                var idxMot = aTraduireIdx[k];
                var trMot = lignes[k] ? lignes[k].trim() : "";
                if (trMot) motsQdc[idxMot].tr = trMot;
              }
            }
          })
          .catch(function () {})
          .finally(function () {
            cacheVersetMotsExact[cleCache] = motsQdc;
            try { localStorage.setItem("cache_wbw_exact_v125", JSON.stringify(cacheVersetMotsExact)); } catch (e) {}
            var __curE1 = (typeof window.__getCtTrueLang === 'function' ? String(window.__getCtTrueLang() || '').toLowerCase() : '');
            if (!__curE1 || __curE1 === lang) appliquerVraiMotAMotSurDOM();
          });
        }
        /* __WBW_FR_ENGINE1_V2__ */
        /* CT_WBW_LOCAL_4LANGS_E1_V53 */ if (/^(fr|de|it|id)$/.test(lang)) {
          var sN2 = String(vk).split(':')[0];
          var kLoc2 = lang + ':' + sN2;
          window.__cacheWbwLocalLang = window.__cacheWbwLocalLang || {};
          window.__promWbwLocalLang = window.__promWbwLocalLang || {};
          var pSt = Object.prototype.hasOwnProperty.call(window.__cacheWbwLocalLang, kLoc2)
            ? Promise.resolve(window.__cacheWbwLocalLang[kLoc2])
            : (window.__promWbwLocalLang[kLoc2] || (window.__promWbwLocalLang[kLoc2] = fetch('/assets/wbw-' + lang + '/' + encodeURIComponent(sN2) + '.json?v=4')
                .then(function(rs){ return rs.ok ? rs.json() : null; })
                .then(function(df){ window.__cacheWbwLocalLang[kLoc2] = (df && typeof df === 'object') ? df : null; return window.__cacheWbwLocalLang[kLoc2]; })
                .catch(function(){ window.__cacheWbwLocalLang[kLoc2] = null; return null; })));
          return pSt.then(function(dataFr){
            var arrFr = dataFr && dataFr[vk];
            if (Array.isArray(arrFr) && arrFr.length === motsQdc.length) {
              for (var fi = 0; fi < motsQdc.length; fi++) {
                var tf = String(arrFr[fi] || '').trim();
                if (tf) motsQdc[fi].tr = tf;
              }
              cacheVersetMotsExact[cleCache] = motsQdc;
              var __curLoc1 = (typeof window.__getCtTrueLang === 'function' ? String(window.__getCtTrueLang() || '').toLowerCase() : '');
              if (!__curLoc1 || __curLoc1 === lang) appliquerVraiMotAMotSurDOM();
              return;
            }
            return lancerFallbackAncienWbw();
          });
        }
        return lancerFallbackAncienWbw();
      })
      .catch(function () {})
      .finally(function () {
        requetesVersetEnCours[cleCache] = false;
      });
  }

  function obtenirCartesMotAMotVisibles() {
    var cartes = [];
    var c1 = document.querySelectorAll(".wbw-word-box, .wbw-card-v110, .wbw-card, .wbw-word, .wbw-item");
    for (var i = 0; i < c1.length; i++) {
      var r1 = c1[i].getBoundingClientRect();
      if (r1.width > 4 && r1.height > 4) {
        c1[i].classList.add("wbw-card-unit");
        cartes.push(c1[i]);
      }
    }
    if (cartes.length > 0) return cartes;

    var tousDivs = document.querySelectorAll("div");
    var candidats = [];
    for (var d = 0; d < tousDivs.length; d++) {
      var el = tousDivs[d];
      if (
        el.children && el.children.length >= 1 && el.children.length <= 3 &&
        el.children[0].tagName === "DIV" && el.children[el.children.length - 1].tagName === "DIV" &&
        !el.querySelector("button")
      ) {
        var r = el.getBoundingClientRect();
        if (r.width >= 10 && r.width <= 320 && r.height >= 18 && r.height <= 240) {
          var txt0 = (el.children[0].textContent || "").trim();
          if (/[\u0600-\u06FF]/.test(txt0) && txt0.length < 40) candidats.push(el);
        }
      }
    }

    for (var c = 0; c < candidats.length; c++) {
      var cand = candidats[c];
      var estEnfant = false;
      for (var p = 0; p < candidats.length; p++) {
        if (c !== p && candidats[p].contains(cand)) { estEnfant = true; break; }
      }
      if (!estEnfant) {
        cand.classList.add("wbw-card-unit");
        cartes.push(cand);
      } else {
        cand.classList.remove("wbw-card-unit");
        cand.removeAttribute("data-word-num");
      }
    }
    return cartes;
  }

  function appliquerVraiMotAMotSurDOM() { /* CT_WBW_STOP_DOM_V52 */ var __lg52 = (typeof window.__getCtTrueLang === 'function' ? window.__getCtTrueLang() : '').slice(0, 2).toLowerCase(); if (/^(de|it|id|ru)$/.test(__lg52)) return; setTimeout(function(){ if(window.__appliquerRubanColleWBW) window.__appliquerRubanColleWBW(); }, 0); 
    window.__obtenirCartesWBWOrig = obtenirCartesMotAMotVisibles; window.__obtenirCleVersetWBW = typeof obtenirCleVerset === "function" ? obtenirCleVerset : null; window.__rafraichirDomMotAMotOrig = typeof appliquerVraiMotAMotSurDOM === "function" ? appliquerVraiMotAMotSurDOM : null; var cartes = obtenirCartesMotAMotVisibles();
    var oldBanner = document.getElementById("wbwSensLectureBanner");
    if (cartes.length === 0) {
      if (oldBanner) oldBanner.style.display = "none";
      return;
    }

    var lang = obtenirLangueActive();
    var vk = obtenirCleVerset();
    var cleCache = vk + "_" + lang;

    if (lang !== "fr" && !cacheVersetMotsExact[cleCache]) chargerVraiMotAMotVerset(vk, lang);
    var listeExacte = cacheVersetMotsExact[cleCache];

    for (var i = 0; i < cartes.length; i++) {
      var c = cartes[i];
      c.setAttribute("data-word-num", String(i + 1));
      if (!c.children || c.children.length < 1) continue;
      var elAr = c.children[0];
      var elTr = c.children[c.children.length - 1];
      elAr.classList.remove("wbw-card-unit");
      elAr.removeAttribute("data-word-num");

      var txtAr = (elAr.textContent || "").trim();
      var cleCarteAr = normaliserArabeCle(txtAr);
      var tradFinale = chercherDansDicoCertifie(txtAr, lang);

      if (cleCarteAr === "وما" && (lang === "fr" || lang === "de" || lang === "it" || lang === "id" || lang === "ru")) {
        var estNeg = false;
        if (i + 1 < cartes.length && cartes[i + 1].children.length) {
          var suivAr = normaliserArabeCle(cartes[i + 1].children[0].textContent || "");
          if (suivAr === "هم" || suivAr === "يخدعون" || suivAr === "يشعرون" || suivAr === "يعلمون" || suivAr === "كانوا") {
            estNeg = true;
          }
        }
        if (lang === "de") tradFinale = estNeg ? "und sie (sind) nicht" : "und was";
        else if (lang === "it") tradFinale = estNeg ? "ed essi non (sono)" : "e ciò che";
        else if (lang === "id") tradFinale = estNeg ? "padahal mereka bukanlah" : "dan apa yang";
        else if (lang === "ru") tradFinale = estNeg ? "но они не" : "и тем, что";
        else tradFinale = estNeg ? "et ils ne" : "et ce qu'";
      }

      if (!tradFinale && listeExacte && listeExacte.length > 0) {
        if (listeExacte[i] && normaliserArabeCle(listeExacte[i].ar) === cleCarteAr) {
          tradFinale = listeExacte[i].tr;
        } else {
          for (var m = 0; m < listeExacte.length; m++) {
            if (normaliserArabeCle(listeExacte[m].ar) === cleCarteAr) {
              tradFinale = listeExacte[m].tr;
              break;
            }
          }
          if (!tradFinale && listeExacte[i]) tradFinale = listeExacte[i].tr;
        }
      }

      if (lang === "fr" || elTr.dataset.wbwManual === "1" || elTr.dataset.wbwTrOk) continue;
      if (tradFinale && !elTr.dataset.wbwTrOk && elTr.textContent !== tradFinale) {
        elTr.textContent = tradFinale;
        elTr.dataset.wbwBatchOk = lang;
      }
    }

    var grilleParente = cartes[0].parentElement;
    if (grilleParente) {
      grilleParente.style.setProperty("direction", sensGrilleRtl ? "rtl" : "ltr", "important");
      var totalW = cartes.length;
      var textesRtl = {
        fr: "⬅️ Sens de lecture : de droite à gauche (1 ➔ " + totalW + ") • Cliquer pour inverser",
        en: "⬅️ Reading order: Right to Left (1 ➔ " + totalW + ") • Click to reverse",
        es: "⬅️ Orden de lectura: de derecha a izquierda (1 ➔ " + totalW + ") • Clic para invertir",
        de: "⬅️ Leserichtung: von rechts nach links (1 ➔ " + totalW + ") • Klicken zum Umkehren",
        it: "⬅️ Ordine di lettura: da destra a sinistra (1 ➔ " + totalW + ") • Clicca per invertire",
        id: "⬅️ Arah baca: dari kanan ke kiri (1 ➔ " + totalW + ") • Klik untuk membalik",
        ru: "⬅️ Порядок чтения: справа налево (1 ➔ " + totalW + ") • Нажмите, чтобы изменить",
        ar: "⬅️ ترتيب القراءة: من اليمين إلى اليسار (1 ➔ " + totalW + ")"
      };
      var textesLtr = {
        fr: "➡️ Sens de lecture : de gauche à droite (1 ➔ " + totalW + ") • Cliquer pour inverser",
        en: "➡️ Reading order: Left to Right (1 ➔ " + totalW + ") • Click to reverse",
        es: "➡️ Orden de lectura: de izquierda a derecha (1 ➔ " + totalW + ") • Clic para invertir",
        de: "➡️ Leserichtung: von links nach rechts (1 ➔ " + totalW + ") • Klicken zum Umkehren",
        it: "➡️ Ordine di lettura: da sinistra a destra (1 ➔ " + totalW + ") • Clicca per invertire",
        id: "➡️ Arah baca: dari kiri ke kanan (1 ➔ " + totalW + ") • Klik untuk membalik",
        ru: "➡️ Порядок чтения: слева направо (1 ➔ " + totalW + ") • Нажмите, чтобы изменить",
        ar: "➡️ ترتيب القراءة: من اليسار إلى اليمين (1 ➔ " + totalW + ")"
      };
      var fleche = sensGrilleRtl ? (textesRtl[lang] || textesRtl.fr) : (textesLtr[lang] || textesLtr.fr);
      if (!oldBanner) {
        oldBanner = document.createElement("div");
        oldBanner.id = "wbwSensLectureBanner";
        oldBanner.addEventListener("click", function () {
          sensGrilleRtl = !sensGrilleRtl;
          appliquerVraiMotAMotSurDOM();
        });
        grilleParente.parentElement.insertBefore(oldBanner, grilleParente);
      }
      oldBanner.style.display = "block";
      if (oldBanner.textContent !== fleche) oldBanner.textContent = fleche;
    }
  }

  function masquerTraductionBasSiMotAMot() {
    var cartes = obtenirCartesMotAMotVisibles();
    if (cartes.length < 1) {
      var caches = document.querySelectorAll(".wbw-masquer-traduction-bas");
      for (var c = 0; c < caches.length; c++) caches[c].classList.remove("wbw-masquer-traduction-bas");
      return;
    }
    var premiereCarte = cartes[0];
    var grilleParente = premiereCarte.parentElement;
    var boiteVerset = grilleParente ? grilleParente.parentElement : null;
    if (!boiteVerset) return;

    var rectDerniereCarte = cartes[cartes.length - 1].getBoundingClientRect();
    var candidats = boiteVerset.querySelectorAll("p, div, h1, h2, h3, h4, span");
    for (var i = 0; i < candidats.length; i++) {
      var el = candidats[i];
      if (el.id === "wbwSensLectureBanner" || el === grilleParente || el.contains(premiereCarte) || grilleParente.contains(el)) continue;
      if (el.querySelector("button") || el.tagName === "BUTTON") continue;
      var txt = (el.textContent || "").trim();
      if (!txt || /[\u0600-\u06FF]/.test(txt)) continue;
      var r = el.getBoundingClientRect();
      if (r.top >= rectDerniereCarte.top + 10 || /^\d+\s*[\.-]/.test(txt)) {
        if (txt.indexOf("TAFSIR") === -1 && txt.indexOf("ТАФСИР") === -1 && txt.indexOf("ERKLÄRUNG") === -1 && txt.indexOf("SPIEGAZIONE") === -1 && txt.indexOf("PENJELASAN") === -1 && txt.indexOf("EXPLICATION") === -1 && txt.indexOf("Ghunnah") === -1) {
          el.classList.add("wbw-masquer-traduction-bas");
        }
      }
    }
  }

  var wbwScale = 1.0;
  function appliquerZoomMotAMot() {
    /* CT_TINY_TEXT_FIX_V1 */
    var sc = 1.0;
    try {
      var saved = parseFloat(localStorage.getItem('wbw_font_scale_v110') || '1.0');
      if (isFinite(saved) && saved >= 0.80 && saved <= 1.75) sc = saved;
    } catch (e) {}
    wbwScale = sc;
    var root = document.documentElement;
    var arRem = "calc(clamp(2.15rem, 3.6vw, 2.75rem) * " + sc.toFixed(2) + ")";
    var trRem = (0.92 * Math.pow(sc, 0.78)).toFixed(3) + "rem";
    var padV = Math.round(14 * Math.pow(sc, 0.75)) + "px";
    var padH = Math.round(18 * Math.pow(sc, 0.78)) + "px";
    var minW = Math.round(92 * sc) + "px";
    root.style.setProperty("--wbw-ar-size", arRem);
    root.style.setProperty("--wbw-tr-size", trRem);
    root.style.setProperty("--wbw-pad-v", padV);
    root.style.setProperty("--wbw-pad-h", padH);
    root.style.setProperty("--wbw-min-w", minW);
  }

  var MAP_NOMS_VERS_QDC = {
    dosari: [174, 97], dossari: [97], yasser: [174, 97],
    afasy: [7], alafasy: [7], mishary: [7],
    sudais: [3], soudais: [3],
    shuraim: [10], shuraym: [10],
    husary_muallim: [12],
    hussary: [6], husary: [6],
    abdulbaset: [2, 1], abdulbasit: [2, 1],
    minshawi: [9], minshawy: [9]
  };

  var cacheTimingVerset = {};
  var requetesEnCours = {};
  window.__lecteurAudioActuel = null;
  var rafId = null;
  var energiesMots = [];
  var bleusMots = [];
  var dernierVersetSuivi = "";

  function obtenirCleRecitateurSelectionne() {
    var exactMap = {
      "Yasser_Ad-Dussary_128kbps": "dosari",
      "Alafasy_128kbps": "alafasy",
      "Abdurrahmaan_As-Sudais_192kbps": "sudais",
      "Saood_ash-Shuraym_128kbps": "shuraym",
      "Husary_128kbps": "husary",
      "Husary_Muallim_128kbps": "husary_muallim",
      "Husary_128kbps_Mujawwad": null,
      "Minshawy_Murattal_128kbps": "minshawi",
      "Ali_Jaber_64kbps": null,
      "Muhammad_Ayyoub_128kbps": null,
      "Nasser_Alqatami_128kbps": null
    };
    var selMain = document.getElementById("reciterSelect");
    if (selMain && selMain.value && Object.prototype.hasOwnProperty.call(exactMap, selMain.value)) {
      return exactMap[selMain.value];
    }
    var selects = document.querySelectorAll("select");
    for (var i = 0; i < selects.length; i++) {
      var s = selects[i];
      if (s.classList.contains("khatm-reciter-select")) continue;
      if (s.options && s.selectedIndex >= 0) {
        var val = s.value || "";
        if (Object.prototype.hasOwnProperty.call(exactMap, val)) return exactMap[val];
        var txt = (val + " " + (s.options[s.selectedIndex].textContent || "")).toLowerCase();
        if (txt.indexOf("verset") === -1 && txt.indexOf("verse") === -1 && txt.indexOf("aleya") === -1 && txt.indexOf("vers ") === -1 && txt.indexOf("ayat") === -1 && txt.indexOf("аят") === -1) {
          if (txt.indexOf("mujawwad") !== -1) return null;
          if (txt.indexOf("muallim") !== -1) return "husary_muallim";
          for (var k in MAP_NOMS_VERS_QDC) {
            if (k !== "husary_muallim" && txt.indexOf(k) !== -1) return k;
          }
        }
      }
    }
    return null;
  }

  function chargerTimestampsQdc(cleRec, vk) {
    if (!cleRec || !vk) return;
    var chap = vk.split(":")[0];
    var cleChap = cleRec + "_chap_" + chap;
    if (requetesEnCours[cleChap]) return;
    requetesEnCours[cleChap] = true;

    var idPrincipal = (MAP_NOMS_VERS_QDC[cleRec] || [174])[0];
    fetch("https://api.qurancdn.com/api/qdc/audio/reciters/" + idPrincipal + "/audio_files?chapter=" + chap + "&segments=true")
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (data && data.audio_files && data.audio_files[0] && data.audio_files[0].verse_timings) {
          var vts = data.audio_files[0].verse_timings;
          for (var i = 0; i < vts.length; i++) {
            var vt = vts[i];
            if (vt.verse_key && vt.segments && vt.segments.length > 0) {
              var valides = [], minMs = Infinity, maxMs = -Infinity;
              for (var j = 0; j < vt.segments.length; j++) {
                var s = vt.segments[j];
                if (s && s.length >= 3 && s[0] != null && s[1] != null && s[2] != null) {
                  var wIdx = Number(s[0]) - 1, t1 = Number(s[1]), t2 = Number(s[2]);
                  if (!isNaN(wIdx) && !isNaN(t1) && !isNaN(t2) && t2 >= t1) {
                    if (t1 < minMs) minMs = t1;
                    if (t2 > maxMs) maxMs = t2;
                    valides.push({ wordIndex: wIdx, t1: t1, t2: t2 });
                  }
                }
              }
              if (valides.length > 0 && maxMs > minMs) {
                /* CT_ANTIBLIP_V61 : corrige les faux sauts QDC (<850ms) juste avant une reprise vocale (ex: 2:17) */
                for (var bi = 1; bi < valides.length - 1; bi++) {
                  var bPrev = valides[bi - 1], bCur = valides[bi], bNext = valides[bi + 1];
                  if (bCur.wordIndex > bPrev.wordIndex && bNext.wordIndex < bCur.wordIndex && (bCur.t2 - bCur.t1) < 850) {
                    var bLater = false;
                    for (var bk = bi + 1; bk < valides.length; bk++) {
                      if (valides[bk].wordIndex === bCur.wordIndex) { bLater = true; break; }
                    }
                    if (bLater) {
                      bCur.wordIndex = bNext.wordIndex > 0 ? (bNext.wordIndex - 1) : bPrev.wordIndex;
                    }
                  }
                }
                /* __SYNC_PRECIS_V2__ */
var baseFrom = (typeof vt.timestamp_from === 'number' && vt.timestamp_from <= minMs && (minMs - vt.timestamp_from) <= 300) ? vt.timestamp_from : minMs;
var baseTo = (typeof vt.timestamp_to === 'number' && vt.timestamp_to >= maxMs && (vt.timestamp_to - maxMs) <= 300) ? vt.timestamp_to : maxMs;
var span = Math.max(1, baseTo - baseFrom);
cacheTimingVerset[cleRec + '_' + vt.verse_key] = valides.map(function (v) {
return { wordIndex: v.wordIndex, t1: v.t1 - baseFrom, t2: v.t2 - baseFrom, spanMs: span, rStart: (v.t1 - baseFrom) / span, rEnd: (v.t2 - baseFrom) / span };
});
              }
            }
          }
        }
      })
      .catch(function () {}).finally(function () { delete requetesEnCours[cleChap]; }); }
  window.__wbwGetQdcSegmentStart = function(idxMot, vk) {
    try {
      var cleRec = obtenirCleRecitateurSelectionne();
      if (!cleRec || !vk) return null;
      var cle = cleRec + "_" + vk;
      var liste = cacheTimingVerset[cle];
      if (!liste || !liste.length) {
        chargerTimestampsQdc(cleRec, vk);
        return null;
      }
      for (var i = 0; i < liste.length; i++) {
        if (liste[i] && liste[i].wordIndex === idxMot && typeof liste[i].rStart === "number") {
          return liste[i].rStart;
        }
      }
      return null;
    } catch (e) { return null; }
  };
  function obtenirElementsMotsAAnimer() {
    var cartes = obtenirCartesMotAMotVisibles();
    if (cartes.length >= 1) return { type: "cartes", items: cartes };

    var conteneur = document.querySelector("#arabicVerse, .arabic-glow-verse");
    if (!conteneur) return { type: "spans", items: [] };
    conteneur.setAttribute("dir", "rtl");

    var spansExistants = conteneur.querySelectorAll("span");
    var aSigneIsole = false;
    for (var s = 0; s < spansExistants.length; s++) {
      var stxt = (spansExistants[s].textContent || "").replace(/[\u06D6-\u06ED\u064B-\u065F\u0670\u06DD\u06DE\u06E9\s]/g, "");
      if (stxt.length === 0) {
        aSigneIsole = true;
        break;
      }
    }
    if (spansExistants.length >= 1 && !aSigneIsole) {
      return { type: "spans", items: spansExistants };
    }

    var texte = (conteneur.textContent || "").trim();
    if (!texte) return { type: "spans", items: [] };
    var bruts = texte.split(/\s+/).filter(Boolean);
    var motsPropres = [];
    for (var i = 0; i < bruts.length; i++) {
      var w = bruts[i];
      var sansMarques = w.replace(/[\u06D6-\u06ED\u064B-\u065F\u0670\u06DD\u06DE\u06E9]/g, "");
      if (sansMarques.length === 0 && motsPropres.length > 0) {
        motsPropres[motsPropres.length - 1] += " " + w;
      } else {
        motsPropres.push(w);
      }
    }
    if (motsPropres.length <= 1) return { type: "spans", items: spansExistants };
    conteneur.innerHTML = motsPropres.map(function (m, idx) {
      return '<span class="ar-word-follow" data-widx="' + idx + '">' + m + "</span>";
    }).join(" ");
    return { type: "spans", items: conteneur.querySelectorAll("span") };
  }

  function reinitialiserMotsEnBlancTamise() {
    window.__wbwResetDemande = true;
    window.__wbwEnergies = [];
    window.__wbwBleus = [];
    window.__wbwActiveFloat = -1;
    window.__wbwIdxEntier = -1;
    window.__wbwLectureActive = false;
    energiesMots = [];
    bleusMots = [];
    var cibleObj = obtenirElementsMotsAAnimer();
    var items = cibleObj.items;
    var estCartes = cibleObj.type === "cartes";
    var estMob = window.__aeIsMobile ? window.__aeIsMobile() : false;
    var haloRepos = estMob
      ? "0 0 12px rgba(56, 189, 248, 0.50)"
      : "0 0 9px rgba(255, 255, 255, 0.62), 0 0 16px rgba(56, 189, 248, 0.56), 0 0 28px rgba(14, 165, 233, 0.34)";
    var modeBrillant = !suiviEstActif;
    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      el.__lastAk = "";
      el.__aeGlowKey = "";
      el.__aeHasGlow = modeBrillant;
      el.style.setProperty("transform", "translate3d(0, 0px, 0) scale(1)", "important");
      el.style.setProperty("filter", "none", "important");
      if (estCartes) {
        if (window.__wbwBypassOrigCartes) continue;
        el.style.setProperty("opacity", modeBrillant ? "1" : "0.78", "important");
        el.style.setProperty("border-color", modeBrillant ? "rgba(56, 189, 248, 0.25)" : "rgba(255, 255, 255, 0.15)", "important");
        el.style.setProperty("box-shadow", "none", "important");
      } else if (modeBrillant) {
        el.style.setProperty("opacity", "1", "important");
        el.style.setProperty("color", "#ffffff", "important");
        el.style.setProperty("text-shadow", haloRepos, "important");
      } else {
        el.style.setProperty("opacity", "0.62", "important");
        el.style.setProperty("color", "rgba(226, 232, 240, 0.80)", "important");
        el.style.setProperty("text-shadow", "none", "important");
      }
    }
    if (window.__appliquerRubanColleWBW) window.__appliquerRubanColleWBW(performance.now());
  }
  function lancerBoucleSuivi() {
    if (!rafId) {
      rafId = requestAnimationFrame(etapeSuiviAudioAfterEffects);
    }
  }

  if (typeof HTMLMediaElement !== "undefined" && HTMLMediaElement.prototype && !HTMLMediaElement.prototype.__hookedV77) {
    var origPlay = HTMLMediaElement.prototype.play;
    HTMLMediaElement.prototype.play = function () { if (this.id !== "ayahAudio") return origPlay.apply(this, arguments); var self = this;
      window.__lecteurAudioActuel = self;
      var __lc = window.__luhaidanClip, __selL = document.getElementById('reciterSelect');
if (__lc && __selL && __selL.value === 'Muhammad_Al-Luhaidan' && self.src === __lc.url) {
__lc.endedSent = false;
if (self.readyState >= 1 && (self.currentTime < __lc.start - 0.15 || self.currentTime >= __lc.end - 0.15)) { try { self.currentTime = __lc.start; } catch(e){} }
if (Math.abs(self.currentTime - __lc.start) < 0.25) reinitialiserMotsEnBlancTamise();
} else if (self.currentTime < 0.25) { reinitialiserMotsEnBlancTamise(); }
      if (!self.__listenersV77) {
        self.__listenersV77 = true;
        self.addEventListener("playing", lancerBoucleSuivi);
        self.addEventListener("timeupdate", lancerBoucleSuivi);
      }
      var cleRec = obtenirCleRecitateurSelectionne();
      var vk = obtenirCleVerset();
      if (cleRec && vk) chargerTimestampsQdc(cleRec, vk);
      lancerBoucleSuivi();
      return origPlay.apply(self, arguments);
    };
    HTMLMediaElement.prototype.__hookedV77 = true;
  }

  function trouverAudioActif() {
    if (window.__lecteurAudioActuel && !window.__lecteurAudioActuel.paused && !window.__lecteurAudioActuel.ended) {
      return window.__lecteurAudioActuel;
    }
    var audios = document.querySelectorAll("audio");
    for (var i = 0; i < audios.length; i++) {
      if (!audios[i].paused && !audios[i].ended) return audios[i];
    }
    return null;
  }

  function courbeAfterEffects(x) {
    var t = Math.max(0, Math.min(1, x));
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

/* __EASY_EASE_SPRING_HELPERS_V1__ */
  window.__aeSpringStep = function(x, v, target, omega, dt) {
    var diff = x - target;
    var exp = Math.exp(-omega * dt);
    var b = v + omega * diff;
    return [
      target + (diff + b * dt) * exp,
      (v - b * omega * dt) * exp
    ];
  };
  window.__aeIsMobile = function() {
    return (typeof window !== 'undefined') && (
      (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) ||
      window.innerWidth <= 820
    );
  };
  window.__aeLastManualScroll = 0;
  if (typeof window !== 'undefined' && !window.__aeScrollListenersBound) {
    window.__aeScrollListenersBound = true;
    var _marquerScrollManuel = function() { window.__aeLastManualScroll = performance.now(); };
    window.addEventListener('wheel', _marquerScrollManuel, { passive: true });
    window.addEventListener('touchmove', _marquerScrollManuel, { passive: true });
  }
  window.__aeAutoScrollDoux = function(el) {
    if (!el || !el.getBoundingClientRect) return;
    if (performance.now() - (window.__aeLastManualScroll || 0) < 2500) return;
    var rect = el.getBoundingClientRect();
    if (rect.width === 0 && rect.height === 0) return;
    var enPleinEcran = document.body && document.body.classList.contains('wbw-fullscreen-mode');
    if (enPleinEcran) {
      var stage = document.querySelector('.verse-stage');
      if (!stage) return;
      var sRect = stage.getBoundingClientRect();
      var relTop = rect.top - sRect.top;
      var relBot = rect.bottom - sRect.top;
      if (relTop < sRect.height * 0.22 || relBot > sRect.height * 0.78) {
        var cible = stage.scrollTop + relTop - (sRect.height * 0.44) + (rect.height * 0.5);
        try { stage.scrollTo({ top: Math.max(0, cible), behavior: 'smooth' }); } catch (e) {}
      }
    } else {
      var vh = window.innerHeight || 700;
      if (rect.top < 88 || rect.bottom > vh - 88) {
        var cibleWin = window.scrollY + rect.top - (vh * 0.42);
        try { window.scrollTo({ top: Math.max(0, cibleWin), behavior: 'smooth' }); } catch (e) {}
      }
    }
  };

  function etapeSuiviAudioAfterEffects() { window.__wbwSuiviBoutonActif = Boolean(suiviEstActif);
    var vkActuel = obtenirCleVerset();
    if (vkActuel && vkActuel !== dernierVersetSuivi) {
      dernierVersetSuivi = vkActuel;
      energiesMots = [];
      bleusMots = [];
    }

    var cibleObj = obtenirElementsMotsAAnimer();
    var items = cibleObj.items;
    var estCartes = cibleObj.type === "cartes";
    var aud = trouverAudioActif();
    var activeIndexFloat = -1;

    if (items && items.length && suiviEstActif) {
      if (energiesMots.length !== items.length) {
        energiesMots = new Array(items.length).fill(0);
        bleusMots = new Array(items.length).fill(0);
      }

      for (var i = 0; i < items.length; i++) { if (items[i].classList.contains("active") || items[i].classList.contains("speaking") || items[i].classList.contains("current")) items[i].classList.remove("active", "speaking", "current"); }

      if (activeIndexFloat === -1 && aud && aud.duration > 0.2 && aud.currentTime > 0.02) {
        var cleRec = obtenirCleRecitateurSelectionne();
        var vk = obtenirCleVerset();
        var t = aud.currentTime;
        var d = aud.duration;
        var ratioDirect = Math.max(0, Math.min(0.9999, (t + 0.03) / d));
var __lClip = window.__luhaidanClip, __selR2 = document.getElementById('reciterSelect');
if (__lClip && __selR2 && __selR2.value === 'Muhammad_Al-Luhaidan' && __lClip.key === vk && __lClip.segments && __lClip.segments.length > 0) {
var msL = t * 1000 + 30, lastL = -1;
for (var li = 0; li < __lClip.segments.length; li++) {
var lsg = __lClip.segments[li]; if (!lsg || lsg.length < 3) continue;
var lw = Number(lsg[0]) - 1, lt1 = Number(lsg[1]), lt2 = Number(lsg[2]);
if (lw < 0 || lw >= items.length) continue;
if (msL >= lt1) lastL = lw;
if (msL >= lt1 && msL <= lt2) { activeIndexFloat = lw + (lt2 > lt1 ? ((msL - lt1) / (lt2 - lt1)) * 0.35 : 0.15); break; }
}
if (activeIndexFloat === -1) activeIndexFloat = lastL >= 0 ? lastL : 0;
}
        var debutVoix = Math.min(0.15, d * 0.03);
        var finVoix = Math.max(debutVoix + 0.25, d - Math.min(0.28, d * 0.05));
        var ratioEstime = Math.max(0, Math.min(0.999, (t - debutVoix) / (finVoix - debutVoix)));

        var segsRaw = (cleRec && vk) ? cacheTimingVerset[cleRec + "_" + vk] : null;
        var segsNorm = null;
        if (segsRaw && segsRaw.length > 0) {
          var maxWIdx = -1;
          for (var si = 0; si < segsRaw.length; si++) {
            if (segsRaw[si].wordIndex > maxWIdx) maxWIdx = segsRaw[si].wordIndex;
          }
          if (items.length <= 1 || (segsRaw.length >= Math.max(1, Math.floor(items.length * 0.7)) && maxWIdx >= Math.floor(items.length * 0.7) - 1)) {
            segsNorm = segsRaw;
          }
        }
        if (activeIndexFloat === -1 && segsNorm && segsNorm.length > 1 && !segsNorm._maddRepaired) {
segsNorm._maddRepaired = true;
for (var ri = 0; ri < segsNorm.length - 1; ri++) {
var sa = segsNorm[ri], sb = segsNorm[ri + 1];
if (sa && sb && typeof sa.t1 === 'number' && typeof sb.t1 === 'number' && sb.wordIndex === sa.wordIndex + 1 && Math.abs(sb.t1 - sa.t2) <= 150) {
var da = sa.t2 - sa.t1, db = sb.t2 - sb.t1, elA = items[sa.wordIndex], elB = items[sb.wordIndex];
var nA = elA && elA.querySelector ? (elA.querySelector('.wbw-ar') || elA) : elA;
var nB = elB && elB.querySelector ? (elB.querySelector('.wbw-ar') || elB) : elB;
var wa = nA ? (nA.textContent || '') : '', wb = nB ? (nB.textContent || '') : '';
var ba = wa.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\s]/g, '');
var bb = wb.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\s]/g, '');
var isMaddA = (wa.indexOf('\u0653') !== -1) || /[\u0627\u0648\u064A\u0649][\u0623\u0625\u0622\u0621]/.test(ba);
var crushedFirst = (sa.wordIndex === 0 && ba.length >= 4 && da < 600 && bb.length <= 4 && db > 2000);
if ((isMaddA && da < 1100 && bb.length <= 4 && db > 2200 && db > da * 2.2) || crushedFirst) {
var sh = Math.min(2100, db - 950);
if (sh > 200 && sa.spanMs > 0) { sa.t2 += sh; sb.t1 += sh; sa.rEnd = sa.t2 / sa.spanMs; sb.rStart = sb.t1 / sa.spanMs; }
}
}
}
}
if (activeIndexFloat === -1 && segsNorm && segsNorm.length > 0) {
          for (var s = 0; s < segsNorm.length; s++) {
            var sg = segsNorm[s];
            if (ratioDirect >= sg.rStart && ratioDirect <= sg.rEnd) {
              var progInterne = sg.rEnd > sg.rStart ? (ratioDirect - sg.rStart) / (sg.rEnd - sg.rStart) : 0.5;
              var clampedIdx = Math.min(items.length - 1, Math.max(0, sg.wordIndex));
              activeIndexFloat = clampedIdx + progInterne * 0.35;
              break;
            }
          }
        }
        if (activeIndexFloat === -1) { if (segsNorm && segsNorm.length > 0) { if (ratioDirect <= segsNorm[0].rStart) { activeIndexFloat = 0; } else { for (var sGap = segsNorm.length - 1; sGap >= 0; sGap--) { if (ratioDirect >= segsNorm[sGap].rStart) { activeIndexFloat = Math.min(items.length - 1, Math.max(0, segsNorm[sGap].wordIndex)); break; } } if (activeIndexFloat === -1) activeIndexFloat = 0; } } else { var wArr = [], wTot = 0;
          for (var wi = 0; wi < items.length; wi++) {
            var arNode = items[wi].querySelector ? (items[wi].querySelector('.wbw-ar, .wbw-word-ar, .ar-word, [lang="ar"], [dir="rtl"]') || items[wi].firstElementChild) : null;
            var rawSrc = (arNode && /[\u0600-\u06FF]/.test(arNode.textContent || "")) ? (arNode.textContent || "") : (items[wi].textContent || "");
            var rawW = rawSrc.replace(/[^\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF\s]/g, "");
            var cleanW = rawW.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\s]/g, "");
            var nMadd = (rawW.match(/\u0653/g) || []).length;
            var nShad = (rawW.match(/\u0651/g) || []).length;
            var nWaqf = (rawW.match(/[\u06D6-\u06DC]/g) || []).length;
            var pw = Math.max(2.0, cleanW.length * 1.15 + nMadd * 6.5 + nShad * 1.1 + nWaqf * 5.0);
            wArr.push(pw); wTot += pw;
          }
          var cumW = 0; activeIndexFloat = items.length - 1;
          for (var wj = 0; wj < wArr.length; wj++) {
            var nextW = cumW + wArr[wj] / (wTot || 1);
            if (ratioEstime <= nextW) { activeIndexFloat = wj; break; }
            cumW = nextW;
          } } }
      } else if (aud && aud.ended) {
        activeIndexFloat = items.length;
      }

      var idxEntier = Math.floor(activeIndexFloat); var lectureEnCours = activeIndexFloat >= 0; window.__wbwLectureActive = Boolean(suiviEstActif && lectureEnCours); window.__wbwActiveFloat = activeIndexFloat; window.__wbwIdxEntier = idxEntier; window.__wbwEnergies = energiesMots; window.__wbwBleus = bleusMots; if (window.__appliquerRubanColleWBW) window.__appliquerRubanColleWBW(performance.now());

      /* AE_SPRING_LOOP_A_V1 */
      var _stA = etapeSuiviAudioAfterEffects._st || (etapeSuiviAudioAfterEffects._st = { velE: [], lastTs: 0, lastScrollKey: '' });
      var _nowA = performance.now();
      var _dtA = _stA.lastTs ? Math.min(0.05, Math.max(0.004, (_nowA - _stA.lastTs) / 1000)) : 0.016;
      _stA.lastTs = _nowA;
      if (_stA.velE.length !== items.length) _stA.velE = new Array(items.length).fill(0);
      var _estMobA = window.__aeIsMobile ? window.__aeIsMobile() : false;
      var _alphaBleuA = 1 - Math.exp(-_dtA * 10.5);
      var _liftMaxA = _estMobA ? -5.5 : -7.2;
      var _scaleMaxA = _estMobA ? 0.085 : 0.11;

      if (lectureEnCours && !estCartes && idxEntier >= 0 && idxEntier < items.length && aud && !aud.paused) {
        var _skA = (vkActuel || '') + ':' + idxEntier;
        if (_stA.lastScrollKey !== _skA) {
          _stA.lastScrollKey = _skA;
          if (window.__aeAutoScrollDoux) window.__aeAutoScrollDoux(items[idxEntier]);
        }
      }

      for (var m = 0; m < items.length; m++) {
        var el = items[m];

        var cibleElevation = lectureEnCours && m === idxEntier ? 1.0 : 0.0;
        var omegaA = cibleElevation > energiesMots[m] ? 19.5 : 10.5;
        var resSpringA = window.__aeSpringStep(energiesMots[m], _stA.velE[m], cibleElevation, omegaA, _dtA);
        energiesMots[m] = resSpringA[0];
        _stA.velE[m] = resSpringA[1];
        if (Math.abs(energiesMots[m] - cibleElevation) < 0.0015 && Math.abs(_stA.velE[m]) < 0.01) {
          energiesMots[m] = cibleElevation;
          _stA.velE[m] = 0;
        }

        var cibleBleu = lectureEnCours && m <= idxEntier ? 1.0 : bleusMots[m];
        bleusMots[m] += (cibleBleu - bleusMots[m]) * _alphaBleuA;
        if (bleusMots[m] < 0.002) bleusMots[m] = 0;
        if (bleusMots[m] > 0.998) bleusMots[m] = 1;

        var e = Math.max(0, Math.min(1, energiesMots[m]));
        var b = Math.max(0, Math.min(1, bleusMots[m]));

        if (estCartes && window.__wbwBypassOrigCartes) continue;

        var yPx = (_liftMaxA * e).toFixed(2);
        var sc = (1.0 + _scaleMaxA * e).toFixed(4);
        var __ak = (lectureEnCours ? '1:' : '0:') + e.toFixed(3) + ':' + b.toFixed(3);
        if (el.__lastAk === __ak) continue;
        el.__lastAk = __ak;

        if (estCartes) {
          var opCarte = (0.82 + 0.18 * b).toFixed(3);
          el.style.setProperty('opacity', opCarte, 'important');
          el.style.setProperty('transform', 'translate3d(0, ' + yPx + 'px, 0) scale3d(' + (1.0 + 0.07 * e).toFixed(4) + ',' + (1.0 + 0.07 * e).toFixed(4) + ',1)', 'important');
          if (!_estMobA && b > 0.02) {
            el.style.setProperty('border-color', 'rgba(56, 189, 248, ' + (0.42 * b + 0.52 * e).toFixed(2) + ')', 'important');
          }
        } else {
          if (!el.__aeInitSpan) {
            el.__aeInitSpan = true;
            el.style.setProperty('background', 'transparent', 'important');
            el.style.setProperty('border', 'none', 'important');
            el.style.setProperty('filter', 'none', 'important');
          }
          el.style.setProperty('transform', 'translate3d(0, ' + yPx + 'px, 0) scale3d(' + sc + ',' + sc + ',1)', 'important');

          if (!lectureEnCours) {
            el.style.setProperty('opacity', '1', 'important');
            el.style.setProperty('color', '#ffffff', 'important');
            if (el.__aeGlowKey !== 'idle') {
              el.__aeGlowKey = 'idle';
              el.__aeHasGlow = true;
              el.style.setProperty(
                'text-shadow',
                _estMobA
                  ? '0 0 12px rgba(56, 189, 248, 0.50)'
                  : '0 0 9px rgba(255, 255, 255, 0.62), 0 0 16px rgba(56, 189, 248, 0.56), 0 0 28px rgba(14, 165, 233, 0.34)',
                'important'
              );
            }
          } else if (b < 0.025) {
            el.style.setProperty('opacity', '0.58', 'important');
            el.style.setProperty('color', 'rgba(226, 232, 240, 0.78)', 'important');
            if (el.__aeHasGlow !== false) {
              el.__aeHasGlow = false;
              el.__aeGlowKey = 'dim';
              el.style.setProperty('text-shadow', 'none', 'important');
            }
          } else {
            var opMot = (0.74 + 0.26 * b).toFixed(3);
            el.style.setProperty('opacity', opMot, 'important');
            el.style.setProperty('color', '#ffffff', 'important');
            var glowKey = Math.round(e * 20) + ':' + Math.round(b * 20);
            if (el.__aeGlowKey !== glowKey) {
              el.__aeGlowKey = glowKey;
              el.__aeHasGlow = true;
              if (_estMobA) {
                var rMob = (12 + 12 * e).toFixed(1);
                var aMob = (0.55 * b + 0.42 * e).toFixed(2);
                el.style.setProperty('text-shadow', '0 0 ' + rMob + 'px rgba(56, 189, 248, ' + aMob + ')', 'important');
              } else {
                var a1 = (0.85 * b + 0.15 * e).toFixed(2);
                var a2 = (0.60 * b + 0.35 * e).toFixed(2);
                el.style.setProperty(
                  'text-shadow',
                  '0 0 9px rgba(255, 255, 255, ' + (0.75 * b + 0.23 * e).toFixed(2) + '), 0 0 ' + (14 + 10 * e).toFixed(1) + 'px rgba(56, 189, 248, ' + a1 + '), 0 0 ' + (28 + 16 * e).toFixed(1) + 'px rgba(14, 165, 233, ' + a2 + ')',
                  'important'
                );
              }
            }
          }
        }
      }
    }
 else if (items && items.length && !suiviEstActif) {
      /* UNIFIED_GLOW_SUIVI_OFF_V2 */
      window.__wbwLectureActive = false;
      window.__wbwActiveFloat = -1;
      window.__wbwIdxEntier = -1;
      energiesMots = new Array(items.length).fill(0);
      bleusMots = new Array(items.length).fill(0);
      window.__wbwEnergies = energiesMots;
      window.__wbwBleus = bleusMots;
      var _estMobOff = window.__aeIsMobile ? window.__aeIsMobile() : false;
      var _haloOff = _estMobOff
        ? '0 0 12px rgba(56, 189, 248, 0.50)'
        : '0 0 9px rgba(255, 255, 255, 0.62), 0 0 16px rgba(56, 189, 248, 0.56), 0 0 28px rgba(14, 165, 233, 0.34)';
      for (var kOff = 0; kOff < items.length; kOff++) {
        var elOff = items[kOff];
        if (estCartes && window.__wbwBypassOrigCartes) continue;
        if (elOff.__lastAk === 'suivi_off_glow') continue;
        elOff.__lastAk = 'suivi_off_glow';
        elOff.__aeGlowKey = 'idle';
        elOff.__aeHasGlow = true;
        elOff.style.setProperty('transform', 'translate3d(0, 0px, 0) scale(1)', 'important');
        elOff.style.setProperty('filter', 'none', 'important');
        if (estCartes) {
          elOff.style.setProperty('opacity', '1', 'important');
          elOff.style.setProperty('border-color', 'rgba(56, 189, 248, 0.25)', 'important');
        } else {
          elOff.style.setProperty('background', 'transparent', 'important');
          elOff.style.setProperty('border', 'none', 'important');
          elOff.style.setProperty('opacity', '1', 'important');
          elOff.style.setProperty('color', '#ffffff', 'important');
          elOff.style.setProperty('text-shadow', _haloOff, 'important');
        }
      }
      if (window.__appliquerRubanColleWBW) window.__appliquerRubanColleWBW(performance.now());
    }
    var animEnCours = Boolean(window.__wbwAnimEnCours);
    if (!animEnCours) {
      for (var z = 0; z < energiesMots.length; z++) {
        if (energiesMots[z] > 0.002 || (bleusMots[z] > 0.002 && bleusMots[z] < 0.998)) {
          animEnCours = true;
          break;
        }
      }
    }

    if ((aud && !aud.paused) || animEnCours) {
      rafId = requestAnimationFrame(etapeSuiviAudioAfterEffects);
    } else {
      if (etapeSuiviAudioAfterEffects._st) etapeSuiviAudioAfterEffects._st.lastTs = 0;
      rafId = null;
    }
  }

  var enCoursDeSync = false;
  function synchroniserTout() {
    if (enCoursDeSync) return;
    enCoursDeSync = true;
    try {
      verifierSautDirectVersetKhatm();
      synchroniserPositionKhatmAutomatique();
      assurerBoutonsLanguesEtendues();
      assurerBoutonSuiviVisible();
      reparerSoleilEtLuneEnOrbite();
      retirerRecitateurMaher();
      if (langExtActive && LANGUES_EXT_SUPPORTEES[langExtActive]) appliquerInterfaceEtContenuExt();
      corrigerCoquillesNativesEtTafsir();
      mettreAJourMentionsTraducteurEtExegese();
      afficherOuMettreAJourPlanificateurKhatm();
      masquerTraductionBasSiMotAMot();
      appliquerVraiMotAMotSurDOM();
      appliquerZoomMotAMot();
      synchroniserUrlEtSeoAvecLangueEtVerset();
      if (typeof window.__verifierV110 === "function") window.__verifierV110();
      var cleRec = obtenirCleRecitateurSelectionne();
      var vk = obtenirCleVerset();
      if (cleRec && vk) chargerTimestampsQdc(cleRec, vk);
      if (vk) chargerVraiMotAMotVerset(vk, obtenirLangueActive());
    } finally {
      enCoursDeSync = false;
    }
  }

  window.addEventListener("DOMContentLoaded", function () {
    synchroniserTout();
    reinitialiserMotsEnBlancTamise();
  });

  document.addEventListener("click", function (e) {
    var btnKhatmAct = e.target.closest("[data-khatm-act]");
    if (btnKhatmAct) {
      var act = btnKhatmAct.getAttribute("data-khatm-act");
      var ord = etatKhatm.order;
      if (act === "resume") {
        var vkCurr = obtenirCleVerset();
        var tS = Number(btnKhatmAct.getAttribute("data-target-s"));
        var tV = Number(btnKhatmAct.getAttribute("data-target-v"));
        if (vkCurr && Number(vkCurr.split(":")[0]) === tS && tV) {
          e.preventDefault();
          allerAuVersetSurMemePage(tV);
          setTimeout(synchroniserTout, 20);
          return;
        }
      } else if (act === "step-day") {
        var vJour = obtenirVersetsParJour(etatKhatm.months);
        etatKhatm.idxByOrder[ord] = Math.min(TOTAL_VERSETS_CORAN, (etatKhatm.idxByOrder[ord] || 0) + vJour);
        sauvegarderEtatKhatm();
        afficherOuMettreAJourPlanificateurKhatm();
        return;
      } else if (act === "save-here") {
        var vkHere = obtenirCleVerset();
        if (vkHere) {
          var ph = vkHere.split(":");
          etatKhatm.idxByOrder[ord] = convertirSourateVersetVersIndexGlobal(ord, Number(ph[0]), Number(ph[1]));
          sauvegarderEtatKhatm();
          afficherOuMettreAJourPlanificateurKhatm();
        }
        return;
      } else if (act === "reset") {
        etatKhatm.idxByOrder[ord] = 0;
        sauvegarderEtatKhatm();
        afficherOuMettreAJourPlanificateurKhatm();
        return;
      }
    }

    var btn = e.target.closest("button, .btn, span, a, div");
    if (btn) {
      var t = (btn.textContent || "").trim();
      if (t === "A+" || t === "A +" || t === "A-" || t === "A -" || t === "A−") {
        appliquerZoomMotAMot();
      } else if (t.indexOf("Rejouer") !== -1 || t.indexOf("Replay") !== -1 || t.indexOf("Repetir") !== -1 || t.indexOf("Wiederholen") !== -1 || t.indexOf("Riascolta") !== -1 || t.indexOf("Ulangi") !== -1 || t.indexOf("Повторить") !== -1) {
        reinitialiserMotsEnBlancTamise();
      } else if (t.indexOf("Suivi") !== -1 || t.indexOf("Follow") !== -1 || t.indexOf("Seguimiento") !== -1 || t.indexOf("Verfolgung") !== -1 || t.indexOf("Seguito") !== -1 || t.indexOf("Ikuti") !== -1 || t.indexOf("Слежение") !== -1 || t.indexOf("تتبع") !== -1) {
        suiviEstActif = true;
        window.__wbwSuiviBoutonActif = Boolean(suiviEstActif);
        etapeSuiviAudioAfterEffects();
        lancerBoucleSuivi();
      } /* Fin de sourate gérée proprement par la modale dédiée */
    }
    setTimeout(synchroniserTout, 15);
    setTimeout(synchroniserTout, 80);
  });

  (function attacherDeclencheursV77() {
    var timerInputV77 = null;
    document.addEventListener("change", function () {
      setTimeout(synchroniserTout, 20);
    });
    document.addEventListener("input", function () {
      clearTimeout(timerInputV77);
      timerInputV77 = setTimeout(synchroniserTout, 120);
    });
    window.addEventListener("popstate", function () {
      setTimeout(synchroniserTout, 20);
    });
    window.addEventListener("load", function () {
      synchroniserTout();
    });
    var badgeEl = document.getElementById("badgeNumEl");
    if (badgeEl && typeof MutationObserver !== "undefined") {
      new MutationObserver(function () {
        setTimeout(synchroniserTout, 25);
      }).observe(badgeEl, { childList: true, characterData: true, subtree: true });
    }
    var audInit = document.getElementById("ayahAudio");
    if (audInit) {
      audInit.addEventListener("play", function () { if (!rafId) lancerBoucleSuivi(); });
      audInit.addEventListener("playing", function () { if (!rafId) lancerBoucleSuivi(); });
    }
    setTimeout(synchroniserTout, 250);
  })();

  synchroniserTout();
})();
;

(function() {
  window.__wbwBypassOrigCartes = true;

  try {
    if (localStorage.getItem('wbw_tr_purge_v117') !== '1') {
      localStorage.removeItem('wbw_tr_cache_v110');
      localStorage.removeItem('wbw_tr_cache_v111');
      localStorage.removeItem('wbw_tr_cache_v113');
      localStorage.removeItem('wbw_tr_cache_v114');
      localStorage.removeItem('wbw_tr_cache_v115');
      localStorage.setItem('wbw_tr_purge_v117', '1');
    }
  } catch (e) {}

  var NOM_OFFICIEL_ASSOS = '« INSTITUT NUMÉRIQUE CULTURE, LANGUES ET TEXTES FONDAMENTAUX »';
  var NUMERO_RNA_OFFICIEL = 'W343035331';
  var NUMERO_SIRET_OFFICIEL = '13288669800019';

  function mettreAJourMentionsLegalesGoogleGrants() {
    var els = document.querySelectorAll('div, p, span, strong, h3, h4, footer');
    for (var i = 0; i < els.length; i++) {
      var d = els[i];
      if (d.children.length > 0) continue;
      var txt = (d.textContent || '').trim();
      if (/Institut\s+Muhasiba|Institut\s+Num[ée]rique\s+Coran|INSTITUT\s+NUM[ÉE]RIQUE\s+CULTURE/i.test(txt)) {
        if (d.textContent !== NOM_OFFICIEL_ASSOS) d.textContent = NOM_OFFICIEL_ASSOS;
        d.style.cssText = 'color:#38bdf8;font-weight:800;font-size:0.96rem;margin:10px 0 6px 0;text-align:center;line-height:1.45;';
        var parentModale = d.parentElement;
        if (parentModale && !parentModale.querySelector('#wbw-legal-extra-v118')) {
          var anciens = parentModale.querySelectorAll('[id^="wbw-legal-extra-v"]');
          for (var a = 0; a < anciens.length; a++) anciens[a].remove();
          var infoAssos = document.createElement('div');
          infoAssos.id = 'wbw-legal-extra-v118';
          infoAssos.style.cssText = 'font-size:0.82rem;color:#cbd5e1;margin-top:8px;margin-bottom:14px;line-height:1.6;text-align:center;padding:10px 12px;background:rgba(15,23,42,0.55);border:1px solid rgba(56,189,248,0.22);border-radius:12px;';
          var adr = 'contact' + '@' + 'corantafsir.com';
          infoAssos.innerHTML =
            '<strong>Association loi 1901 à but non lucratif</strong> • RNA : <strong>' + NUMERO_RNA_OFFICIEL + '</strong> • SIRET : <strong>' + NUMERO_SIRET_OFFICIEL + '</strong><br>' +
            '<strong>Objet :</strong> Rendre accessibles à tous la culture, les langues (français, anglais, espagnol, arabe, allemand, italien, indonésien, russe) ainsi que les études historiques et exégétiques des textes fondamentaux grâce à des supports numériques gratuits et sans publicité commerciale.<br>' +
            '<strong>Siège :</strong> Montpellier, France • <strong>Hébergement :</strong> Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA)<br>' +
            '<strong>Contact officiel :</strong> <a href="mailto:' + adr + '" style="color:#38bdf8;text-decoration:none;font-weight:700;">' + adr + '</a>';
          parentModale.insertBefore(infoAssos, d.nextSibling);
        }
      }
    }
  }

  function desactiverModaleRacineMot() {
    var tous = document.querySelectorAll('div, section, aside');
    for (var i = 0; i < tous.length; i++) {
      var el = tous[i];
      var txt = el.textContent || '';
      if (txt.indexOf('Mot coranique') !== -1 && (txt.indexOf('Lemme') !== -1 || txt.indexOf('Racine') !== -1)) {
        var st = window.getComputedStyle(el);
        if (st.position === 'fixed' || st.position === 'absolute' || el.id) {
          el.classList.add('wbw-morph-hidden-v110');
          forcer(el, 'display', 'none');
        }
      }
    }
  }

  function activerOccultationSoleilLune() {
    if (window.__skyOcclusionV110 || typeof CanvasRenderingContext2D === 'undefined') return;
    window.__skyOcclusionV110 = true;
    var proto = CanvasRenderingContext2D.prototype;
    var origClearRect = proto.clearRect, origSave = proto.save, origRestore = proto.restore;
    var origTranslate = proto.translate, origDrawImage = proto.drawImage, origArc = proto.arc;
    var origFillText = proto.fillText, origFill = proto.fill;

    function recenserOrbesSoleilLune(ctx) {
      var orbes = [];
      var els = document.querySelectorAll('#flatEarthSun, #flatEarthMoon, .flat-earth-sun, .flat-earth-moon, .astre-soleil-pur-v77, .astre-lune-pure-v77');
      for (var i = 0; i < els.length; i++) {
        var el = els[i], st = window.getComputedStyle(el);
        if (st.display === 'none' || st.visibility === 'hidden' || parseFloat(st.opacity || '1') < 0.05) continue;
        var rect = el.getBoundingClientRect();
        if (rect.width >= 30 && rect.height >= 30 && rect.bottom > 0 && rect.right > 0 && rect.top < window.innerHeight && rect.left < window.innerWidth) {
          orbes.push({ x: rect.left + rect.width * 0.5, y: rect.top + rect.height * 0.5, r: Math.max(rect.width, rect.height) * 0.5 });
        }
      }
      ctx.__orbesDomV110 = orbes;
    }

    function visibiliteEtoile(ctx, x, y, rayonEtoile) {
      var liste = (ctx.__orbesDomV110 || []).concat(ctx.__orbesCanvasV110 || []);
      if (liste.length === 0) return 1.0;
      var pad = (rayonEtoile || 5) * 0.85, visMin = 1.0;
      for (var k = 0; k < liste.length; k++) {
        var o = liste[k], dx = x - o.x, dy = y - o.y, dist = Math.sqrt(dx * dx + dy * dy);
        var rOpaque = o.r * 1.12 + pad, rDoux = o.r * 1.38 + pad;
        if (dist <= rOpaque) return 0.0;
        if (dist < rDoux) {
          var t = (dist - rOpaque) / (rDoux - rOpaque), v = t * t * (3 - 2 * t);
          if (v < visMin) visMin = v;
        }
      }
      return visMin;
    }

    proto.clearRect = function(x, y, w, h) {
      if (this.canvas && w >= this.canvas.width * 0.8 && h >= this.canvas.height * 0.8) {
        this.__orbesCanvasV110 = []; this.__txV110 = 0; this.__tyV110 = 0; this.__stackTxV110 = [];
        recenserOrbesSoleilLune(this);
      }
      return origClearRect.apply(this, arguments);
    };
    proto.save = function() {
      if (this.canvas && this.canvas.id === 'fullPageSkyCanvas') {
        if (!this.__stackTxV110) this.__stackTxV110 = [];
        this.__stackTxV110.push({ x: this.__txV110 || 0, y: this.__tyV110 || 0 });
      }
      return origSave.apply(this, arguments);
    };
    proto.restore = function() {
      if (this.canvas && this.canvas.id === 'fullPageSkyCanvas' && this.__stackTxV110 && this.__stackTxV110.length > 0) {
        var prev = this.__stackTxV110.pop(); this.__txV110 = prev.x; this.__tyV110 = prev.y;
      }
      return origRestore.apply(this, arguments);
    };
    proto.translate = function(tx, ty) {
      if (this.canvas && this.canvas.id === 'fullPageSkyCanvas') {
        this.__txV110 = (this.__txV110 || 0) + (Number(tx) || 0);
        this.__tyV110 = (this.__tyV110 || 0) + (Number(ty) || 0);
      }
      return origTranslate.apply(this, arguments);
    };
    proto.drawImage = function(img, dx, dy, dw, dh) {
      if (this.canvas && (this.canvas.id === 'fullPageSkyCanvas' || this.canvas.width > 200)) {
        if (!this.__orbesDomV110) recenserOrbesSoleilLune(this);
        var w = typeof dw === 'number' ? dw : (img && img.width ? img.width : 0);
        var h = typeof dh === 'number' ? dh : (img && img.height ? img.height : 0);
        var vis = visibiliteEtoile(this, (this.__txV110 || 0) + (Number(dx) || 0) + w * 0.5, (this.__tyV110 || 0) + (Number(dy) || 0) + h * 0.5, Math.max(w, h) * 0.5);
        if (vis <= 0.02) return;
        if (vis < 0.99) {
          var oldAlpha = this.globalAlpha; this.globalAlpha = oldAlpha * vis;
          var res = origDrawImage.apply(this, arguments); this.globalAlpha = oldAlpha; return res;
        }
      }
      return origDrawImage.apply(this, arguments);
    };
    proto.arc = function(x, y, r, sa, ea, ccw) {
      if (r >= 22 && r <= 240 && this.canvas && this.canvas.width > 200) {
        if (!this.__orbesCanvasV110) this.__orbesCanvasV110 = [];
        if (this.__orbesCanvasV110.length < 6) this.__orbesCanvasV110.push({ x: (this.__txV110 || 0) + x, y: (this.__tyV110 || 0) + y, r: r });
        this.__skipNextStarFill = false; this.__starFadeFactor = 1.0;
      } else if (r > 0 && r <= 8 && this.canvas && this.canvas.width > 200) {
        if (!this.__orbesDomV110) recenserOrbesSoleilLune(this);
        var vis = visibiliteEtoile(this, (this.__txV110 || 0) + x, (this.__tyV110 || 0) + y, r);
        if (vis <= 0.02) { this.__skipNextStarFill = true; return; }
        this.__starFadeFactor = vis;
      } else {
        this.__skipNextStarFill = false; this.__starFadeFactor = 1.0;
      }
      return origArc.apply(this, arguments);
    };
    proto.fill = function() {
      if (this.__skipNextStarFill) { this.__skipNextStarFill = false; return; }
      if (typeof this.__starFadeFactor === 'number' && this.__starFadeFactor < 0.99) {
        var oldAlpha = this.globalAlpha; this.globalAlpha = oldAlpha * this.__starFadeFactor;
        this.__starFadeFactor = 1.0; var res = origFill.apply(this, arguments); this.globalAlpha = oldAlpha; return res;
      }
      return origFill.apply(this, arguments);
    };
    proto.fillText = function(text, x, y) {
      if (this.canvas && this.canvas.width > 200 && typeof text === 'string' && text.length <= 3) {
        if (!this.__orbesDomV110) recenserOrbesSoleilLune(this);
        var vis = visibiliteEtoile(this, (this.__txV110 || 0) + x, (this.__tyV110 || 0) + y, 7);
        if (vis <= 0.02) return;
        if (vis < 0.99) {
          var oldA = this.globalAlpha; this.globalAlpha = oldA * vis;
          var r = origFillText.apply(this, arguments); this.globalAlpha = oldA; return r;
        }
      }
      return origFillText.apply(this, arguments);
    };
  }
  /* activerOccultationSoleilLune désactivée sur les sourates pour la fluidité */

  function forcer(el, prop, val) {
    if (el && el.style && el.style.getPropertyValue(prop) !== val) el.style.setProperty(prop, val, 'important');
  }
  function definirTexteSansBoucle(el, val) {
    if (el && el.textContent !== val) el.textContent = val;
  }
  function contientArabe(str) {
    var s = str || '';
    for (var i = 0; i < s.length; i++) { var c = s.charCodeAt(i); if (c >= 1536 && c <= 1791) return true; }
    return false;
  }
  function estPetitNumero(str) {
    var s = (str || '').replace(/[\s\u200E\u200F\u061C#\.\-\(\):]/g, '');
    if (s.length < 1 || s.length > 3) return false;
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (!(c >= 48 && c <= 57) && !((c >= 1632 && c <= 1641) || (c >= 1776 && c <= 1785))) return false;
    }
    return true;
  }
  function extraireValeurPetitNumero(str) {
    if (!estPetitNumero(str)) return 0;
    var s = (str || '').replace(/[\s\u200E\u200F\u061C#\.\-\(\):]/g, ''), out = '';
    for (var i = 0; i < s.length; i++) {
      var c = s.charCodeAt(i);
      if (c >= 48 && c <= 57) out += s[i];
      else if (c >= 1632 && c <= 1641) out += String(c - 1632);
      else if (c >= 1776 && c <= 1785) out += String(c - 1776);
    }
    return parseInt(out, 10) || 0;
  }
  function courbeAppleMusic(x) { var v = Math.max(0, Math.min(1, x || 0)); return v * v * (3 - 2 * v); }
  function melangerRGB(r1, g1, b1, r2, g2, b2, t) {
    var k = Math.max(0, Math.min(1, t || 0));
    return 'rgb(' + Math.round(r1 + (r2 - r1) * k) + ', ' + Math.round(g1 + (g2 - g1) * k) + ', ' + Math.round(b1 + (b2 - b1) * k) + ')';
  }
  function nettoyerArabeBrut(s) { return (s || '').replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\s]/g, ''); }
  function normaliserArabeCle(str) {
    return nettoyerArabeBrut(str).replace(/[إأآٱ]/g, 'ا').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/ة/g, 'ه').replace(/ى/g, 'ي');
  }

  function obtenirCleVersetActuelDom() {
    var badge = document.getElementById('badgeNumEl');
    if (badge) { var m = (badge.textContent || '').match(/(\d+)\s*:\s*(\d+)/); if (m) return m[1] + ':' + m[2]; }
    if (typeof numSourateActuelle !== 'undefined' && typeof numVersetActuel !== 'undefined') return numSourateActuelle + ':' + numVersetActuel;
    var u = window.location.pathname.match(/sourate-(\d+)-verset-(\d+)/i);
    return u ? (u[1] + ':' + u[2]) : '';
  }

  function obtenirInfosSourateEtVerset() {
    var cle = obtenirCleVersetActuelDom(), parts = cle ? cle.split(':') : [];
    var s = parts.length === 2 ? parseInt(parts[0], 10) : (typeof numSourateActuelle !== 'undefined' ? Number(numSourateActuelle) : 1);
    var v = parts.length === 2 ? parseInt(parts[1], 10) : (typeof numVersetActuel !== 'undefined' ? Number(numVersetActuel) : 1);
    var totalV = (window.SOURATE_DATA && window.SOURATE_DATA.nbVersets) ? Number(window.SOURATE_DATA.nbVersets) : (document.getElementById('verseJumperSelect')?.options?.length || 1);
    return { s: s || 1, v: v || 1, totalV: Math.max(1, totalV || 1) };
  }

  function boutonEstActif(btn) {
    if (!btn) return false;
    if (btn.classList.contains('active') || btn.classList.contains('on') || btn.classList.contains('is-active') || btn.getAttribute('aria-pressed') === 'true') return true;
    // Uniquement le style inline posé par JS (ex: bouton Suivi), jamais getComputedStyle/:hover
    if (btn.style && btn.style.background && btn.style.background.indexOf('gradient') !== -1) return true;
    return false;
  }

  function legendeTajwidEstVisible() {
    var els = document.querySelectorAll('div, span');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.children.length <= 6 && (el.textContent || '').indexOf('Ghunnah') !== -1 && (el.textContent || '').indexOf('Qalqalah') !== -1) {
        var r = el.getBoundingClientRect();
        if (r.width > 40 && r.height > 8 && window.getComputedStyle(el).display !== 'none') return true;
      }
    }
    return false;
  }

  function trouverBoutonParTexte(mots) {
    var boutons = document.querySelectorAll('button');
    for (var i = 0; i < boutons.length; i++) {
      var b = boutons[i], t = (b.textContent || '').trim();
      for (var k = 0; k < mots.length; k++) if (t.indexOf(mots[k]) !== -1) return b;
    }
    return null;
  }
  function trouverBoutonMotAMot() {
    return document.getElementById('wbwToggleBtn') || trouverBoutonParTexte(['Mot à mot', 'Word by Word', 'Пословный', 'Palabra por', 'Wort für', 'Parola per', 'Kata demi', 'كلمة بكلمة']);
  }
  function trouverBoutonTajwid() { return trouverBoutonParTexte(['Tajw', 'Таджвид', 'تجويد']); }
  function estModeMotAMotActif() {
    if (typeof modeMotAMotActif === 'boolean') {
      return modeMotAMotActif && obtenirLanguePage() !== 'ar';
    }
    var btnWbw = document.getElementById('btnToggleWbw') || trouverBoutonMotAMot();
    return btnWbw ? btnWbw.classList.contains('active') : document.body.classList.contains('wbw-mode-on');
  }

  var wbwFontScale = 1.0;
  try {
    var savedScale = parseFloat(localStorage.getItem('wbw_font_scale_v110') || '1.0');
    if (savedScale >= 0.80 && savedScale <= 1.75) wbwFontScale = savedScale;
  } catch (e) {}

  function appliquerTailleSurMetaCartes() {
    if (!isFinite(wbwFontScale) || wbwFontScale < 0.80) wbwFontScale = 0.80;
    if (wbwFontScale > 1.75) wbwFontScale = 1.75;
    var hRem = (3.35 * wbwFontScale).toFixed(2) + 'rem';
    var arFont = 'calc(clamp(2.15rem, 3.6vw, 2.75rem) * ' + wbwFontScale.toFixed(2) + ')';
    var trFont = (0.92 * Math.pow(wbwFontScale, 0.78)).toFixed(3) + 'rem';
    var trMaxW = Math.round(145 * wbwFontScale) + 'px';
    document.documentElement.style.setProperty('--wbw-ar-size', arFont);
    document.documentElement.style.setProperty('--wbw-tr-size', trFont);
    for (var i = 0; i < cacheMetaCartes.length; i++) {
      var m = cacheMetaCartes[i];
      if (!m) continue;
      if (m.elAr) { forcer(m.elAr, 'min-height', hRem); forcer(m.elAr, 'line-height', hRem); forcer(m.elAr, 'font-size', arFont); }
      if (m.elTrad) { forcer(m.elTrad, 'font-size', trFont); forcer(m.elTrad, 'max-width', trMaxW); }
    }
    var stage = document.getElementById('wbwStageContainer');
    if (stage) {
      stage.querySelectorAll('.wbw-ar, .wbw-ar-v110').forEach(function(el) {
        forcer(el, 'font-size', arFont);
      });
      stage.querySelectorAll('.wbw-tr, .wbw-tr-v110').forEach(function(el) {
        forcer(el, 'font-size', trFont);
      });
    }
  }

  function estElementVersetNormal(el) {
    if (!el) return false;
    return el.id === 'arabicVerse' || el.id === 'arabicVerseEl' || el.id === 'frenchVerseEl' || el.classList.contains('arabic-glow-verse') || el.classList.contains('french-glow-verse');
  }

  function cacherGrilleMotAMotQuandInactif() {
    document.body.classList.add('wbw-instant-off');
    var banner = document.getElementById('wbwSensLectureBanner');
    if (banner) {
      forcer(banner, 'display', 'none');
      var g = banner.nextElementSibling;
      if (g && !estElementVersetNormal(g) && !g.classList.contains('stage-blue-nav')) forcer(g, 'display', 'none');
    }
    var stage = document.getElementById('wbwStageContainer');
    if (stage) forcer(stage, 'display', 'none');
    var cartesRestantes = document.querySelectorAll('.wbw-card-v110, .wbw-word-box, .wbw-card-unit');
    for (var i = 0; i < cartesRestantes.length; i++) {
      var p = cartesRestantes[i].parentElement;
      if (p && !estElementVersetNormal(p) && !p.classList.contains('verse-stage') && !p.classList.contains('stage-blue-nav')) {
        p.classList.add('wbw-grid-container-v110');
        forcer(p, 'display', 'none');
      }
    }
  }

  function extraireIndiceOrdreCarte(carte) {
    if (!carte) return 0;
    if (carte.dataset && carte.dataset.wbwOrd) return parseInt(carte.dataset.wbwOrd, 10) || 0;
    var attrNum = carte.getAttribute('data-word-num') || carte.getAttribute('data-widx') || carte.getAttribute('data-word-index') || carte.getAttribute('data-index');
    if (attrNum) {
      var nAttr = parseInt(attrNum, 10);
      if (!isNaN(nAttr) && nAttr >= 0) {
        carte.dataset.wbwOrd = String(nAttr + (carte.hasAttribute('data-widx') ? 1 : 0));
        return parseInt(carte.dataset.wbwOrd, 10);
      }
    }
    var tous = carte.querySelectorAll('*');
    for (var i = 0; i < tous.length; i++) {
      var v = extraireValeurPetitNumero(tous[i].textContent || '');
      if (v > 0) { carte.dataset.wbwOrd = String(v); return v; }
    }
    return 0;
  }

  function ordonnerCartesSensLecture(liste) {
    if (!liste || liste.length <= 1) return liste || [];
    var copie = liste.slice(), tousOntOrdre = true;
    for (var i = 0; i < copie.length; i++) if (!extraireIndiceOrdreCarte(copie[i])) { tousOntOrdre = false; break; }
    if (tousOntOrdre) copie.sort(function(a, b) { return extraireIndiceOrdreCarte(a) - extraireIndiceOrdreCarte(b); });
    return copie;
  }

  function grilleCorrespondAuVersetActuel(cartes) {
    if (!cartes || cartes.length === 0) return false;
    var cleDom = obtenirCleVersetActuelDom();
    if (cleDom && cleDom !== '19:1' && cartes.length === 1) {
      if (nettoyerArabeBrut(cartes[0].textContent || '').indexOf('كهيعص') !== -1) return false;
    }
    return true;
  }

  function obtenirCartesMotAMotUniversel() {
    if (!estModeMotAMotActif()) {
      cacherGrilleMotAMotQuandInactif();
      return [];
    }
    document.body.classList.remove('wbw-instant-off');
    var cartesDejaDom = document.querySelectorAll('.wbw-card-v110, .wbw-word-box, .wbw-card-unit');
    for (var k = 0; k < cartesDejaDom.length; k++) {
      var pk = cartesDejaDom[k].parentElement;
      if (pk && !estElementVersetNormal(pk) && !pk.classList.contains('verse-stage') && !pk.classList.contains('stage-blue-nav')) {
        pk.classList.add('wbw-grid-container-v110');
        forcer(pk, 'display', 'flex');
      }
    }
    var stage = document.getElementById('wbwStageContainer');
    if (stage) {
      forcer(stage, 'display', 'flex');
      var boxes = stage.querySelectorAll('.wbw-word-box, .wbw-card-unit, .wbw-card-v110');
      if (boxes && boxes.length >= 1) {
        var arr = Array.prototype.slice.call(boxes);
        if (grilleCorrespondAuVersetActuel(arr)) return ordonnerCartesSensLecture(arr);
      }
    }
    var banner = document.getElementById('wbwSensLectureBanner');
    if (banner && banner.nextElementSibling) {
      var g = banner.nextElementSibling;
      if (!estElementVersetNormal(g) && !g.classList.contains('stage-blue-nav')) {
        g.classList.add('wbw-grid-container-v110');
        forcer(g, 'display', 'flex');
        var ch = [];
        for (var i = 0; i < g.children.length; i++) {
          var c = g.children[i];
          if (c.tagName !== 'SCRIPT' && c.tagName !== 'STYLE' && contientArabe(c.textContent || '')) ch.push(c);
        }
        if (ch.length >= 1 && grilleCorrespondAuVersetActuel(ch)) return ordonnerCartesSensLecture(ch);
      }
    }
    if (typeof window.__obtenirCartesWBWOrig === 'function') {
      try {
        var orig = window.__obtenirCartesWBWOrig() || [];
        if (orig.length >= 1 && grilleCorrespondAuVersetActuel(orig)) return ordonnerCartesSensLecture(orig);
      } catch (e) {}
    }
    return [];
  }
  window.__obtenirCartesWBW = obtenirCartesMotAMotUniversel;

  var initDefautFait = false;

  function supprimerMaherEtForcerYasser() {
    var rpElements = document.querySelectorAll('.rp-item, [data-reciter], .rp-panel div, .rp-panel li, .rp-panel button');
    var itemYasser = null;
    for (var i = 0; i < rpElements.length; i++) {
      var it = rpElements[i];
      var txtIt = (it.textContent || '') + ' ' + (it.getAttribute('data-reciter') || '');
      if (it.children.length <= 4 && /maher|muaiqly|ماهر|Махер/i.test(txtIt)) {
        it.classList.add('maher-item-removed-v110');
        forcer(it, 'display', 'none');
        if (it.parentNode) { try { it.parentNode.removeChild(it); } catch (e) {} }
      } else if (!itemYasser && (it.classList.contains('rp-item') || it.hasAttribute('data-reciter')) && /yasser|dosari|dossary|dussary|الدوسري|Досари/i.test(txtIt)) {
        itemYasser = it;
      }
    }

    var selects = document.querySelectorAll('select');
    for (var s = 0; s < selects.length; s++) {
      var sel = selects[s];
      if (sel.classList.contains('wbw-audio-select-v110') || sel.classList.contains('khatm-reciter-select') || sel.id === 'verseJumperSelect') continue;
      for (var o = sel.options.length - 1; o >= 0; o--) {
        var optTxt = (sel.options[o].textContent || '') + ' ' + (sel.options[o].value || '');
        if (/maher|muaiqly|ماهر|Махер/i.test(optTxt)) sel.remove(o);
      }
      if (!window.__userPickedReciterManuallyV110) {
        var yasserIdx = -1;
        for (var y = 0; y < sel.options.length; y++) {
          var yTxt = (sel.options[y].textContent || '') + ' ' + (sel.options[y].value || '');
          if (/yasser|dosari|dossary|dussary|الدوسري|Досари/i.test(yTxt)) { yasserIdx = y; break; }
        }
        if (yasserIdx !== -1 && sel.selectedIndex !== yasserIdx) {
          sel.selectedIndex = yasserIdx;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }
    }

    if (window.__userPickedReciterManuallyV110) return;

    try {
      for (var k = 0; k < localStorage.length; k++) {
        var cle = localStorage.key(k);
        if (cle && /recit|sheikh|qari|lecteur|audio/i.test(cle)) {
          var val = localStorage.getItem(cle) || '';
          if (!/yasser|dosari|dossary|dussary/i.test(val)) {
            localStorage.setItem(cle, 'Yasser_Ad-Dussary_128kbps');
          }
        }
      }
    } catch (e) {}

    var rpBtn = document.querySelector('.rp-btn');
    if (rpBtn && itemYasser) {
      var txtBtn = rpBtn.textContent || '';
      if (!/yasser|dosari|dossary|dussary|الدوسري|Досари/i.test(txtBtn)) {
        itemYasser.click();
        var rpPanel = document.querySelector('.rp-panel');
        if (rpPanel) rpPanel.classList.remove('open');
        rpBtn.setAttribute('aria-expanded', 'false');
      }
    }
  }

  var TEXTES_AUDIO_MODAL_I18N = {
    fr: { btn: '🔁 Plage & Répétition', title: 'Audio', start: 'Début de la plage', end: 'Fin de la plage', repSel: 'Répéter la sélection', repAyah: 'Répéter le verset', none: 'Aucune', times: 'fois', inf: '∞ Infini', cancel: 'Annuler', stop: 'Arrêter la boucle', play: 'Lire' },
    en: { btn: '🔁 Audio Range', title: 'Audio', start: 'Start Range', end: 'End Range', repSel: 'Repeat selection', repAyah: 'Repeat Ayah', none: 'None', times: 'times', inf: '∞ Infinite', cancel: 'Cancel', stop: 'Stop Loop', play: 'Play' },
    es: { btn: '🔁 Rango y Repetición', title: 'Audio', start: 'Inicio del rango', end: 'Fin del rango', repSel: 'Repetir selección', repAyah: 'Repetir aleya', none: 'Ninguna', times: 'veces', inf: '∞ Infinito', cancel: 'Cancelar', stop: 'Detener bucle', play: 'Reproducir' },
    ar: { btn: '🔁 نطاق التكرار', title: 'الصوت والتكرار', start: 'بداية النطاق', end: 'نهاية النطاق', repSel: 'تكرار المقطع', repAyah: 'تكرار الآية', none: 'بدون', times: 'مرات', inf: '∞ بلا حدود', cancel: 'إلغاء', stop: 'إيقاف التكرار', play: 'تشغيل' },
    de: { btn: '🔁 Bereich & Wiederholung', title: 'Audio', start: 'Startbereich', end: 'Endbereich', repSel: 'Auswahl wiederholen', repAyah: 'Vers wiederholen', none: 'Keine', times: 'Mal', inf: '∞ Unendlich', cancel: 'Abbrechen', stop: 'Stoppen', play: 'Abspielen' },
    it: { btn: '🔁 Intervallo Audio', title: 'Audio', start: 'Inizio intervallo', end: 'Fine intervallo', repSel: 'Ripeti selezione', repAyah: 'Ripeti versetto', none: 'Nessuna', times: 'volte', inf: '∞ Infinito', cancel: 'Annulla', stop: 'Ferma ciclo', play: 'Riproduci' },
    id: { btn: '🔁 Rentang & Ulangi', title: 'Audio', start: 'Mulai Rentang', end: 'Akhir Rentang', repSel: 'Ulangi pilihan', repAyah: 'Ulangi Ayat', none: 'Tidak ada', times: 'kali', inf: '∞ Tak terbatas', cancel: 'Batal', stop: 'Hentikan', play: 'Putar' },
    ru: { btn: '🔁 Диапазон и повтор', title: 'Аудио', start: 'Начало диапазона', end: 'Конец диапазона', repSel: 'Повтор выбора', repAyah: 'Повтор аята', none: 'Нет', times: 'раз(а)', inf: '∞ Бесконечно', cancel: 'Отмена', stop: 'Остановить', play: 'Слушать' }
  };

  var etatAudioRange = { actif: false, sourate: 0, startV: 1, endV: 1, repeatSelMax: 1, repeatAyahMax: 1, compteurSel: 1, compteurAyah: 1 };

  function mettreAJourBoutonAudioRange() {
    var btn = document.getElementById('wbwAudioRangeBtnV110');
    if (!btn) return;
    var lang = obtenirLanguePage(), t = TEXTES_AUDIO_MODAL_I18N[lang] || TEXTES_AUDIO_MODAL_I18N.fr, info = obtenirInfosSourateEtVerset();
    if (etatAudioRange.actif && etatAudioRange.sourate === info.s) {
      btn.classList.add('active');
      var lblAyah = etatAudioRange.repeatAyahMax === -1 ? '∞' : (etatAudioRange.repeatAyahMax > 1 ? (etatAudioRange.compteurAyah + '/' + etatAudioRange.repeatAyahMax) : '');
      var lblSel = etatAudioRange.repeatSelMax === -1 ? '∞' : (etatAudioRange.repeatSelMax > 1 ? (etatAudioRange.compteurSel + '/' + etatAudioRange.repeatSelMax) : '');
      var details = [lblAyah ? ('v.' + lblAyah) : '', lblSel ? ('↻' + lblSel) : ''].filter(Boolean).join(' ');
      btn.textContent = '🔁 ' + info.s + ':' + etatAudioRange.startV + '➔' + etatAudioRange.endV + (details ? (' (' + details + ')') : '');
    } else {
      btn.classList.remove('active');
      btn.textContent = t.btn;
    }
  }

  function naviguerEtJouerVerset(numV) {
    if (typeof window.allerAuVerset === 'function') { window.allerAuVerset(numV, true); return; }
    var selJ = document.getElementById('verseJumperSelect');
    if (selJ && selJ.options.length >= numV) { selJ.selectedIndex = numV - 1; selJ.dispatchEvent(new Event('change', { bubbles: true })); }
    setTimeout(function() {
      var aud = document.getElementById('ayahAudio');
      if (aud && aud.paused) { var playBtn = document.getElementById('playSyncBtn'); if (playBtn) playBtn.click(); else aud.play().catch(function() {}); }
    }, 90);
  }

  function installerIntercepteurFinAudio() {
    var aud = document.getElementById('ayahAudio');
    if (!aud || aud.__wbwRangeHookedV110) return;
    aud.__wbwRangeHookedV110 = true;
    aud.addEventListener('ended', function(ev) {
      var info = obtenirInfosSourateEtVerset();
      if (!etatAudioRange.actif || etatAudioRange.sourate !== info.s) return;
      ev.stopImmediatePropagation();
      if ((etatAudioRange.repeatAyahMax === -1) || (etatAudioRange.compteurAyah < etatAudioRange.repeatAyahMax)) {
        etatAudioRange.compteurAyah++; mettreAJourBoutonAudioRange();
        window.__wbwResetDemande = true; aud.currentTime = 0; aud.play().catch(function() {}); return;
      }
      etatAudioRange.compteurAyah = 1;
      if (info.v < etatAudioRange.endV && info.v < info.totalV) { mettreAJourBoutonAudioRange(); naviguerEtJouerVerset(info.v + 1); return; }
      if ((etatAudioRange.repeatSelMax === -1) || (etatAudioRange.compteurSel < etatAudioRange.repeatSelMax)) {
        etatAudioRange.compteurSel++; mettreAJourBoutonAudioRange();
        if (info.v !== etatAudioRange.startV) naviguerEtJouerVerset(etatAudioRange.startV);
        else { window.__wbwResetDemande = true; aud.currentTime = 0; aud.play().catch(function() {}); }
        return;
      }
      etatAudioRange.actif = false; mettreAJourBoutonAudioRange();
      if (typeof arreterVisuel === 'function') { try { arreterVisuel(); } catch (e) {} }
    }, true);
  }

  function ouvrirModaleAudioRange() {
    var overlay = document.getElementById('wbwAudioRangeOverlayV110');
    if (!overlay) return;
    var lang = obtenirLanguePage(), t = TEXTES_AUDIO_MODAL_I18N[lang] || TEXTES_AUDIO_MODAL_I18N.fr, info = obtenirInfosSourateEtVerset();
    var startDef = (etatAudioRange.actif && etatAudioRange.sourate === info.s) ? etatAudioRange.startV : info.v;
    var endDef = (etatAudioRange.actif && etatAudioRange.sourate === info.s) ? etatAudioRange.endV : info.totalV;
    var repSelDef = (etatAudioRange.actif && etatAudioRange.sourate === info.s) ? etatAudioRange.repeatSelMax : 1;
    var repAyahDef = (etatAudioRange.actif && etatAudioRange.sourate === info.s) ? etatAudioRange.repeatAyahMax : 1;
    var optsStart = '', optsEnd = '';
    for (var i = 1; i <= info.totalV; i++) {
      optsStart += '<option value="' + i + '"' + (i === startDef ? ' selected' : '') + '>' + info.s + ':' + i + '</option>';
      optsEnd += '<option value="' + i + '"' + (i === endDef ? ' selected' : '') + '>' + info.s + ':' + i + '</option>';
    }
    var valeursRep = [{ val: 1, txt: t.none }, { val: 2, txt: '2 ' + t.times }, { val: 3, txt: '3 ' + t.times }, { val: 5, txt: '5 ' + t.times }, { val: 10, txt: '10 ' + t.times }, { val: -1, txt: t.inf }];
    var optsRepSel = '', optsRepAyah = '';
    for (var r = 0; r < valeursRep.length; r++) {
      var it = valeursRep[r];
      optsRepSel += '<option value="' + it.val + '"' + (it.val === repSelDef ? ' selected' : '') + '>' + it.txt + '</option>';
      optsRepAyah += '<option value="' + it.val + '"' + (it.val === repAyahDef ? ' selected' : '') + '>' + it.txt + '</option>';
    }
    var sheet = overlay.querySelector('.wbw-audio-sheet-v110');
    sheet.style.direction = lang === 'ar' ? 'rtl' : 'ltr';
    sheet.innerHTML =
      '<div class="wbw-audio-handle-v110"></div><div class="wbw-audio-title-v110">' + t.title + '</div>' +
      '<div class="wbw-audio-row-v110"><span class="wbw-audio-label-v110"><span class="wbw-audio-icon-v110">|&lt;</span> ' + t.start + '</span><select id="wbwStartRangeSelV110" class="wbw-audio-select-v110">' + optsStart + '</select></div>' +
      '<div class="wbw-audio-row-v110"><span class="wbw-audio-label-v110"><span class="wbw-audio-icon-v110">&gt;|</span> ' + t.end + '</span><select id="wbwEndRangeSelV110" class="wbw-audio-select-v110">' + optsEnd + '</select></div>' +
      '<div class="wbw-audio-row-v110"><span class="wbw-audio-label-v110"><span class="wbw-audio-icon-v110">↻</span> ' + t.repSel + '</span><select id="wbwRepSelV110" class="wbw-audio-select-v110">' + optsRepSel + '</select></div>' +
      '<div class="wbw-audio-row-v110"><span class="wbw-audio-label-v110"><span class="wbw-audio-icon-v110">↺</span> ' + t.repAyah + '</span><select id="wbwRepAyahV110" class="wbw-audio-select-v110">' + optsRepAyah + '</select></div>' +
      '<div class="wbw-audio-actions-v110"><button type="button" id="wbwAudioCancelBtnV110" class="wbw-audio-cancel-v110">' + (etatAudioRange.actif ? t.stop : t.cancel) + '</button><button type="button" id="wbwAudioPlayBtnV110" class="wbw-audio-play-v110">' + t.play + '</button></div>';
    var selS = document.getElementById('wbwStartRangeSelV110'), selE = document.getElementById('wbwEndRangeSelV110');
    selS.addEventListener('change', function() { if (parseInt(selE.value, 10) < parseInt(selS.value, 10)) selE.value = selS.value; });
    selE.addEventListener('change', function() { if (parseInt(selE.value, 10) < parseInt(selS.value, 10)) selS.value = selE.value; });
    document.getElementById('wbwAudioCancelBtnV110').addEventListener('click', function() {
      if (etatAudioRange.actif) { etatAudioRange.actif = false; var aud = document.getElementById('ayahAudio'); if (aud && !aud.paused) aud.pause(); mettreAJourBoutonAudioRange(); }
      overlay.classList.remove('open');
    });
    document.getElementById('wbwAudioPlayBtnV110').addEventListener('click', function() {
      var sVal = parseInt(selS.value, 10) || 1, eVal = Math.max(sVal, parseInt(selE.value, 10) || sVal);
      etatAudioRange.actif = true; etatAudioRange.sourate = info.s; etatAudioRange.startV = sVal; etatAudioRange.endV = eVal;
      etatAudioRange.repeatSelMax = parseInt(document.getElementById('wbwRepSelV110').value, 10) || 1;
      etatAudioRange.repeatAyahMax = parseInt(document.getElementById('wbwRepAyahV110').value, 10) || 1;
      etatAudioRange.compteurSel = 1; etatAudioRange.compteurAyah = 1;
      overlay.classList.remove('open'); mettreAJourBoutonAudioRange();
      var aud = document.getElementById('ayahAudio');
      if (info.v !== sVal) naviguerEtJouerVerset(sVal);
      else if (aud) {
        window.__wbwResetDemande = true; aud.currentTime = 0;
        if (aud.paused) { var playBtn = document.getElementById('playSyncBtn'); if (playBtn) playBtn.click(); else aud.play().catch(function() {}); }
      }
    });
    overlay.classList.add('open');
  }

  function assurerBoutonEtModaleAudioRange() {
    var estPageSourate = /sourate-\d+/i.test(window.location.pathname) || Boolean(document.querySelector('#arabicVerse, #arabicVerseEl, .arabic-glow-verse'));
    if (!estPageSourate) return;
    installerIntercepteurFinAudio();
    if (!document.getElementById('wbwAudioRangeOverlayV110')) {
      var ov = document.createElement('div'); ov.id = 'wbwAudioRangeOverlayV110'; ov.innerHTML = '<div class="wbw-audio-sheet-v110"></div>';
      ov.addEventListener('click', function(e) { if (e.target === ov) ov.classList.remove('open'); });
      document.body.appendChild(ov);
    }
    if (!document.getElementById('wbwAudioRangeBtnV110')) {
      var cible = trouverBoutonParTexte(['Bruit','Brown']) || trouverBoutonTajwid() || document.getElementById('replaySyncBtn');
      if (cible && cible.parentElement) {
        var btn = document.createElement('button'); btn.type = 'button'; btn.id = 'wbwAudioRangeBtnV110';
        btn.addEventListener('click', ouvrirModaleAudioRange);
        cible.parentElement.insertBefore(btn, cible.nextSibling);
      }
    }
    mettreAJourBoutonAudioRange();
  }

  function initialiserModesSurSourate() {
    supprimerMaherEtForcerYasser();
    assurerBoutonEtModaleAudioRange();
    if (initDefautFait) return;
    var estPageSourate = window.location.pathname.indexOf('sourate-') !== -1 || Boolean(document.querySelector('#arabicVerse, #arabicVerseEl, .arabic-glow-verse'));
    if (!estPageSourate) return;
    var btnWbw = trouverBoutonMotAMot(), btnTajwid = trouverBoutonTajwid();
    var btnSuivi = trouverBoutonParTexte(['Suivi', 'Follow', 'Слежение', 'Seguimiento', 'Verfolgen', 'Segui', 'Ikuti', 'تتبع']);
    if (!btnTajwid) return;
    initDefautFait = true;

    function forcerEtatInitial() {
      if (window.__userClickedModeBtnV115) return;
      supprimerMaherEtForcerYasser();
      if (btnWbw && boutonEstActif(btnWbw)) btnWbw.click();
      if (btnTajwid && (!boutonEstActif(btnTajwid) && !legendeTajwidEstVisible())) btnTajwid.click();
      if (btnSuivi && !boutonEstActif(btnSuivi)) btnSuivi.click();
      window.__wbwSuiviBoutonActif = true;
      cacherGrilleMotAMotQuandInactif();
    }
    forcerEtatInitial();
    setTimeout(forcerEtatInitial, 80);
    setTimeout(forcerEtatInitial, 260);
  }

  function masquerBlocProgressionSurSourate() {
    var kWidget = document.getElementById('khatmPlannerWidgetV77');
    if (kWidget && (/sourate-\d+/i.test(window.location.pathname) || document.querySelector('#arabicVerse, #arabicVerseEl, .arabic-glow-verse'))) {
      kWidget.classList.add('wbw-hide-khatm-on-surah'); forcer(kWidget, 'display', 'none');
    }
  }

  function gererMasquageDoublonVerset(cartes, grilleVisible) {
    var caches = document.querySelectorAll('.wbw-masquer-doublon-v104, .wbw-masquer-doublon-v105, .wbw-masquer-doublon-v106, .wbw-masquer-doublon-v107, .wbw-masquer-doublon-v108, .wbw-masquer-doublon-v109, .wbw-masquer-doublon-v110, .wbw-masquer-doublon-v111, .wbw-masquer-doublon-v112, .wbw-masquer-traduction-bas');
    if (!grilleVisible || !cartes || cartes.length < 1 || !estModeMotAMotActif()) {
      for (var c = 0; c < caches.length; c++) {
        caches[c].classList.remove('wbw-masquer-doublon-v110', 'wbw-masquer-traduction-bas');
        caches[c].style.removeProperty('display');
      }
      var vNorms = document.querySelectorAll('#arabicVerseEl, #arabicVerse, .arabic-glow-verse');
      for (var v = 0; v < vNorms.length; v++) { vNorms[v].classList.remove('wbw-masquer-doublon-v110'); forcer(vNorms[v], 'display', 'block'); }
      if (obtenirLanguePage() !== 'ar') {
        var fNorms = document.querySelectorAll('#frenchVerseEl, .french-glow-verse');
        for (var f = 0; f < fNorms.length; f++) { fNorms[f].classList.remove('wbw-masquer-doublon-v110'); forcer(fNorms[f], 'display', 'block'); }
      }
      return;
    }
    var grille = cartes[0].parentElement, boite = grille ? grille.parentElement : null;
    if (!boite) return;
    var tous = boite.querySelectorAll('p, div, h1, h2, h3, h4');
    for (var i = 0; i < tous.length; i++) {
      var el = tous[i];
      if (el === grille || el.id === 'wbwSensLectureBanner' || el.contains(grille) || grille.contains(el)) continue;
      if (el.querySelector('button') || el.tagName === 'BUTTON' || el.classList.contains('stage-blue-nav') || el.classList.contains('sync-progress-track')) continue;
      var t = (el.textContent || '').trim();
      if (estElementVersetNormal(el) || /^\d+\s*[\.:\-]/.test(t) || el.tagName === 'P') {
        el.classList.add('wbw-masquer-doublon-v110'); forcer(el, 'display', 'none');
      }
    }
  }

  var tableMuqattaat = { 'الم': 'Alif Lam Mim', 'المص': 'Alif Lam Mim Sad', 'الر': 'Alif Lam Ra', 'المر': 'Alif Lam Mim Ra', 'كهيعص': 'Kaf Ha Ya ʿAyn Sad', 'طه': 'Ta Ha', 'طسم': 'Ta Sin Mim', 'طس': 'Ta Sin', 'يس': 'Ya Sin', 'ص': 'Sad', 'حم': 'Ha Mim', 'عسق': 'ʿAyn Sin Qaf', 'حمعسق': 'Ha Mim ʿAyn Sin Qaf', 'ق': 'Qaf', 'ن': 'Nun' };

  // Purge automatique des anciens caches corrompus (v64 / v65 / v117 / v120)
  try {
    localStorage.removeItem('cache_wbw_exact_v64');
    localStorage.removeItem('cache_wbw_exact_v65');
    localStorage.removeItem('cache_wbw_exact_v120');
    localStorage.removeItem('wbw_tr_cache_v117');
    localStorage.removeItem('wbw_tr_cache_v120');
    if(!localStorage.getItem('wbw_fr_static_v1')){localStorage.removeItem('cache_wbw_exact_v125');localStorage.removeItem('wbw_tr_cache_v125');localStorage.setItem('wbw_fr_static_v1','1');}
  } catch (e) {}

  // Chargement unique du lexique statique vérifié (/lexique-wbw-fr.json)
  var lexiqueStatiqueFr = null;
  var promesseLexiqueFr = null;
  function chargerLexiqueStatiqueFr() {
    if (lexiqueStatiqueFr) return Promise.resolve(lexiqueStatiqueFr);
    if (!promesseLexiqueFr) {
      promesseLexiqueFr = fetch('/lexique-wbw-fr.json?v=41')
        .then(function(r) { return r.ok ? r.json() : null; })
        .then(function(d) {
          if (d && (d.en || d.ar || d.versets)) lexiqueStatiqueFr = d;
          return lexiqueStatiqueFr;
        })
        .catch(function() { return null; });
    }
    return promesseLexiqueFr;
  }
  chargerLexiqueStatiqueFr();
  // __WBW_FR_STATIC_V1__
  var cacheWbwFrSourate={},promesseWbwFrSourate={};
  function chargerWbwFrSourate(n){/* CT_WBW_NOFR_V45 */ if(/^(de|it|id|ru)$/i.test(typeof window.__getCtTrueLang==='function'?window.__getCtTrueLang():''))return Promise.resolve(null);if(!n)return Promise.resolve(null);if(Object.prototype.hasOwnProperty.call(cacheWbwFrSourate,n))return Promise.resolve(cacheWbwFrSourate[n]);if(!promesseWbwFrSourate[n]){promesseWbwFrSourate[n]=fetch('/assets/wbw-fr/'+encodeURIComponent(n)+'.json?v=4').then(function(r){return r.ok?r.json():null;}).then(function(d){cacheWbwFrSourate[n]=(d&&typeof d==='object')?d:null;return cacheWbwFrSourate[n];}).catch(function(){cacheWbwFrSourate[n]=null;return null;});}return promesseWbwFrSourate[n];}
  try{var mS=(location&&location.pathname)?location.pathname.match(/sourate-(\d+)-verset-/i):null;if(mS&&mS[1])chargerWbwFrSourate(mS[1]);}catch(e){}

  function estMotArabePluriel(arNorm) {
    return /(تم|كم|وا|ون|ين|هم|هن|تن|نا)$/.test(arNorm);
  }

  function estVerbeArabeInaccompli3Pl(arNorm) {
    return /^(و|ف|ل)?ي.{2,}ون$/.test(arNorm);
  }

  function estVerbeArabeInaccompli2Pl(arNorm) {
    return /^(و|ف|ل)?ت.{2,}ون$/.test(arNorm);
  }

  function estVerbeArabePasse3Pl(arNorm) {
    return /وا$/.test(arNorm) && arNorm.length >= 4;
  }

  function normaliserCleEnLexique(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/^\(is\)\s*/i, '')
      .replace(/^\(are\)\s*/i, '')
      .replace(/^\(the\)\s+/i, 'the ')
      .replace(/[\[\]\(\)]/g, '')
      .replace(/[.,;:!?"]+$/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim();
  }

  function estDejaFrancaisSansAccent(str) {
    var s = (str || '').toLowerCase().trim();
    if (!s) return false;
    if (/[àâäéèêëîïôöùûüçœæ]/i.test(s)) return true;
    return /^(ceux qui|celui qui|celle qui|ceux-la|qui|que|et de ce que|de ce que|et ce que|ce que|croient|disent|font|sont|savent|voient|entendent|accomplissent|et accomplissent|et|ou|ni|mais|car|dans|sur|sous|pour|par|avec|sans|vers|chez|de|du|des|le|la|les|un|une|au|aux|mon|ton|son|ma|ta|sa|mes|tes|ses|notre|votre|leur|leurs|nous|vous|ils|elles|lui|eux|seigneur|livre|doute|pieux|guide|jour|nuit|terre|cieux|ciel|allah|dieu|salat|zakat|chemin|droit|louange|monde|mondes|certes|point|aucun|avant|apres|toi|moi|soi|ici-bas)(\s+[a-z'-]+){0,3}$/i.test(s);
  }

  function desambiguiserAnglaisCoranique(enBrut, arNorm) {
    var s = normaliserCleEnLexique(enBrut)
      .replace(/\bthou art\b/gi, 'you are')
      .replace(/\bthou hast\b/gi, 'you have')
      .replace(/\bthou\b/gi, 'you')
      .replace(/\bthee\b/gi, 'you')
      .replace(/\bthy\b/gi, 'your')
      .replace(/\bthine\b/gi, 'yours')
      .replace(/\bye\b/gi, 'you')
      .replace(/\bhath\b/gi, 'has')
      .replace(/\bhast\b/gi, 'have')
      .replace(/\bunto\b/gi, 'to')
      .replace(/\bverily\b/gi, 'indeed');
    if (/^(the\s+)?like(\s+of)?\s+(it|him|them|this|that)$/i.test(s)) return 'similar to it';
    s = s.replace(/\band\s+out\s+of\s+what\b/gi, 'and from that which')
         .replace(/\bout\s+of\s+what\b/gi, 'from that which')
         .replace(/\band\s+from\s+what\b/gi, 'and from that which')
         .replace(/\bfrom\s+what\b/gi, 'from that which');
    s = s.replace(/\bour\s+verses\b/gi, 'Our Quranic verses').replace(/\bverses\b/gi, 'Quranic verses');
    s = s.replace(/\bour\s+slave\b/gi, 'Our servant').replace(/\bhis\s+slave\b/gi, 'His servant').replace(/\bslaves\b/gi, 'servants').replace(/\bslave\b/gi, 'servant');
    s = s.replace(/\ba\s+chapter\b/gi, 'a Surah');
    if (estMotArabePluriel(arNorm)) {
      s = s.replace(/\byou\s+are\b/gi, 'you all are').replace(/\byou\s+were\b/gi, 'you all were');
    }
    if (estVerbeArabeInaccompli3Pl(arNorm) && !/^(they|those|who|he|she|we|you|i|in|on|of|for|the|a|an|to|with|not|no)\b/i.test(s)) {
      s = /^and\s+/i.test(s) ? s.replace(/^and\s+/i, 'and they ') : ('they ' + s);
    } else if (estVerbeArabeInaccompli2Pl(arNorm) && !/^(you|they|we|he|she|i|in|on|of|for|the|a|an|to|with|not|no)\b/i.test(s)) {
      s = /^and\s+/i.test(s) ? s.replace(/^and\s+/i, 'and you all ') : ('you all ' + s);
    }
    return s;
  }

  function chercherDansLexiqueStatiqueFr(sourceEn, arNorm, cleVerset, idxMot, totalMots) {
    if (!lexiqueStatiqueFr) return '';
    // 1. Verset certifié mot-à-mot
    if (cleVerset && idxMot >= 0 && lexiqueStatiqueFr.versets && lexiqueStatiqueFr.versets[cleVerset]) {
      var tab = lexiqueStatiqueFr.versets[cleVerset];
      if ((!totalMots || tab.length === totalMots) && tab[idxMot]) return tab[idxMot];
    }
    // 2. Forme arabe strictement univoque
    if (arNorm && lexiqueStatiqueFr.ar && lexiqueStatiqueFr.ar[arNorm]) {
      return lexiqueStatiqueFr.ar[arNorm];
    }
    // 3. Glose anglaise Quran.com (avec variantes morphologiques pour les verbes pluriels)
    var enCle = normaliserCleEnLexique(sourceEn);
    if (enCle && lexiqueStatiqueFr.en) {
      /* WBW_MORPH_DISAMBIG_V1 */
      if (arNorm) {
        // Collision بكم (بُكْمٌ muets vs بِكُمْ par vous) + pluriels brisés صم / عمي
        if (arNorm === 'بكم') return /\b(dumb|mute)\b/i.test(enCle) ? 'muets' : 'par vous';
        if (arNorm === 'وبكم' && /\b(dumb|mute)\b/i.test(enCle)) return 'et muets';
        if (arNorm === 'صم' && /\bdeaf\b/i.test(enCle)) return 'sourds';
        if (arNorm === 'عمي' && /\bblind\b/i.test(enCle)) return 'aveugles';
        if ((arNorm === 'اعمي' || arNorm === 'الاعمي') && /\bblind\b/i.test(enCle)) return arNorm === 'الاعمي' ? "l'aveugle" : 'aveugle';

        // Désambiguïsation du verbe dire (قُلْ Dis vs يَقُولُ dit vs يَقُولُونَ disent)
        if (/^(and |but |then |so )?say(s)?$/i.test(enCle)) {
          var prefFr = /^and /i.test(enCle) ? 'et ' : (/^but /i.test(enCle) ? 'mais ' : (/^then /i.test(enCle) ? 'puis ' : (/^so /i.test(enCle) ? 'alors ' : '')));
          if (/^(و|ف)?قل$/.test(arNorm)) return prefFr ? (prefFr + 'dis') : 'Dis';
          if (/^(و|ف)?يقول$/.test(arNorm)) return prefFr + 'dit';
          if (/^(و|ف)?يقول(ون|وا)$/.test(arNorm)) return prefFr + 'ils disent';
          if (/^(و|ف)?تقول$/.test(arNorm)) return prefFr + 'tu dis';
          if (/^(و|ف)?تقول(ون|وا)$/.test(arNorm)) return prefFr + 'vous dites';
          if (/^(و|ف)?نقول$/.test(arNorm)) return prefFr + 'nous disons';
          if (/^(و|ف)?اقول$/.test(arNorm)) return prefFr + 'je dis';
          if (/^(و|ف)?قالوا$/.test(arNorm)) return prefFr + 'ils dirent';
          if (/^(و|ف)?قال$/.test(arNorm)) return prefFr + 'il dit';
        }
      }
      if (estVerbeArabeInaccompli3Pl(arNorm)) {
        var clePl3 = /^and\s+/i.test(enCle) ? enCle.replace(/^and\s+/i, 'and they ') : ('they ' + enCle);
        if (lexiqueStatiqueFr.en[clePl3]) return lexiqueStatiqueFr.en[clePl3];
      }
      if (estVerbeArabePasse3Pl(arNorm) && enCle === 'believe') return 'ont cru';
      if (estVerbeArabeInaccompli2Pl(arNorm) && enCle === 'believe') return 'vous croyez';
      if (lexiqueStatiqueFr.en[enCle]) return lexiqueStatiqueFr.en[enCle];
      // Retirer un "and " en tête pour réutiliser la glose de base
      if (/^and\s+/.test(enCle)) {
        var sansAnd = enCle.replace(/^and\s+/, '');
        if (lexiqueStatiqueFr.en[sansAnd]) return 'et ' + lexiqueStatiqueFr.en[sansAnd];
      }
    }
    return '';
  }

  function corrigerFrancaisSelonMorphologieArabe(tr, arNorm) {
    var out = (tr || '').trim();
    if (/^j.aime\s+ça$/i.test(out)) return 'semblable à ceci';
    if (/^ici$/i.test(out) && (arNorm === 'الذين' || arNorm === 'الذي')) return arNorm === 'الذين' ? 'Ceux qui' : 'Celui qui';
    out = out.replace(/^et\s+de\s+quoi$/i, 'et de ce que').replace(/^de\s+quoi$/i, 'de ce que');
    out = out.replace(/\bdans\s+nos\s+vers\b/gi, 'en Nos versets').replace(/\bnos\s+vers\b/gi, 'Nos versets');
    out = out.replace(/\bnotre\s+esclave\b/gi, 'Notre serviteur').replace(/\bson\s+esclave\b/gi, 'Son serviteur');
    out = out.replace(/\bun\s+chapitre\b/gi, 'une sourate');
    if (estMotArabePluriel(arNorm)) {
      if (/^crois$/i.test(out)) return 'croient';
      if (/^et\s+crois$/i.test(out)) return 'et croient';
      if (/^établis$/i.test(out)) return 'accomplissent';
      if (/^et\s+établis$/i.test(out)) return 'et accomplissent';
      if (/^tu\s+es$/i.test(out)) return 'vous êtes';
      if (/^tu\s+étais$/i.test(out)) return 'vous étiez';
      if (/^et\s+appelle$/i.test(out)) return 'et appelez';
      if (/^véridique$/i.test(out)) return 'véridiques';
      out = out.replace(/^tu\s+/i, 'vous ');
    }
    return out;
  }

  var cacheTradMots = {};
  try { cacheTradMots = JSON.parse(localStorage.getItem('wbw_tr_cache_v125') || '{}'); } catch (e) {}
  var enCoursTrad = {}, prochainEssaiTrad = {};

  function obtenirLanguePage() {
    var p = new URLSearchParams(window.location.search).get('lang');
    return p ? p.slice(0, 2).toLowerCase() : ((document.documentElement.lang || 'fr').slice(0, 2).toLowerCase() || 'fr');
  }

  function nettoyerEtTraduireMotUneFois(elTrad, elAr, lang, forcerRetraduction) {
    if (!elTrad) return;
    if (elTrad.dataset.wbwManual === '1') {
      if (elTrad.dataset.wbwTrFinal && elTrad.textContent !== elTrad.dataset.wbwTrFinal) {
        definirTexteSansBoucle(elTrad, elTrad.dataset.wbwTrFinal);
      }
      return;
    }
    /* CT_WBW_HARDSTOP_V56 */ if (/^(de|it|id|ru)$/i.test(typeof window.__getCtTrueLang === 'function' ? window.__getCtTrueLang() : '')) { return; }
    if (/* CT_WBW_SKIP_V45 */ ((/^(de|it|id|ru)$/i.test(typeof window.__getCtTrueLang === 'function' ? window.__getCtTrueLang() : '')) || (elTrad.dataset.wbwTrLock === '1' && /^(de|it|id|ru)$/i.test(elTrad.dataset.wbwTrOk || '')) || (!forcerRetraduction && elTrad.dataset.wbwTrOk === lang && elTrad.dataset.wbwTrLock === '1'))) {
      if (elTrad.dataset.wbwTrFinal && elTrad.textContent !== elTrad.dataset.wbwTrFinal) {
        definirTexteSansBoucle(elTrad, elTrad.dataset.wbwTrFinal);
      }
      return;
    }

    var brutDom = (elTrad.textContent || '').trim();
    var sourceEn = (elTrad.dataset.wbwEn || '').trim();
    var brut = sourceEn || brutDom;
    var txtAr = elAr ? (elAr.textContent || '') : '';
    var arPur = nettoyerArabeBrut(txtAr), arNorm = normaliserArabeCle(txtAr);

    function figerTraduction(valFinale) {
      definirTexteSansBoucle(elTrad, valFinale);
      elTrad.dataset.wbwTrFinal = valFinale;
      elTrad.dataset.wbwTrOk = lang;
      elTrad.dataset.wbwTrLock = '1';
    }

    if (tableMuqattaat[arPur]) { figerTraduction(tableMuqattaat[arPur]); return; }
    if (!brut) return;

    if (brut.indexOf('_') !== -1) {
      brut = brut.split('_').join(' ').replace(/\s{2,}/g, ' ').trim();
      if (!sourceEn) definirTexteSansBoucle(elTrad, brut);
    }
    var __tlE2 = (typeof window.__getCtTrueLang === 'function' ? String(window.__getCtTrueLang() || '').toLowerCase() : '');
    if (/^(fr|en|es|de|it|id|ru|ar)$/.test(__tlE2)) lang = __tlE2;

    var carteParent = elTrad.parentElement;
    var idxMot = (carteParent && carteParent.dataset && carteParent.dataset.wbwOrd) ? (parseInt(carteParent.dataset.wbwOrd, 10) - 1) : -1;
    var cleVerset = obtenirCleVersetActuelDom();

    var __ixDom = idxMot;
    if (__ixDom < 0 && carteParent && carteParent.parentElement) {
      var __csDom = carteParent.parentElement.querySelectorAll('.wbw-word-box,.wbw-card-v110,.wbw-card-unit');
      for (var __ciDom = 0; __ciDom < __csDom.length; __ciDom++) {
        if (__csDom[__ciDom] === carteParent) { __ixDom = __ciDom; break; }
      }
    }
    var __enOrigE2 = (__ixDom >= 0 && Array.isArray(window.__wbwMotsCourants) && window.__wbwCleVersetActuelle === cleVerset && window.__wbwMotsCourants[__ixDom] && window.__wbwMotsCourants[__ixDom].translation && window.__wbwMotsCourants[__ixDom].translation.text)
      ? String(window.__wbwMotsCourants[__ixDom].translation.text).trim()
      : '';
    if (__enOrigE2 && lang !== 'ar') brut = __enOrigE2;

    if (lang === 'en' || lang === 'ar') { figerTraduction(brut); return; }

    /* CT_WBW_LOCAL_4LANGS_E2_V53 */
    if (/^(fr|de|it|id)$/.test(lang) && cleVerset) {
      var __sN53 = String(cleVerset).split(':')[0];
      var __k53 = lang + ':' + __sN53;
      window.__cacheWbwLocalLang = window.__cacheWbwLocalLang || {};
      window.__promWbwLocalLang = window.__promWbwLocalLang || {};
      if (__sN53 && !Object.prototype.hasOwnProperty.call(window.__cacheWbwLocalLang, __k53)) {
        (window.__promWbwLocalLang[__k53] || (window.__promWbwLocalLang[__k53] = fetch('/assets/wbw-' + lang + '/' + encodeURIComponent(__sN53) + '.json?v=4')
          .then(function(r) { return r.ok ? r.json() : null; })
          .then(function(d) { window.__cacheWbwLocalLang[__k53] = (d && typeof d === 'object') ? d : null; return window.__cacheWbwLocalLang[__k53]; })
          .catch(function() { window.__cacheWbwLocalLang[__k53] = null; return null; })))
          .then(function() {
            var __cur53 = (typeof window.__getCtTrueLang === 'function' ? String(window.__getCtTrueLang() || '').toLowerCase() : '') || obtenirLanguePage();
            if (elTrad && elTrad.isConnected && __cur53 === lang) nettoyerEtTraduireMotUneFois(elTrad, elAr, lang, true);
          });
        return;
      }
      var __d53 = __sN53 ? window.__cacheWbwLocalLang[__k53] : null;
      var __arr53 = __d53 && __d53[cleVerset];
      var __nbC53 = (Array.isArray(window.__wbwMotsCourants) && window.__wbwCleVersetActuelle === cleVerset)
        ? window.__wbwMotsCourants.length
        : (carteParent && carteParent.parentElement ? carteParent.parentElement.querySelectorAll('.wbw-word-box,.wbw-card-v110,.wbw-card-unit').length : 0);
      if (Array.isArray(__arr53) && __ixDom >= 0 && __ixDom < __arr53.length && (!__nbC53 || __arr53.length === __nbC53)) {
        var __tr53 = String(__arr53[__ixDom] || '').trim();
        if (__tr53) { figerTraduction(__tr53); return; }
      }
    }
    if ((lang === 'ru' || lang === 'es') && cleVerset && __ixDom >= 0 && window.__cacheWbwFullLang) {
      var __arrFull53 = window.__cacheWbwFullLang[lang + ':' + cleVerset];
      if (Array.isArray(__arrFull53) && __arrFull53[__ixDom]) {
        figerTraduction(String(__arrFull53[__ixDom]).trim());
        return;
      }
    }
    if (lang === 'fr' && !lexiqueStatiqueFr) {
      chargerLexiqueStatiqueFr().then(function() {
        if (elTrad && elTrad.isConnected && obtenirLanguePage() === 'fr') {
          nettoyerEtTraduireMotUneFois(elTrad, elAr, 'fr', true);
        }
      });
      return;
    }

    if (lang === 'fr') {
      var nbMotsVerset = (Array.isArray(window.__wbwMotsCourants) && window.__wbwCleVersetActuelle === cleVerset) ? window.__wbwMotsCourants.length : (carteParent && carteParent.parentElement ? carteParent.parentElement.querySelectorAll('.wbw-word-box, .wbw-card-v110, .wbw-card-unit').length : 0);
      var trLex = chercherDansLexiqueStatiqueFr(sourceEn || brutDom, arNorm, cleVerset, idxMot, nbMotsVerset);
      if (trLex) {
        figerTraduction(trLex);
        return;
      }
    }

    if (!sourceEn && elTrad.dataset.wbwBatchOk === lang && brutDom) {
      figerTraduction(lang === 'fr' ? corrigerFrancaisSelonMorphologieArabe(brutDom, arNorm) : brutDom);
      return;
    }

    // Ne jamais renvoyer un texte déjà en français (même sans accent) vers sl=en
    if (lang === 'fr' && !sourceEn && estDejaFrancaisSansAccent(brutDom)) {
      figerTraduction(corrigerFrancaisSelonMorphologieArabe(brutDom, arNorm));
      return;
    }

    var cleMin = normaliserCleEnLexique(brut);
    var cle = lang + ':' + arNorm + ':' + cleMin;
    if (cacheTradMots[cle]) {
      var valCache = lang === 'fr' ? corrigerFrancaisSelonMorphologieArabe(cacheTradMots[cle], arNorm) : cacheTradMots[cle];
      figerTraduction(valCache);
      return;
    }

    if (enCoursTrad[cle] || Date.now() < (prochainEssaiTrad[cle] || 0)) return;
    enCoursTrad[cle] = true;

    var propreEn = desambiguiserAnglaisCoranique(brut, arNorm);

    function lancerFallbackGtx() {
      fetch('https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=' + encodeURIComponent(lang) + '&dt=t&q=' + encodeURIComponent(propreEn))
        .then(function(r) { return r.ok ? r.json() : Promise.reject(new Error('HTTP')); })
        .then(function(d) {
          if (d && d[0] && d[0][0] && d[0][0][0]) {
            var tr = d[0].map(function(x) { return x[0] || ''; }).join('').trim();
            if (tr) {
              if (lang === 'fr') {
                tr = corrigerFrancaisSelonMorphologieArabe(tr, arNorm);
              }
              cacheTradMots[cle] = tr;
              try { localStorage.setItem('wbw_tr_cache_v125', JSON.stringify(cacheTradMots)); } catch (e) {}
              if (elTrad && elTrad.isConnected && (((typeof window.__getCtTrueLang === 'function' ? String(window.__getCtTrueLang() || '').toLowerCase() : '') || obtenirLanguePage()) === lang)) {
                figerTraduction(tr);
              }
            }
          }
        })
        .catch(function() { prochainEssaiTrad[cle] = Date.now() + 15000; })
        .finally(function() { delete enCoursTrad[cle]; });
    }

    if ((lang === 'ru' || lang === 'de' || lang === 'id') && typeof numSourateActuelle !== 'undefined' && typeof numVersetActuel !== 'undefined') {
      window.__qdcNativeWbw = window.__qdcNativeWbw || {};
      var vkNat = numSourateActuelle + ':' + numVersetActuel + ':' + lang;
      if (window.__qdcNativeWbw[vkNat] && window.__qdcNativeWbw[vkNat][arNorm]) {
        var trNat = window.__qdcNativeWbw[vkNat][arNorm];
        cacheTradMots[cle] = trNat;
        figerTraduction(trNat);
        delete enCoursTrad[cle];
        return;
      }
      if (!window.__qdcNativeWbw['req_' + vkNat]) {
        window.__qdcNativeWbw['req_' + vkNat] = fetch('https://api.quran.com/api/v4/verses/by_key/' + numSourateActuelle + ':' + numVersetActuel + '?language=' + lang + '&words=true&word_fields=text_uthmani,translation')
          .then(function(r) { return r.ok ? r.json() : null; })
          .then(function(dNat) {
            var mapNat = {};
            if (dNat && dNat.verse && Array.isArray(dNat.verse.words)) {
              dNat.verse.words.forEach(function(wNat) {
                if (wNat && wNat.text_uthmani && wNat.translation && wNat.translation.text) {
                  mapNat[normaliserArabeCle(wNat.text_uthmani)] = wNat.translation.text.trim();
                }
              });
            }
            window.__qdcNativeWbw[vkNat] = mapNat;
            return mapNat;
          }).catch(function() { return {}; });
      }
      window.__qdcNativeWbw['req_' + vkNat].then(function(mapNat) {
        if (mapNat && mapNat[arNorm]) {
          var trOfficiel = mapNat[arNorm];
          cacheTradMots[cle] = trOfficiel;
          try { localStorage.setItem('wbw_tr_cache_v125', JSON.stringify(cacheTradMots)); } catch (e) {}
          if (elTrad && elTrad.isConnected && (((typeof window.__getCtTrueLang === 'function' ? String(window.__getCtTrueLang() || '').toLowerCase() : '') || obtenirLanguePage()) === lang)) figerTraduction(trOfficiel);
          delete enCoursTrad[cle];
        } else {
          lancerFallbackGtx();
        }
      });
      return;
    }

    lancerFallbackGtx();
  }

  var cacheMetaCartes = [], derniereSigPreparation = '', lissageE = [], lissageB = [];
  var modeContrasteSuivi = 0, maxIdxAtteintVerset = -1, dernierTempsAudio = 0, derniereCleVersetVue = '', dernierTimestampRaf = 0;
  var idxMotEnCoursCache = -1, debutTempsMotActuel = 0, idxMotForceDebut = -1, expIdxMotForce = 0, tempsDebutReelObserve = {};

  if (!window.__captureClickScrubEtRacineV110) {
    window.__captureClickScrubEtRacineV110 = true;
    window.addEventListener('click', function(e) {
      var surScrub = e.target && e.target.closest && e.target.closest('.wbw-scrub-wrap');
      if (surScrub) {
        e.stopPropagation(); e.stopImmediatePropagation(); e.preventDefault();
        return false;
      }
      var carteCliquee = e.target && e.target.closest ? e.target.closest('.wbw-card-v110, .wbw-word-box, .wbw-card-unit') : null;
      if (carteCliquee) {
        e.stopPropagation(); e.stopImmediatePropagation(); e.preventDefault();
        var idxCarte = (parseInt(carteCliquee.dataset.wbwOrd, 10) || 0) - 1;
        if (idxCarte < 0 && carteCliquee.parentElement) {
          idxCarte = Array.prototype.slice.call(carteCliquee.parentElement.querySelectorAll('.wbw-card-v110, .wbw-word-box, .wbw-card-unit')).indexOf(carteCliquee);
        }
        if (idxCarte < 0) idxCarte = 0;
        if (window.__wbwAudioClickPro && window.__wbwAudioClickPro.estVersetEnLecture()) {
          window.__wbwAudioClickPro.stopper();
          window.__wbwAudioClickPro.flasherSaut(carteCliquee);
          allerAuDebutDuMot(idxCarte);
        } else if (window.__wbwAudioClickPro) {
          window.__wbwAudioClickPro.jouer(carteCliquee, idxCarte);
        }
        return false;
      }
      var motNormalClique = e.target && e.target.closest ? e.target.closest('.inline-clickable-word, .ar-word-follow') : null;
      if (motNormalClique) {
        e.stopPropagation(); e.stopImmediatePropagation(); e.preventDefault();
        var pCont = motNormalClique.parentElement;
        var tousM = pCont ? Array.prototype.slice.call(pCont.querySelectorAll('.inline-clickable-word, .ar-word-follow')) : [];
        var idxM = tousM.indexOf(motNormalClique);
        if (idxM >= 0 && window.__wbwAudioClickPro) {
          if (window.__wbwAudioClickPro.estVersetEnLecture()) {
            window.__wbwAudioClickPro.stopper();
            window.__wbwAudioClickPro.flasherSaut(motNormalClique);
            window.__wbwAudioClickPro.sauterMotClassique(idxM, tousM.length);
          } else {
            window.__wbwAudioClickPro.jouer(motNormalClique, idxM);
          }
        }
        return false;
      }
      if (e.isTrusted && e.target && e.target.closest && e.target.closest('.rp-item')) {
        window.__userPickedReciterManuallyV110 = true;
      }
      var btn = e.target && e.target.closest ? e.target.closest('button') : null;
      if (btn) {
        if (e.isTrusted && !btn.classList.contains('rp-btn')) {
          window.__userClickedModeBtnV115 = true;
        }
        var txt = (btn.textContent || '').replace(/\s+/g, '');
        if (txt === 'A+' || txt === 'A＋') {
          wbwFontScale = Math.min(1.75, Math.round((wbwFontScale + 0.12) * 100) / 100);
          try { localStorage.setItem('wbw_font_scale_v110', String(wbwFontScale)); } catch (err) {}
          appliquerTailleSurMetaCartes();
        } else if (txt === 'A-' || txt === 'A−' || txt === 'A–') {
          wbwFontScale = Math.max(0.80, Math.round((wbwFontScale - 0.12) * 100) / 100);
          try { localStorage.setItem('wbw_font_scale_v110', String(wbwFontScale)); } catch (err) {}
          appliquerTailleSurMetaCartes();
        }
      }
      setTimeout(mettreAJourMentionsLegalesGoogleGrants, 10);
      setTimeout(desactiverModaleRacineMot, 10);
    }, true);
  }

  function detruireNoeudNumero(el) {
    if (!el || el.classList.contains('wbw-ar-v110') || el.classList.contains('wbw-tr-v110') || el.classList.contains('wbw-ar') || el.classList.contains('wbw-tr')) return;
    el.dataset.wbwIsNum = '1';
    if (el.textContent !== '') el.textContent = '';
    el.classList.add('wbw-num-hidden-v110'); forcer(el, 'display', 'none');
  }

  function purgerTousLesChiffresDeLaCarte(carte, elAr, elTrad) {
    if (!carte) return;
    extraireIndiceOrdreCarte(carte);
    if (carte.hasAttribute('data-word-num')) carte.removeAttribute('data-word-num');
    if (carte.hasAttribute('data-index')) carte.removeAttribute('data-index');
    var tous = carte.querySelectorAll('*');
    for (var i = 0; i < tous.length; i++) {
      var sub = tous[i];
      if (sub === elAr || sub === elTrad || sub.classList.contains('wbw-scrub-wrap') || (sub.closest && sub.closest('.wbw-scrub-wrap'))) continue;
      if (sub.classList.contains('wbw-ar-v110') || sub.classList.contains('wbw-tr-v110') || sub.classList.contains('wbw-ar') || sub.classList.contains('wbw-tr')) continue;
      if ((elAr && elAr.contains(sub) && !estPetitNumero(sub.textContent)) || (elTrad && elTrad.contains(sub))) continue;
      if (sub.dataset.wbwIsNum === '1' || sub.tagName === 'SUP' || sub.tagName === 'SMALL' || (sub.children.length === 0 && estPetitNumero(sub.textContent))) detruireNoeudNumero(sub);
    }
  }

  function calculerFenetresMots(dureeAudio) {
    var n = cacheMetaCartes.length;
    if (n === 0 || !dureeAudio || !isFinite(dureeAudio) || dureeAudio <= 0) return [];
    var segs = window.__wbwSegsActuels;
    if (segs && segs.length > 0) {
      var fenetresQdc = new Array(n), nbTrouves = 0;
      for (var s = 0; s < segs.length; s++) {
        var sg = segs[s];
        if (sg && sg.length >= 3) {
          var wIdx = Number(sg[0]) - 1;
          if (wIdx >= 0 && wIdx < n) {
            fenetresQdc[wIdx] = { t0: Number(sg[1]) / 1000, t1: Number(sg[2]) / 1000 };
            nbTrouves++;
          }
        }
      }
      if (nbTrouves === n) return fenetresQdc;
    }
    var poids = new Array(n), totalPoids = 0;
    for (var i = 0; i < n; i++) {
      var m = cacheMetaCartes[i];
      var brutAr = m && m.elAr ? (m.elAr.textContent || '') : '';
      var arTxt = nettoyerArabeBrut(brutAr);
      var nMadd = (brutAr.match(/\u0653/g) || []).length;
      var nShad = (brutAr.match(/\u0651/g) || []).length;
      poids[i] = Math.max(2.2, arTxt.length * 1.15 + nMadd * 7.5 + nShad * 1.0);
      totalPoids += poids[i];
    }
    var cumul = 0, fenetres = new Array(n), dureeUtile = Math.max(0.2, dureeAudio * 0.96);
    for (var j = 0; j < n; j++) {
      var dMot = (poids[j] / totalPoids) * dureeUtile;
      fenetres[j] = { t0: cumul, t1: cumul + dMot }; cumul += dMot;
    }
    return fenetres;
  }

  function detecterSensLectureGrille() {
    if (cacheMetaCartes.length >= 2 && cacheMetaCartes[0].carte && cacheMetaCartes[1].carte) {
      var r0 = cacheMetaCartes[0].carte.getBoundingClientRect(), r1 = cacheMetaCartes[1].carte.getBoundingClientRect();
      if (Math.abs(r0.top - r1.top) < 35) return r0.left >= r1.left ? 'rtl' : 'ltr';
    }
    return 'rtl';
  }

  function allerAuDebutDuMot(idxMot) {
    if (idxMot < 0 || idxMot >= cacheMetaCartes.length) return;
    maxIdxAtteintVerset = idxMot;
    idxMotEnCoursCache = idxMot;
    debutTempsMotActuel = performance.now();
    idxMotForceDebut = idxMot;
    expIdxMotForce = performance.now() + 950;

    for (var r = 0; r < cacheMetaCartes.length; r++) {
      lissageE[r] = (r === idxMot) ? 1 : 0;
      lissageB[r] = (r <= idxMot) ? 1 : 0;
    }

    var aud = document.getElementById('ayahAudio') || window.__lecteurAudioActuel || document.querySelector('audio');
    if (!aud) return;

    var positionnerEtJouer = function() {
      var dur = aud.duration;
      var tCible = 0;
      if (idxMot > 0 && dur && isFinite(dur) && dur > 0) {
        var vkSeek = (typeof obtenirCleVersetActuelDom === 'function') ? obtenirCleVersetActuelDom() : (window.__wbwCleVersetActuelle || '');
        var rQdc = (typeof window.__wbwGetQdcSegmentStart === 'function' && vkSeek) ? window.__wbwGetQdcSegmentStart(idxMot, vkSeek) : null;
        if (typeof rQdc === 'number' && isFinite(rQdc) && rQdc >= 0 && rQdc <= 0.99) {
          tCible = Math.max(0, Math.min(dur - 0.08, rQdc * dur - 0.04));
        } else if (typeof tempsDebutReelObserve[idxMot] === 'number' && tempsDebutReelObserve[idxMot] > 0) {
          tCible = Math.max(0, Math.min(dur - 0.08, tempsDebutReelObserve[idxMot] - 0.03));
        } else {
          var fen = calculerFenetresMots(dur);
          if (fen[idxMot] && typeof fen[idxMot].t0 === 'number') {
            tCible = Math.max(0, Math.min(dur - 0.08, fen[idxMot].t0));
          } else {
            tCible = (idxMot / cacheMetaCartes.length) * dur;
          }
        }
      }
      try { aud.currentTime = tCible; } catch (e) {}
      if (aud.paused) {
        var p = aud.play();
        if (p && typeof p.catch === 'function') {
          p.catch(function() {
            var playBtn = document.getElementById('playSyncBtn');
            if (playBtn) playBtn.click();
          });
        }
      }
    };

    if (!aud.src || aud.readyState === 0) {
      var playBtnInit = document.getElementById('playSyncBtn');
      if (playBtnInit && aud.paused) playBtnInit.click();
      aud.addEventListener('loadedmetadata', function onMeta() {
        aud.removeEventListener('loadedmetadata', onMeta);
        positionnerEtJouer();
      });
    } else {
      positionnerEtJouer();
    }

    if (window.__appliquerRubanColleWBW) window.__appliquerRubanColleWBW(performance.now());
  }

  function creerBarreScrubPourCarte(carte, idxMot) {
    var wrap = carte.querySelector('.wbw-scrub-wrap');
    if (!wrap) {
      wrap = document.createElement('div'); wrap.className = 'wbw-scrub-wrap'; wrap.setAttribute('data-dir', 'rtl');
      wrap.innerHTML = '<div class="wbw-scrub-track"><div class="wbw-scrub-fill"></div></div>';
      carte.insertBefore(wrap, carte.firstChild);
    }
    wrap.dataset.wbwIdx = String(idxMot);
    if (!wrap.__scrubEventsAttached) {
      wrap.__scrubEventsAttached = true;
      ['click', 'dblclick', 'mousedown', 'mouseup', 'touchstart', 'touchend', 'pointerup'].forEach(function(evtName) {
        wrap.addEventListener(evtName, function(ev) {
          ev.stopPropagation(); ev.stopImmediatePropagation();
          if (evtName === 'click') ev.preventDefault();
        }, false);
      });
      wrap.addEventListener('pointerdown', function(ev) {
        ev.stopPropagation(); ev.stopImmediatePropagation(); ev.preventDefault();
        var idxScrub = parseInt(wrap.dataset.wbwIdx, 10) || 0;
        var carteScrub = wrap.closest ? wrap.closest('.wbw-card-v110, .wbw-word-box, .wbw-card-unit') : wrap.parentElement;
        if (window.__wbwAudioClickPro && carteScrub) window.__wbwAudioClickPro.jouer(carteScrub, idxScrub);
      }, false);
    }
    return { wrap: wrap, track: wrap.querySelector('.wbw-scrub-track'), fill: wrap.querySelector('.wbw-scrub-fill') };
  }

  function preparerGrilleSiNecessaire(cartes) {
    if (!cartes || cartes.length < 1 || !estModeMotAMotActif()) {
      cacheMetaCartes = []; derniereSigPreparation = ''; cacherGrilleMotAMotQuandInactif(); gererMasquageDoublonVerset(null, false); return false;
    }
    var grille = cartes[0].parentElement;
    if (!grille) { gererMasquageDoublonVerset(null, false); return false; }
    gererMasquageDoublonVerset(cartes, true);
    var banner = document.getElementById('wbwSensLectureBanner');
    if (banner) forcer(banner, 'display', cartes.length <= 1 ? 'none' : 'block');
    var lang = obtenirLanguePage(), cleDom = obtenirCleVersetActuelDom();
    var sig = cleDom + ':' + lang + ':' + cartes.length;
    if (sig === derniereSigPreparation && cacheMetaCartes.length === cartes.length && cacheMetaCartes[0] && cacheMetaCartes[0].carte === cartes[0] && cacheMetaCartes[0].elAr && cacheMetaCartes[0].elAr.isConnected && cartes[0].classList.contains('wbw-card-v110')) {
      for (var u = 0; u < cacheMetaCartes.length; u++) if (cacheMetaCartes[u] && cacheMetaCartes[u].elTrad) nettoyerEtTraduireMotUneFois(cacheMetaCartes[u].elTrad, cacheMetaCartes[u].elAr, lang);
      return true;
    }
    if (sig !== derniereSigPreparation || lissageE.length !== cartes.length) {
      maxIdxAtteintVerset = -1; idxMotEnCoursCache = -1; tempsDebutReelObserve = {}; modeContrasteSuivi = 0;
      window.__wbwEnergies = []; window.__wbwBleus = [];
      lissageE = new Array(cartes.length).fill(0); lissageB = new Array(cartes.length).fill(0);
    }
    derniereSigPreparation = sig; cacheMetaCartes = new Array(cartes.length);
    forcer(grille, 'display', 'flex'); forcer(grille, 'flex-wrap', 'wrap'); forcer(grille, 'justify-content', 'center');
    forcer(grille, 'align-items', 'flex-start'); forcer(grille, 'gap', '6px 4px'); forcer(grille, 'row-gap', '24px');
    forcer(grille, 'margin-top', cartes.length === 1 ? '6px' : '20px'); forcer(grille, 'margin-bottom', '14px');
    forcer(grille, 'padding', cartes.length === 1 ? '10px 10px' : '16px 10px'); forcer(grille, 'background', 'transparent');
    forcer(grille, 'border', 'none'); forcer(grille, 'box-shadow', 'none');

    var hRem = (3.35 * wbwFontScale).toFixed(2) + 'rem';
    var arFont = 'calc(clamp(2.15rem, 3.6vw, 2.75rem) * ' + wbwFontScale.toFixed(2) + ')';
    var trFont = (0.92 * Math.pow(wbwFontScale, 0.78)).toFixed(3) + 'rem';
    var trMaxW = Math.round(145 * wbwFontScale) + 'px';

    for (var m = 0; m < cartes.length; m++) {
      var carte = cartes[m];
      carte.dataset.wbwOrd = String(m + 1);
      carte.classList.add('wbw-card-v110');
      forcer(carte, 'margin', '0px'); forcer(carte, 'padding', '2px 8px 4px 8px'); forcer(carte, 'background', 'transparent');
      forcer(carte, 'border', 'none'); forcer(carte, 'box-shadow', 'none'); forcer(carte, 'display', 'inline-flex');
      forcer(carte, 'flex-direction', 'column'); forcer(carte, 'align-items', 'center'); forcer(carte, 'transform', 'none');
      var elAr = null, elTrad = null, directs = carte.children;
      for (var d = 0; d < directs.length; d++) {
        var ch = directs[d];
        if (ch.classList.contains('wbw-scrub-wrap')) continue;
        var tCh = (ch.textContent || '').trim();
        if (estPetitNumero(tCh) || ch.tagName === 'SUP' || ch.tagName === 'SMALL') detruireNoeudNumero(ch);
        else if (!elAr && (ch.classList.contains('wbw-ar') || ch.classList.contains('wbw-ar-v110') || contientArabe(tCh))) elAr = ch;
        else if (ch !== elAr && (ch.classList.contains('wbw-tr') || ch.classList.contains('wbw-tr-v110') || tCh.length > 0)) elTrad = ch;
      }
      if (elAr) {
        elAr.classList.remove('wbw-num-hidden-v110'); delete elAr.dataset.wbwIsNum; elAr.classList.add('wbw-ar-v110');
        forcer(elAr, 'display', 'block'); forcer(elAr, 'min-height', hRem); forcer(elAr, 'line-height', hRem);
        forcer(elAr, 'text-align', 'center'); forcer(elAr, 'font-size', arFont); forcer(elAr, 'white-space', 'nowrap');
        forcer(elAr, 'border', 'none'); forcer(elAr, 'border-bottom', 'none');
      }
      if (elTrad) {
        elTrad.classList.remove('wbw-num-hidden-v110'); delete elTrad.dataset.wbwIsNum; elTrad.classList.add('wbw-tr-v110');
        forcer(elTrad, 'display', 'block'); forcer(elTrad, 'max-width', cartes.length === 1 ? '220px' : trMaxW);
        forcer(elTrad, 'text-align', 'center'); forcer(elTrad, 'line-height', '1.25'); forcer(elTrad, 'font-size', trFont);
        forcer(elTrad, 'margin-top', '4px'); forcer(elTrad, 'border', 'none'); forcer(elTrad, 'border-top', 'none');
        nettoyerEtTraduireMotUneFois(elTrad, elAr, lang, true);
      }
      var scrubObj = creerBarreScrubPourCarte(carte, m);
      purgerTousLesChiffresDeLaCarte(carte, elAr, elTrad);
      cacheMetaCartes[m] = { carte: carte, elAr: elAr, elTrad: elTrad, scrub: scrubObj };
    }
    return true;
  }

  window.__appliquerRubanColleWBW = function(ts) {
    var maintenant = (typeof ts === 'number' && ts > 0) ? ts : performance.now();
    var dt = dernierTimestampRaf ? Math.min(50, Math.max(1, maintenant - dernierTimestampRaf)) : (1000 / 60);
    dernierTimestampRaf = maintenant;
    var alphaE = 1 - Math.pow(1 - 0.32, dt / (1000 / 60)), alphaB = 1 - Math.pow(1 - 0.26, dt / (1000 / 60)), alphaC = 1 - Math.pow(1 - 0.25, dt / (1000 / 60));
    var aud = document.getElementById('ayahAudio') || window.__lecteurAudioActuel || document.querySelector('audio');
    var tActuel = aud ? (aud.currentTime || 0) : 0, durAudio = (aud && aud.duration && isFinite(aud.duration)) ? aud.duration : 0;
    var audioJoue = Boolean(aud && !aud.paused && !aud.ended);
    var cartes = obtenirCartesMotAMotUniversel(), banner = document.getElementById('wbwSensLectureBanner');
    if (!cartes || cartes.length < 1 || !preparerGrilleSiNecessaire(cartes)) {
      if (banner) forcer(banner, 'display', 'none');
      gererMasquageDoublonVerset(null, false); return;
    }

    var suiviBoutonOn = window.__wbwSuiviBoutonActif !== false, energies = (suiviBoutonOn && audioJoue) ? (window.__wbwEnergies || []) : [];
    var fenetres = durAudio > 0 ? calculerFenetresMots(durAudio) : [];

    var idxPic = -1, maxValE = 0.50;
    if (maintenant < expIdxMotForce && idxMotForceDebut >= 0) {
      idxPic = idxMotForceDebut;
    } else if (audioJoue) {
      if (window.__wbwLectureActive && typeof window.__wbwIdxEntier === 'number' && window.__wbwIdxEntier >= 0 && window.__wbwIdxEntier < cartes.length) {
        idxPic = window.__wbwIdxEntier;
      } else for (var p = 0; p < cartes.length; p++) {
        var ev = energies[p] || 0;
        if (ev > maxValE) { maxValE = ev; idxPic = p; }
      }
      if (idxPic === -1 && fenetres.length === cartes.length) {
        for (var f = 0; f < fenetres.length; f++) {
          if (tActuel >= fenetres[f].t0 && tActuel <= fenetres[f].t1 + 0.08) {
            idxPic = f;
            break;
          }
        }
        if (idxPic === -1 && tActuel >= fenetres[fenetres.length - 1].t0) {
          idxPic = cartes.length - 1;
        }
      }
      if (idxPic === -1 && tActuel < 0.45) idxPic = 0;
    }

    if (window.__wbwResetDemande || (tActuel < 0.12 && dernierTempsAudio > 0.4 && maintenant >= expIdxMotForce) || (!audioJoue && tActuel < 0.08 && (!aud || !aud.ended) && maintenant >= expIdxMotForce)) {
      window.__wbwResetDemande = false; maxIdxAtteintVerset = -1; idxMotEnCoursCache = -1;
      for (var r = 0; r < cartes.length; r++) { lissageE[r] = 0; lissageB[r] = 0; }
    }
    dernierTempsAudio = tActuel;

    if (suiviBoutonOn && (audioJoue || maintenant < expIdxMotForce) && idxPic >= 0) {
      maxIdxAtteintVerset = idxPic;
    }
    if (suiviBoutonOn && aud && (aud.ended || (durAudio > 0 && tActuel >= durAudio - 0.12))) {
      maxIdxAtteintVerset = cartes.length - 1;
      idxPic = cartes.length - 1;
    }

    var idxActuel = idxPic >= 0 ? idxPic : maxIdxAtteintVerset;
    if (idxActuel !== idxMotEnCoursCache) {
      idxMotEnCoursCache = idxActuel; debutTempsMotActuel = maintenant;
      if (idxActuel >= 0 && audioJoue && typeof tempsDebutReelObserve[idxActuel] !== 'number') tempsDebutReelObserve[idxActuel] = tActuel;
    }

    var ratioMotActuel = 0;
    if (aud && (aud.ended || (durAudio > 0 && tActuel >= durAudio - 0.12))) {
      ratioMotActuel = 1.0;
    } else if ((audioJoue || maintenant < expIdxMotForce) && idxActuel >= 0) {
      if (fenetres[idxActuel] && fenetres[idxActuel].t1 > fenetres[idxActuel].t0 && audioJoue) {
        ratioMotActuel = Math.max(0.06, Math.min(1.0, (tActuel - fenetres[idxActuel].t0) / (fenetres[idxActuel].t1 - fenetres[idxActuel].t0)));
      } else {
        var dureeMoyMotMs = durAudio > 0 ? Math.max(260, (durAudio * 920) / Math.max(1, cartes.length)) : 650;
        ratioMotActuel = Math.max(0.06, Math.min(1.0, (maintenant - debutTempsMotActuel) / dureeMoyMotMs));
      }
    }

    /* AE_SPRING_LOOP_B_V1 */
    var dirLecture = detecterSensLectureGrille(), audioActif = Boolean(suiviBoutonOn && (audioJoue || maintenant < expIdxMotForce));
    var _stB = window.__wbwSpringState || (window.__wbwSpringState = { velE: [], smoothRatio: [], lastTs: 0, lastScrollIdx: -1, lastScrollCardCount: 0 });
    var _nowB = performance.now();
    var _dtB = _stB.lastTs ? Math.min(0.05, Math.max(0.004, (_nowB - _stB.lastTs) / 1000)) : 0.016;
    _stB.lastTs = _nowB;
    var _estMobB = window.__aeIsMobile ? window.__aeIsMobile() : false;

    if (_stB.velE.length !== cacheMetaCartes.length) {
      _stB.velE = new Array(cacheMetaCartes.length).fill(0);
      _stB.smoothRatio = new Array(cacheMetaCartes.length).fill(0);
    }

    var _alphaContraste = 1 - Math.exp(-_dtB * 7.5);
    var _alphaB = 1 - Math.exp(-_dtB * 10.5);
    var _alphaRatio = 1 - Math.exp(-_dtB * 16.0);
    modeContrasteSuivi += ((audioActif ? 1.0 : 0.0) - modeContrasteSuivi) * _alphaContraste;
    if (modeContrasteSuivi < 0.002) modeContrasteSuivi = 0;
    if (modeContrasteSuivi > 0.998) modeContrasteSuivi = 1;

    var versetTermine = Boolean(aud && (aud.ended || (durAudio > 0 && !audioJoue && tActuel >= durAudio - 0.15)));
    var _animBActive = (modeContrasteSuivi > 0.002 && modeContrasteSuivi < 0.998);
    var _liftMaxB = _estMobB ? -5.0 : -6.5;
    var _scaleMaxB = _estMobB ? 0.085 : 0.105;

    if (audioJoue && idxActuel >= 0 && idxActuel < cacheMetaCartes.length) {
      if (_stB.lastScrollIdx !== idxActuel || _stB.lastScrollCardCount !== cacheMetaCartes.length) {
        _stB.lastScrollIdx = idxActuel;
        _stB.lastScrollCardCount = cacheMetaCartes.length;
        if (cacheMetaCartes[idxActuel] && cacheMetaCartes[idxActuel].carte && window.__aeAutoScrollDoux) {
          window.__aeAutoScrollDoux(cacheMetaCartes[idxActuel].carte);
        }
      }
    }

    for (var m = 0; m < cacheMetaCartes.length; m++) {
      var meta = cacheMetaCartes[m];
      if (!meta || !meta.carte) continue;

      if (!meta.carte.dataset.wbwChiffresPurges) {
        purgerTousLesChiffresDeLaCarte(meta.carte, meta.elAr, meta.elTrad);
        meta.carte.dataset.wbwChiffresPurges = '1';
      }
      if (meta.elTrad && meta.elTrad.dataset.wbwTrFinal && meta.elTrad.textContent !== meta.elTrad.dataset.wbwTrFinal) {
        definirTexteSansBoucle(meta.elTrad, meta.elTrad.dataset.wbwTrFinal);
      }

      var estMotActuel = !versetTermine && suiviBoutonOn && (audioJoue || maintenant < expIdxMotForce) && (m === idxActuel || (cartes.length === 1 && (!aud || !aud.ended)));
      var estDejaLu = suiviBoutonOn && (versetTermine || m < idxActuel);
      var distanceFutur = idxActuel >= 0 ? (m - idxActuel) : (m + 1);

      var cibleE = estMotActuel ? 1.0 : 0.0;
      var curE = lissageE[m] || 0;
      var omegaB = cibleE > curE ? 15.5 : 9.5;
      var stepE = window.__aeSpringStep(curE, _stB.velE[m] || 0, cibleE, omegaB, _dtB);
      lissageE[m] = stepE[0];
      _stB.velE[m] = stepE[1];
      if (Math.abs(lissageE[m] - cibleE) < 0.0015 && Math.abs(_stB.velE[m]) < 0.01) {
        lissageE[m] = cibleE;
        _stB.velE[m] = 0;
      } else {
        _animBActive = true;
      }

      var cibleB = (estDejaLu || estMotActuel) ? 1.0 : 0.0;
      lissageB[m] = (lissageB[m] || 0) + (cibleB - (lissageB[m] || 0)) * _alphaB;
      if (Math.abs(lissageB[m] - cibleB) < 0.002) lissageB[m] = cibleB;
      else _animBActive = true;

      var e = Math.max(0, Math.min(1, lissageE[m]));
      var b = Math.max(0, Math.min(1, lissageB[m]));

      var cibleRatio = estDejaLu ? 1.0 : (estMotActuel ? ratioMotActuel : 0.0);
      if (cibleRatio < (_stB.smoothRatio[m] || 0) - 0.5) _stB.smoothRatio[m] = cibleRatio;
      else _stB.smoothRatio[m] = (_stB.smoothRatio[m] || 0) + (cibleRatio - (_stB.smoothRatio[m] || 0)) * _alphaRatio;
      var pctScrub = Math.round(Math.max(0, Math.min(1, _stB.smoothRatio[m])) * 1000) / 10;

      // Dirty-check strict : ne rien écrire dans le DOM si cette carte n'a pas bougé
      var stateKey =
        (estMotActuel ? '1' : '0') + (estDejaLu ? '1' : '0') + ':' +
        Math.min(3, Math.max(0, distanceFutur)) + ':' +
        e.toFixed(3) + ':' + b.toFixed(3) + ':' +
        modeContrasteSuivi.toFixed(2) + ':' +
        pctScrub.toFixed(1) + ':' + dirLecture;
      if (meta._aeLastKey === stateKey) continue;
      meta._aeLastKey = stateKey;

      if (meta.scrub && meta.scrub.wrap && meta.scrub.fill && meta.scrub.track) {
        if (meta.scrub.wrap.getAttribute('data-dir') !== dirLecture) meta.scrub.wrap.setAttribute('data-dir', dirLecture);
        forcer(meta.scrub.fill, 'width', pctScrub + '%');
        var trackMode = estMotActuel ? 'A' : (estDejaLu ? 'D' : (audioActif && distanceFutur === 1 ? 'N1' : (audioActif && distanceFutur === 2 ? 'N2' : (audioActif ? 'F1' : 'F0'))));
        if (meta._aeTrackMode !== trackMode) {
          meta._aeTrackMode = trackMode;
          if (estMotActuel) {
            meta.scrub.wrap.classList.add('wbw-scrub-active');
            forcer(meta.scrub.track, 'background', 'rgba(186, 230, 253, 0.38)');
            forcer(meta.scrub.track, 'opacity', '1');
          } else {
            meta.scrub.wrap.classList.remove('wbw-scrub-active');
            if (estDejaLu) { forcer(meta.scrub.track, 'background', 'rgba(56, 189, 248, 0.28)'); forcer(meta.scrub.track, 'opacity', '0.95'); }
            else if (audioActif && distanceFutur === 1) { forcer(meta.scrub.track, 'background', 'rgba(186, 230, 253, 0.34)'); forcer(meta.scrub.track, 'opacity', '0.68'); }
            else if (audioActif && distanceFutur === 2) { forcer(meta.scrub.track, 'background', 'rgba(148, 163, 184, 0.26)'); forcer(meta.scrub.track, 'opacity', '0.45'); }
            else { forcer(meta.scrub.track, 'background', 'rgba(148, 163, 184, 0.18)'); forcer(meta.scrub.track, 'opacity', audioActif ? '0.24' : '0.42'); }
          }
        }
      }

      /* UNIFIED_GLOW_LOOP_B_V2 */
      var lum = Math.max(b, e), opReposBase = 1.0 - 0.44 * modeContrasteSuivi;
      if (audioActif && !estDejaLu && !estMotActuel) {
        if (distanceFutur === 1) opReposBase = Math.max(opReposBase, 0.72);
        else if (distanceFutur === 2) opReposBase = Math.max(opReposBase, 0.60);
      }
      var opMot = (opReposBase + (1.0 - opReposBase) * lum).toFixed(3);
      var scB = (1.0 + _scaleMaxB * e).toFixed(4);
      var transMot = 'translate3d(0px, ' + (_liftMaxB * e).toFixed(2) + 'px, 0px) scale3d(' + scB + ',' + scB + ',1)';

      if (meta.elAr) {
        if (!meta._aeArInit) {
          meta._aeArInit = true;
          forcer(meta.elAr, 'border', 'none');
          forcer(meta.elAr, 'border-bottom', 'none');
        }
        var enModeReposB = (!audioActif || modeContrasteSuivi < 0.15);
        forcer(meta.elAr, 'color', (enModeReposB || lum > 0.025) ? '#ffffff' : 'rgba(226, 232, 240, 0.80)');
        forcer(meta.elAr, 'opacity', opMot);
        forcer(meta.elAr, 'transform', transMot);
        var glowArKey = (e > 0.015 || b > 0.025)
          ? (Math.round(e * 20) + ':' + Math.round(b * 20))
          : (enModeReposB ? 'idle' : 'off');
        if (meta._aeGlowAr !== glowArKey) {
          meta._aeGlowAr = glowArKey;
          var ombreAr;
          if (e > 0.015 || b > 0.025) {
            ombreAr = _estMobB
              ? ('0 0 ' + (12 + 12 * e).toFixed(1) + 'px rgba(56, 189, 248, ' + (0.55 * b + 0.42 * e).toFixed(2) + ')')
              : ('0 0 9px rgba(255, 255, 255, ' + (0.75 * b + 0.23 * e).toFixed(2) + '), 0 0 ' + (14 + 10 * e).toFixed(1) + 'px rgba(56, 189, 248, ' + (0.85 * b + 0.15 * e).toFixed(2) + '), 0 0 ' + (28 + 16 * e).toFixed(1) + 'px rgba(14, 165, 233, ' + (0.60 * b + 0.35 * e).toFixed(2) + ')');
          } else if (enModeReposB) {
            ombreAr = _estMobB
              ? '0 0 12px rgba(56, 189, 248, 0.50)'
              : '0 0 9px rgba(255, 255, 255, 0.62), 0 0 16px rgba(56, 189, 248, 0.56), 0 0 28px rgba(14, 165, 233, 0.34)';
          } else {
            ombreAr = 'none';
          }
          forcer(meta.elAr, 'text-shadow', ombreAr);
        }
      }

      if (meta.elTrad) {
        if (!meta._aeTrInit) {
          meta._aeTrInit = true;
          forcer(meta.elTrad, 'border', 'none');
          forcer(meta.elTrad, 'border-top', 'none');
        }
        var colTrRepos = melangerRGB(224, 242, 254, 148, 163, 184, modeContrasteSuivi);
        var colTrFinal = lum > 0.01 ? melangerRGB(148, 163, 184, 255, 255, 255, lum) : colTrRepos;
        forcer(meta.elTrad, 'opacity', opMot);
        forcer(meta.elTrad, 'transform', transMot);
        forcer(meta.elTrad, 'color', colTrFinal);
        var glowTrKey = (e > 0.02 || b > 0.08) ? (Math.round(e * 15) + ':' + Math.round(b * 15)) : ((!audioActif || modeContrasteSuivi < 0.15) ? 'idle' : 'off');
        if (meta._aeGlowTr !== glowTrKey) {
          meta._aeGlowTr = glowTrKey;
          var ombreTr = (!_estMobB && (e > 0.02 || b > 0.08))
            ? ('0 0 ' + (10 * e + 5 * b).toFixed(1) + 'px rgba(56, 189, 248, ' + (0.60 * e + 0.32 * b).toFixed(2) + ')')
            : ((!_estMobB && (!audioActif || modeContrasteSuivi < 0.15)) ? '0 0 8px rgba(56, 189, 248, 0.24)' : 'none');
          forcer(meta.elTrad, 'text-shadow', ombreTr);
        }
      }
    }
    window.__wbwAnimEnCours = _animBActive;
    if (!_animBActive && !audioJoue) _stB.lastTs = 0;
  };

  
  
  
  
  
  /* === LIENS A PROPOS & MENTIONS MULTILINGUES V122 (SANS TIKTOK) === */
  (function moduleInstitutionnelMultilingueV122() {
  var TRAD_LEGAL_8 = {
    fr: {
      btnLegal: "Mentions légales",
      btnAbout: "🏛️ À propos",
      btnContact: "✉️ Contact",
      title: "⚖️ Mentions légales",
      intro: "Portail éducatif, linguistique et culturel gratuit (sans publicité commerciale) édité par l'Association Loi 1901 à but non lucratif :",
      status: "<strong>Association loi 1901 à but non lucratif</strong> • RNA : <strong>W343035331</strong> • SIRET : <strong>13288669800019</strong>",
      objet: "<strong>Objet :</strong> Rendre accessibles à tous la culture, les langues (français, anglais, espagnol, arabe, allemand, italien, indonésien, russe) ainsi que les études historiques et exégétiques des textes fondamentaux grâce à des supports numériques gratuits et sans publicité commerciale.",
      siege: "<strong>Siège :</strong> Montpellier, France • <strong>Hébergement :</strong> Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA)",
      contact: "<strong>Contact officiel :</strong> <a href='mailto:contact@corantafsir.com' style='color:#38bdf8;text-decoration:none;font-weight:700;'>contact@corantafsir.com</a>",
      close: "Fermer"
    },
    en: {
      btnLegal: "Legal Notice",
      btnAbout: "🏛️ About",
      btnContact: "✉️ Contact",
      title: "⚖️ Legal Notice",
      intro: "Free educational, linguistic, and cultural portal (without commercial advertising) published by the non-profit organization:",
      status: "<strong>Non-profit organization (French Law 1901)</strong> • RNA: <strong>W343035331</strong> • SIRET: <strong>13288669800019</strong>",
      objet: "<strong>Purpose:</strong> To make culture, languages (French, English, Spanish, Arabic, German, Italian, Indonesian, Russian), as well as historical and exegetical studies of foundational texts accessible to everyone through free, ad-free digital resources.",
      siege: "<strong>Headquarters:</strong> Montpellier, France • <strong>Hosting:</strong> Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA)",
      contact: "<strong>Official Contact:</strong> <a href='mailto:contact@corantafsir.com' style='color:#38bdf8;text-decoration:none;font-weight:700;'>contact@corantafsir.com</a>",
      close: "Close"
    },
    es: {
      btnLegal: "Aviso legal",
      btnAbout: "🏛️ Acerca de",
      btnContact: "✉️ Contacto",
      title: "⚖️ Aviso legal",
      intro: "Portal educativo, lingüístico y cultural gratuito (sin publicidad comercial) editado por la asociación sin ánimo de lucro:",
      status: "<strong>Asociación sin ánimo de lucro (Ley 1901)</strong> • RNA: <strong>W343035331</strong> • SIRET: <strong>13288669800019</strong>",
      objet: "<strong>Objeto:</strong> Hacer accesibles a todos la cultura, los idiomas (francés, inglés, español, árabe, alemán, italiano, indonesio, ruso), así como los estudios históricos y exegéticos de los textos fundamentales mediante soportes digitales gratuitos y sin publicidad comercial.",
      siege: "<strong>Sede:</strong> Montpellier, Francia • <strong>Alojamiento:</strong> Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA)",
      contact: "<strong>Contacto oficial:</strong> <a href='mailto:contact@corantafsir.com' style='color:#38bdf8;text-decoration:none;font-weight:700;'>contact@corantafsir.com</a>",
      close: "Cerrar"
    },
    ar: {
      dir: "rtl",
      btnLegal: "الإشعار القانوني",
      btnAbout: "🏛️ من نحن",
      btnContact: "✉️ اتصل بنا",
      title: "⚖️ الإشعار القانوني",
      intro: "بوابة تعليمية ولغوية وثقافية مجانية (بدون إعلانات تجارية) تصدرها الجمعية غير الربحية:",
      status: "<strong>جمعية غير ربحية (قانون 1901 الفرنسي)</strong> • RNA: <strong>W343035331</strong> • SIRET: <strong>13288669800019</strong>",
      objet: "<strong>الهدف:</strong> إتاحة الثقافة واللغات (الفرنسية، الإنجليزية، الإسبانية، العربية، الألمانية، الإيطالية، الإندونيسية، الروسية) والدراسات التاريخية والتفسيرية للنصوص الأساسية للجميع عبر وسائط رقمية مجانية وبدون إعلانات تجارية.",
      siege: "<strong>المقر:</strong> مونبلييه، فرنسا • <strong>الاستضافة:</strong> Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA)",
      contact: "<strong>التواصل الرسمي:</strong> <a href='mailto:contact@corantafsir.com' style='color:#38bdf8;text-decoration:none;font-weight:700;'>contact@corantafsir.com</a>",
      close: "إغلاق"
    },
    de: {
      btnLegal: "Impressum",
      btnAbout: "🏛️ Über uns",
      btnContact: "✉️ Kontakt",
      title: "⚖️ Impressum",
      intro: "Kostenloses Bildungs-, Sprach- und Kulturportal (ohne kommerzielle Werbung), herausgegeben vom gemeinnützigen Verein:",
      status: "<strong>Gemeinnütziger Verein (Gesetz 1901)</strong> • RNA: <strong>W343035331</strong> • SIRET: <strong>13288669800019</strong>",
      objet: "<strong>Zweck:</strong> Kultur, Sprachen (Französisch, Englisch, Spanisch, Arabisch, Deutsch, Italienisch, Indonesisch, Russisch) sowie historische und exegetische Studien grundlegender Texte durch kostenlose und werbefreie digitale Medien für alle zugänglich zu machen.",
      siege: "<strong>Sitz:</strong> Montpellier, Frankreich • <strong>Hosting:</strong> Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA)",
      contact: "<strong>Offizieller Kontakt:</strong> <a href='mailto:contact@corantafsir.com' style='color:#38bdf8;text-decoration:none;font-weight:700;'>contact@corantafsir.com</a>",
      close: "Schließen"
    },
    it: {
      btnLegal: "Note legali",
      btnAbout: "🏛️ Chi siamo",
      btnContact: "✉️ Contatto",
      title: "⚖️ Note legali",
      intro: "Portale educativo, linguistico e culturale gratuito (senza pubblicità commerciale) edito dall'associazione senza scopo di lucro:",
      status: "<strong>Associazione senza scopo di lucro (Legge 1901)</strong> • RNA: <strong>W343035331</strong> • SIRET: <strong>13288669800019</strong>",
      objet: "<strong>Oggetto:</strong> Rendere accessibili a tutti la cultura, le lingue (francese, inglese, spagnolo, arabo, tedesco, italiano, indonesiano, russo) e gli studi storici ed esegetici dei testi fondamentali tramite supporti digitali gratuiti e senza pubblicità commerciale.",
      siege: "<strong>Sede:</strong> Montpellier, Francia • <strong>Hosting:</strong> Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA)",
      contact: "<strong>Contatto ufficiale:</strong> <a href='mailto:contact@corantafsir.com' style='color:#38bdf8;text-decoration:none;font-weight:700;'>contact@corantafsir.com</a>",
      close: "Chiudi"
    },
    id: {
      btnLegal: "Catatan hukum",
      btnAbout: "🏛️ Tentang kami",
      btnContact: "✉️ Kontak",
      title: "⚖️ Catatan hukum",
      intro: "Portal pendidikan, bahasa, dan budaya gratis (tanpa iklan komersial) yang diterbitkan oleh organisasi nirlaba:",
      status: "<strong>Organisasi nirlaba (UU 1901 Prancis)</strong> • RNA: <strong>W343035331</strong> • SIRET: <strong>13288669800019</strong>",
      objet: "<strong>Tujuan:</strong> Menjadikan budaya, bahasa (Prancis, Inggris, Spanyol, Arab, Jerman, Italia, Indonesia, Rusia), serta studi sejarah dan tafsir teks-teks dasar dapat diakses oleh semua orang melalui media digital gratis tanpa iklan komersial.",
      siege: "<strong>Kantor Pusat:</strong> Montpellier, Prancis • <strong>Hosting:</strong> Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA)",
      contact: "<strong>Kontak resmi:</strong> <a href='mailto:contact@corantafsir.com' style='color:#38bdf8;text-decoration:none;font-weight:700;'>contact@corantafsir.com</a>",
      close: "Tutup"
    },
    ru: {
      btnLegal: "Правовая информация",
      btnAbout: "🏛️ О нас",
      btnContact: "✉️ Контакты",
      title: "⚖️ Правовая информация",
      intro: "Бесплатный образовательный, лингвистический и культурный портал (без коммерческой рекламы), издаваемый некоммерческой организацией:",
      status: "<strong>Некоммерческая ассоциация (Закон 1901 г.)</strong> • RNA: <strong>W343035331</strong> • SIRET: <strong>13288669800019</strong>",
      objet: "<strong>Цель:</strong> Сделать культуру, языки (французский, английский, испанский, арабский, немецкий, итальянский, индонезийский, русский), а также исторические и экзегетические исследования фундаментальных текстов доступными для всех с помощью бесплатных цифровых ресурсов без рекламы.",
      siege: "<strong>Штаб-квартира:</strong> Монпелье, Франция • <strong>Хостинг:</strong> Cloudflare, Inc. (101 Townsend St, San Francisco, CA 94107, USA)",
      contact: "<strong>Официальный контакт:</strong> <a href='mailto:contact@corantafsir.com' style='color:#38bdf8;text-decoration:none;font-weight:700;'>contact@corantafsir.com</a>",
      close: "Закрыть"
    }
  };

  function detecterLangueActive() {
    if (window.__coranLangOverride && TRAD_LEGAL_8[window.__coranLangOverride]) {
      return window.__coranLangOverride;
    }
    var h1 = document.querySelector('h1');
    var t = h1 ? (h1.textContent || '') : '';
    if (t.indexOf('THE NOBLE QURAN') !== -1) return 'en';
    if (t.indexOf('EL NOBLE COR') !== -1) return 'es';
    if (t.indexOf('القرآن') !== -1) return 'ar';
    if (t.indexOf('DER EDLE') !== -1) return 'de';
    if (t.indexOf('IL NOBILE CORANO') !== -1) return 'it';
    if (t.indexOf('AL-QUR') !== -1 && t.indexOf('MULIA') !== -1) return 'id';
    if (t.indexOf('СВЯЩЕННЫЙ') !== -1) return 'ru';
    if (t.indexOf('LE NOBLE CORAN') !== -1) return 'fr';

    var htmlLang = (document.documentElement.lang || '').toLowerCase().slice(0, 2);
    if (TRAD_LEGAL_8[htmlLang]) return htmlLang;
    return 'fr';
  }

  function trouverBoutonMentionsLegales() {
    var byId = document.getElementById('legalBtn') || document.getElementById('openLegalBtn') || document.querySelector('[onclick*="legal"], [onclick*="Legal"]');
    if (byId) return byId;
    var btns = document.querySelectorAll('button, a');
    var cles = ['Mentions l', 'Legal Notice', 'Aviso legal', 'الإشعار القانوني', 'Impressum', 'Note legali', 'Catatan hukum', 'Правовая информация'];
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      if (b.id === 'wbwAboutLinkV122' || b.id === 'wbwContactLinkV122') continue;
      var txt = (b.textContent || '').trim();
      for (var k = 0; k < cles.length; k++) {
        if (txt.indexOf(cles[k]) !== -1) return b;
      }
    }
    return null;
  }

  function ouvrirModaleMentionsLegalesV122(e) {
    if (e && e.preventDefault) e.preventDefault();
    if (e && e.stopPropagation) e.stopPropagation();

    // Fermer toute ancienne modale cassée si elle était ouverte
    var oldModals = document.querySelectorAll('#legalModal, .legal-modal-overlay, #wbwLegalModalV122');
    for (var m = 0; m < oldModals.length; m++) {
      if (oldModals[m].id === 'wbwLegalModalV122') oldModals[m].remove();
      else oldModals[m].style.display = 'none';
    }

    var lang = detecterLangueActive();
    var d = TRAD_LEGAL_8[lang] || TRAD_LEGAL_8.fr;

    var overlay = document.createElement('div');
    overlay.id = 'wbwLegalModalV122';
    overlay.dir = d.dir || 'ltr';
    overlay.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.82);backdrop-filter:blur(8px);z-index:100200;display:flex;align-items:center;justify-content:center;padding:18px;font-family:"Plus Jakarta Sans",system-ui,sans-serif;';

    overlay.innerHTML =
      '<div style="width:100%;max-width:520px;background:#081121;border:1px solid rgba(56,189,248,0.38);border-radius:24px;padding:28px 26px;text-align:center;color:#f8fafc;box-shadow:0 25px 60px rgba(0,0,0,0.85);">' +
        '<h2 style="margin:0 0 14px 0;color:#38bdf8;font-size:1.3rem;font-weight:800;">' + d.title + '</h2>' +
        '<p style="margin:0 0 12px 0;color:#cbd5e1;font-size:0.9rem;line-height:1.6;">' + d.intro + '</p>' +
        '<div style="color:#38bdf8;font-weight:800;font-size:0.98rem;margin-bottom:14px;line-height:1.45;">« INSTITUT NUMÉRIQUE CULTURE, LANGUES ET TEXTES FONDAMENTAUX »</div>' +
        '<div style="background:rgba(15,23,42,0.75);border:1px solid rgba(56,189,248,0.22);border-radius:16px;padding:16px;font-size:0.83rem;color:#cbd5e1;line-height:1.65;margin-bottom:20px;">' +
          '<div>' + d.status + '</div>' +
          '<div style="margin-top:6px;">' + d.objet + '</div>' +
          '<div style="margin-top:6px;">' + d.siege + '</div>' +
          '<div style="margin-top:6px;">' + d.contact + '</div>' +
        '</div>' +
        '<button type="button" id="wbwCloseLegalV122" style="width:100%;background:linear-gradient(135deg,#38bdf8,#0284c7);color:#021019;border:none;border-radius:12px;padding:11px;font-weight:800;font-size:0.92rem;cursor:pointer;">' + d.close + '</button>' +
      '</div>';

    document.body.appendChild(overlay);
    document.getElementById('wbwCloseLegalV122').onclick = function() { overlay.remove(); };
    overlay.onclick = function(ev) { if (ev.target === overlay) overlay.remove(); };
  }

  function synchroniserFooterEtBoutonsLangue() {
    // Nettoyer tout ancien bouton TikTok ou ancien conteneur s'il en reste dans le DOM
    var restesTikTok = document.querySelectorAll('#wbwTikTokStudioBtnV121, #wbwTikTokStudioBtnV120, #wbwTikTokBtnV119, #wbwVideoGenBtnV118, #wbwInstitutionalLinksV120, #wbwInstitutionalLinksV121');
    for (var r = 0; r < restesTikTok.length; r++) restesTikTok[r].remove();

    // Surveiller le clic sur les boutons de langue du header (FR, EN, ES, AR, DE, IT, ID, RU)
    var codeLangues = ['fr', 'en', 'es', 'ar', 'de', 'it', 'id', 'ru'];
    var tousElements = document.querySelectorAll('button, a, span');
    for (var i = 0; i < tousElements.length; i++) {
      var el = tousElements[i];
      if (el.__wbwLangBoundV122) continue;
      var txt = (el.textContent || '').trim().toLowerCase();
      for (var c = 0; c < codeLangues.length; c++) {
        var code = codeLangues[c];
        if (txt === code || txt.indexOf(' ' + code) !== -1) {
          el.__wbwLangBoundV122 = true;
          (function(codeChoisi) {
            el.addEventListener('click', function() {
              window.__coranLangOverride = codeChoisi;
              try { localStorage.setItem('coran_lang', codeChoisi); } catch (e) {}
              setTimeout(synchroniserFooterEtBoutonsLangue, 40);
            });
          })(code);
          break;
        }
      }
    }

    var lang = detecterLangueActive();
    try { localStorage.setItem('coran_lang', lang); } catch (e) {}
    var d = TRAD_LEGAL_8[lang] || TRAD_LEGAL_8.fr;

    var btnMentions = trouverBoutonMentionsLegales();
    if (!btnMentions || !btnMentions.parentElement) return;

    btnMentions.textContent = d.btnLegal;
    btnMentions.onclick = ouvrirModaleMentionsLegalesV122;

    var wrap = document.getElementById('wbwInstitutionalLinksV122');
    if (!wrap) {
      wrap = document.createElement('span');
      wrap.id = 'wbwInstitutionalLinksV122';
      wrap.style.cssText = 'display:inline-flex;align-items:center;gap:10px;margin-left:10px;flex-wrap:wrap;justify-content:center;';
      btnMentions.parentElement.insertBefore(wrap, btnMentions.nextSibling);
    }

    var stylePill = 'background:rgba(15,23,42,0.78);color:#cbd5e1;border:1px solid rgba(56,189,248,0.3);padding:6px 14px;border-radius:999px;font-size:0.78rem;font-weight:700;text-decoration:none;transition:all 0.2s ease;display:inline-flex;align-items:center;gap:5px;';
    wrap.innerHTML =
      '<a id="wbwAboutLinkV122" href="/a-propos?lang=' + lang + '" style="' + stylePill + '">' + d.btnAbout + '</a>' +
      '<a id="wbwContactLinkV122" href="/contact?lang=' + lang + '" style="' + stylePill + '">' + d.btnContact + '</a>';
  }

  window.__wbwInitInstitutionnelV122 = synchroniserFooterEtBoutonsLangue;
  synchroniserFooterEtBoutonsLangue();
  document.addEventListener('DOMContentLoaded', synchroniserFooterEtBoutonsLangue);
})();
  function verifierChangementVersetEtPause() {
    if (window.__wbwInitInstitutionnelV122) window.__wbwInitInstitutionnelV122();
    initialiserModesSurSourate();
    masquerBlocProgressionSurSourate();
    mettreAJourMentionsLegalesGoogleGrants();
    desactiverModaleRacineMot();
    var cleActuelle = obtenirCleVersetActuelDom();
    if (cleActuelle && derniereCleVersetVue && cleActuelle !== derniereCleVersetVue) {
      derniereCleVersetVue = cleActuelle; derniereSigPreparation = ''; maxIdxAtteintVerset = -1;
      idxMotEnCoursCache = -1; tempsDebutReelObserve = {}; modeContrasteSuivi = 0;
      window.__wbwEnergies = []; window.__wbwBleus = [];
      gererMasquageDoublonVerset(null, false); mettreAJourBoutonAudioRange();
    } else if (cleActuelle) derniereCleVersetVue = cleActuelle;
    if (window.__appliquerRubanColleWBW) window.__appliquerRubanColleWBW();
  }

  (function attacherDeclencheursV110() {
    window.addEventListener('popstate', function() { setTimeout(verifierChangementVersetEtPause, 20); });
    window.addEventListener('load', function() { verifierChangementVersetEtPause(); });
    var aud110 = document.getElementById('ayahAudio');
    if (aud110) {
      ['play', 'pause', 'ended', 'seeked'].forEach(function(ev) {
        aud110.addEventListener(ev, function() { verifierChangementVersetEtPause(); });
      });
    }
    var badge110 = document.getElementById('badgeNumEl');
    if (badge110 && typeof MutationObserver !== 'undefined') {
      new MutationObserver(function() {
        setTimeout(verifierChangementVersetEtPause, 25);
      }).observe(badge110, { childList: true, characterData: true, subtree: true });
    }
    setTimeout(verifierChangementVersetEtPause, 220);
  })();
  document.addEventListener('click', function() { setTimeout(verifierChangementVersetEtPause, 5); setTimeout(verifierChangementVersetEtPause, 60); });
  document.addEventListener('change', function() { setTimeout(verifierChangementVersetEtPause, 5); setTimeout(verifierChangementVersetEtPause, 60); });
  window.__verifierV110 = verifierChangementVersetEtPause;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', verifierChangementVersetEtPause);
  else verifierChangementVersetEtPause();
})();


/* === MODULE ASBAB AN-NUZUL 8 LANGUES === */
(function __moduleAsbabNuzulV1() {
  var TITRES_ASBAB = {
    fr: "📜 Contexte de révélation (Sabab an-Nuzul)",
    en: "📜 Occasion of Revelation (Sabab an-Nuzul)",
    es: "📜 Contexto de revelación (Sabab an-Nuzul)",
    ar: "📜 سبب النزول الصحيح",
    de: "📜 Offenbarungsanlass (Sabab an-Nuzul)",
    it: "📜 Circostanza della rivelazione (Sabab an-Nuzul)",
    id: "📜 Asbabun Nuzul (Sebab Turunnya Ayat)",
    ru: "📜 Причина ниспослания (Сабаб ан-нузуль)"
  };
  var TITRES_HADITH = {
    fr: "📖 Hadith authentique & Exégèse",
    en: "📖 Authentic Hadith & Exegesis",
    es: "📖 Hadiz auténtico y Exégesis",
    ar: "📖 حديث صحيح في التفسير",
    de: "📖 Authentischer Hadith & Exegese",
    it: "📖 Hadith autentico ed Esegesi",
    id: "📖 Hadits Shahih & Penjelasan",
    ru: "📖 Достоверный хадис и тафсир"
  };
  var LABELS_SOURCE = {
    fr: "Source :", en: "Source:", es: "Fuente:", ar: "المصدر:",
    de: "Quelle:", it: "Fonte:", id: "Sumber:", ru: "Источник:"
  };

  var asbabIndex = null;
  var asbabLoading = false;

  function detecterLangue8() {
    var extMap = { btnLangDeV77: "de", btnLangItV77: "it", btnLangIdV77: "id", btnLangRuV77: "ru" };
    for (var id in extMap) {
      var b = document.getElementById(id);
      if (b && b.classList.contains("active-ext-v77")) return extMap[id];
    }
    var hl = (document.documentElement.getAttribute("lang") || "").slice(0, 2).toLowerCase();
    if (TITRES_ASBAB[hl]) return hl;
    if (typeof currentLang === "string" && TITRES_ASBAB[currentLang]) return currentLang;
    var p = new URLSearchParams(window.location.search).get("lang");
    if (p && TITRES_ASBAB[p.slice(0, 2).toLowerCase()]) return p.slice(0, 2).toLowerCase();
    return "fr";
  }

  function obtenirCleActuelle() {
    var badge = document.getElementById("badgeNumEl");
    if (badge) {
      var m = (badge.textContent || "").match(/(\d+)\s*:\s*(\d+)/);
      if (m) return m[1] + ":" + m[2];
    }
    if (typeof numSourateActuelle !== "undefined" && typeof numVersetActuel !== "undefined") {
      return numSourateActuelle + ":" + numVersetActuel;
    }
    return "";
  }

  function construireIndex(data) {
    var idx = {};
    var vusParSourate = {};
    var recits = (data && data.recits) ? data.recits : {};
    var cles = Object.keys(recits).sort(function (a, b) {
      var pa = String(a).split(":"), pb = String(b).split(":");
      return (Number(pa[0]) - Number(pb[0])) || (Number(pa[1]) - Number(pb[1]));
    });
    for (var k = 0; k < cles.length; k++) {
      var cle = cles[k];
      var r = recits[cle];
      if (!r || !r.texte) continue;

      var cible = cle;
      if (Array.isArray(r.versets) && r.versets.length > 0) {
        var tries = r.versets.slice().sort(function (a, b) {
          var pa = String(a).split(":"), pb = String(b).split(":");
          return (Number(pa[0]) - Number(pb[0])) || (Number(pa[1]) - Number(pb[1]));
        });
        if (tries[0]) cible = tries[0];
      }

      var sNum = String(cible).split(":")[0];
      var empreinte = String(r.texte.fr || r.texte.en || r.texte.ar || "").replace(/\s+/g, " ").trim().slice(0, 140).toLowerCase();
      var cleDedup = sNum + "|" + empreinte;
      if (empreinte && vusParSourate[cleDedup]) continue;
      if (empreinte) vusParSourate[cleDedup] = true;

      if (!idx[cible]) idx[cible] = r;
    }
    return idx;
  }

  function chargerAsbabSiNecessaire() {
    if (asbabIndex || asbabLoading) return;
    asbabLoading = true;
    var url = (window.location.protocol === "http:" || window.location.protocol === "https:")
      ? "/asbab-nuzul.json"
      : "asbab-nuzul.json";
    fetch(url, { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (d && d.recits) {
          asbabIndex = construireIndex(d);
          afficherAsbabNuzul();
        }
      })
      .catch(function () {})
      .finally(function () { asbabLoading = false; });
  }

  function afficherAsbabNuzul() {
    if (!asbabIndex) { chargerAsbabSiNecessaire(); return; }
    var extra = document.getElementById("extraNotesContainer");
    if (!extra || !extra.parentElement) return;

    var cont = document.getElementById("asbabNuzulContainer");
    if (!cont) {
      cont = document.createElement("div");
      cont.id = "asbabNuzulContainer";
      cont.className = "notranslate";
      cont.setAttribute("translate", "no");
      extra.parentElement.insertBefore(cont, extra.nextSibling);
    }

    var cle = obtenirCleActuelle();
    var lang = detecterLangue8();
    var recit = cle ? asbabIndex[cle] : null;

    if (!recit || !recit.texte) {
      if (cont.innerHTML !== "") cont.innerHTML = "";
      cont.removeAttribute("data-asbab-sig");
      return;
    }

    // Anti-doublon propre : si l'ancien bloc 📜 est collé dans #mainExplanationEl, on le retire à l'affichage
    var mExpl = document.getElementById("mainExplanationEl");
    if (mExpl && mExpl.innerHTML.indexOf("📜") !== -1) {
      mExpl.innerHTML = mExpl.innerHTML.replace(/(?:<br\s*\/?>|\s|<p[^>]*>)*📜[\s\S]*$/i, "");
    }

    var sig = cle + "|" + lang;
    if (cont.getAttribute("data-asbab-sig") === sig) return;
    cont.setAttribute("data-asbab-sig", sig);

    var txt = recit.texte[lang] || recit.texte.fr || "";
    var isAr = lang === "ar";
    var estHadith = recit.type === "hadith";
    var titre = estHadith ? (TITRES_HADITH[lang] || TITRES_HADITH.fr) : (TITRES_ASBAB[lang] || TITRES_ASBAB.fr);
    var lblSrc = LABELS_SOURCE[lang] || "Source :";
    var degre = recit.degre || "Sahih";
    /* CT_ATHAR_BADGE_V61 */ var isAthar = /athar/i.test(degre); var clsDeg = /hasan/i.test(degre) ? " hasan" : (isAthar ? " athar" : ""); var icoDeg = isAthar ? "📜 " : "✓ "; var styDeg = isAthar ? ' style="background:rgba(216,195,148,0.16);color:#e6cf98;border-color:rgba(216,195,148,0.45);"' : "";
    var plage = recit.plage ? (" (" + recit.plage + ")") : "";

    cont.innerHTML =
      '<div class="asbab-nuzul-card' + (estHadith ? " type-hadith" : "") + '" dir="' + (isAr ? "rtl" : "ltr") + '">' +
        '<div class="asbab-nuzul-head">' +
          '<span class="asbab-nuzul-title">' + titre + plage + '</span>' +
          '<span class="asbab-nuzul-badges"><span class="asbab-badge-degre' + clsDeg + '"' + styDeg + '>' + icoDeg + degre + '</span>' + (recit.degre2 ? '<span class="asbab-badge-degre" style="margin-left:6px;background:rgba(245,158,11,0.16);color:#fbbf24;border:1px solid rgba(245,158,11,0.45);">⚠ ' + recit.degre2 + '</span>' : '') + '</span>' +
        '</div>' +
        '<div class="asbab-nuzul-body" style="white-space:pre-line"></div>' +
        '<div class="asbab-nuzul-source">' + lblSrc + ' ' + (recit.source || "") + '</div>' +
      '</div>' + (Array.isArray(recit.extras) ? recit.extras.map(function(ex){ var txt=(ex.texte&&ex.texte[lang])||(ex.texte&&ex.texte.fr)||''; if(!txt) return ''; var tit=(ex.titre&&ex.titre[lang])||(ex.titre&&ex.titre.fr)||'Exégèse'; if(ex.ref) tit+=' ('+ex.ref+')'; return '<div class="asbab-nuzul-card" dir="'+(lang==='ar'?'rtl':'ltr')+'" style="margin-top:14px;border-color:rgba(245,158,11,0.45);border-left:3px solid #f59e0b;"><div class="asbab-nuzul-head"><span class="asbab-nuzul-title" style="color:#fbbf24;">'+(tit)+'</span><span class="asbab-nuzul-badges"><span class="asbab-badge-degre" style="background:rgba(245,158,11,0.16);color:#fbbf24;border:1px solid rgba(245,158,11,0.45);">⚠ '+(ex.degre||'Athar')+'</span></span></div><div class="asbab-nuzul-body" style="white-space:pre-line">'+(txt)+'</div>'+(ex.source?'<div class="asbab-nuzul-source">'+(ex.source)+'</div>':'')+'</div>'; }).join('') : '');
    var bodyEl = cont.querySelector(".asbab-nuzul-body");
    if (bodyEl) bodyEl.textContent = txt;
  }

  window.__majAsbabNuzul = afficherAsbabNuzul;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", afficherAsbabNuzul);
  } else {
    afficherAsbabNuzul();
  }
  document.addEventListener("click", function () { setTimeout(afficherAsbabNuzul, 40); setTimeout(afficherAsbabNuzul, 150); });
  document.addEventListener("change", function () { setTimeout(afficherAsbabNuzul, 40); });
  window.addEventListener("popstate", function () { setTimeout(afficherAsbabNuzul, 40); });
  if (typeof MutationObserver !== "undefined") {
    var badge = document.getElementById("badgeNumEl");
    if (badge) new MutationObserver(function () { setTimeout(afficherAsbabNuzul, 30); }).observe(badge, { childList: true, characterData: true, subtree: true });
    if (document.documentElement) new MutationObserver(function () { setTimeout(afficherAsbabNuzul, 30); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }
})();

/* __MODULE_FULLSCREEN_FOCUS_V1__ */
/* __MODULE_FULLSCREEN_FOCUS_V3__ */
(function moduleFullscreenFocusV3() {
  var LABELS_FS = {
    fr: { btn: '⛶ Plein écran', exit: '✕ Quitter', wbw: '📖 Mot à mot', suivi: '✨ Suivi', tajwid: '🎨 Tajwid', auto: '🔁 Auto', hint: 'Espace : Lecture  •  ← → : Versets  •  W : Mot à mot  •  S : Suivi  •  Échap : Quitter' },
    en: { btn: '⛶ Fullscreen', exit: '✕ Exit', wbw: '📖 Word by Word', suivi: '✨ Follow', tajwid: '🎨 Tajwid', auto: '🔁 Auto', hint: 'Space: Play  •  ← →: Verses  •  W: Word by Word  •  S: Follow  •  Esc: Exit' },
    es: { btn: '⛶ Pantalla completa', exit: '✕ Salir', wbw: '📖 Palabra', suivi: '✨ Seguimiento', tajwid: '🎨 Tajwid', auto: '🔁 Auto', hint: 'Espacio: Reproducir  •  ← →: Versículos  •  Esc: Salir' },
    ar: { btn: '⛶ ملء الشاشة', exit: '✕ خروج', wbw: '📖 كلمة بكلمة', suivi: '✨ تتبع', tajwid: '🎨 تجويد', auto: '🔁 تلقائي', hint: 'مسافة: تشغيل  •  ← →: الآيات  •  Esc: خروج' },
    de: { btn: '⛶ Vollbild', exit: '✕ Beenden', wbw: '📖 Wort für Wort', suivi: '✨ Verfolgung', tajwid: '🎨 Tajwid', auto: '🔁 Auto', hint: 'Leertaste: Abspielen  •  ← →: Verse  •  Esc: Beenden' },
    it: { btn: '⛶ Schermo intero', exit: '✕ Esci', wbw: '📖 Parola', suivi: '✨ Seguito', tajwid: '🎨 Tajwid', auto: '🔁 Auto', hint: 'Spazio: Riproduci  •  ← →: Versetti  •  Esc: Esci' },
    id: { btn: '⛶ Layar penuh', exit: '✕ Keluar', wbw: '📖 Kata demi Kata', suivi: '✨ Ikuti', tajwid: '🎨 Tajwid', auto: '🔁 Auto', hint: 'Spasi: Putar  •  ← →: Ayat  •  Esc: Keluar' },
    ru: { btn: '⛶ На весь экран', exit: '✕ Выход', wbw: '📖 Пословно', suivi: '✨ Слежение', tajwid: '🎨 Таджвид', auto: '🔁 Авто', hint: 'Пробел: Воспроизвести  •  ← →: Аяты  •  Esc: Выход' }
  };

  var wakeLockRef = null;

  function demanderWakeLock(actif) {
    try {
      if (!navigator.wakeLock) return;
      if (actif && !wakeLockRef) {
        navigator.wakeLock.request('screen').then(function(l) {
          wakeLockRef = l;
          l.addEventListener('release', function() { wakeLockRef = null; });
        }).catch(function() {});
      } else if (!actif && wakeLockRef) {
        wakeLockRef.release().catch(function() {});
        wakeLockRef = null;
      }
    } catch (e) {}
  }

  function getLangFs() {
    var p = new URLSearchParams(window.location.search).get('lang');
    var l = p ? p.slice(0, 2).toLowerCase() : ((document.documentElement.lang || 'fr').slice(0, 2).toLowerCase());
    return LABELS_FS[l] ? l : 'fr';
  }

  function findBtnByTxt(mots) {
    var btns = document.querySelectorAll('button');
    for (var i = 0; i < btns.length; i++) {
      if (btns[i].closest('#wbwFsTopBarV1')) continue;
      var t = (btns[i].textContent || '').trim();
      for (var k = 0; k < mots.length; k++) if (t.indexOf(mots[k]) !== -1) return btns[i];
    }
    return null;
  }

  function estActif(btn) {
    return Boolean(btn && (btn.classList.contains('active') || btn.getAttribute('aria-pressed') === 'true'));
  }

  function getOrigWbw() {
    return document.getElementById('btnToggleWbw') || document.getElementById('wbwToggleBtn') || findBtnByTxt(['Mot à mot', 'Word by Word', 'Palabra', 'Wort für', 'Parola', 'Kata demi', 'Пословн', 'كلمة بكلمة']);
  }
  function getOrigSuivi() {
    return findBtnByTxt(['Suivi', 'Follow', 'Seguimiento', 'Verfolgung', 'Seguito', 'Ikuti', 'Слежение', 'تتبع']);
  }
  function getOrigTajwid() {
    var _t=document.getElementById('btnToggleTajweed');if(_t)return _t;return findBtnByTxt(['Tajw', 'Таджвид', 'تجويد']);
  }
  function getAutoCheckbox() {
    return document.getElementById('autoNextCheck') || document.getElementById('autoPlayToggle') || document.getElementById('autoCheck') || document.querySelector('input[type="checkbox"]');
  }

  function syncFsBar() {
    var bar = document.getElementById('wbwFsTopBarV1');
    var mainBtn = document.getElementById('wbwFullscreenBtnV1');
    var hintEl = document.getElementById('wbwFsHintV3');
    var lang = getLangFs();
    var t = LABELS_FS[lang] || LABELS_FS.fr;
    if (mainBtn) mainBtn.textContent = t.btn;
    if (hintEl) hintEl.textContent = t.hint;
    if (!bar) return;

    var badgeOrig = document.getElementById('badgeNumEl');
    var fsBadge = document.getElementById('wbwFsBadgeV1');
    if (fsBadge && badgeOrig) fsBadge.textContent = (badgeOrig.textContent || '').trim();

    var fsWbw = document.getElementById('wbwFsWbwV1');
    var fsSuivi = document.getElementById('wbwFsSuiviV1');
    var fsTaj = document.getElementById('wbwFsTajwidV1');
    var fsAuto = document.getElementById('wbwFsAutoV1');
    var fsExit = document.getElementById('wbwFsExitV1');

    var origWbw = getOrigWbw();
    var origSuivi = getOrigSuivi();
    var origTaj = getOrigTajwid();
    var autoCb = getAutoCheckbox();

    if (fsWbw) { fsWbw.textContent = t.wbw; fsWbw.classList.toggle('active', estActif(origWbw)); }
    if (fsSuivi) {
      var suiviOn = true;
      fsSuivi.textContent = t.suivi;
      fsSuivi.classList.toggle('active', suiviOn);
    }
    if (fsTaj) { fsTaj.textContent = t.tajwid; fsTaj.classList.toggle('active', estActif(origTaj)); }
    if (fsAuto) {
      fsAuto.style.display = autoCb ? '' : 'none';
      fsAuto.textContent = t.auto;
      fsAuto.classList.toggle('active', Boolean(autoCb && autoCb.checked));
    }
    if (fsExit) fsExit.textContent = t.exit;
  }

  function marquerDOMFullscreen(actif) {
    var stage = document.querySelector('.verse-stage');
    if (!stage) return;
    document.documentElement.classList.toggle('wbw-fullscreen-html', actif);
    document.body.classList.toggle('wbw-fullscreen-mode', actif);

    var anciensAnc = document.querySelectorAll('.wbw-fs-ancestor');
    for (var a = 0; a < anciensAnc.length; a++) anciensAnc[a].classList.remove('wbw-fs-ancestor');
    var anciensHid = document.querySelectorAll('.wbw-fs-hidden');
    for (var h = 0; h < anciensHid.length; h++) anciensHid[h].classList.remove('wbw-fs-hidden');

    if (actif) {
      var cur = stage;
      while (cur && cur.parentElement && cur.parentElement !== document.body) {
        var par = cur.parentElement;
        par.classList.add('wbw-fs-ancestor');
        for (var i = 0; i < par.children.length; i++) {
          var sib = par.children[i];
          if (sib !== cur && sib.id !== 'wbwFsTopBarV1' && sib.id !== 'wbwFsHintV3') sib.classList.add('wbw-fs-hidden');
        }
        cur = par;
      }
      for (var b = 0; b < document.body.children.length; b++) {
        var child = document.body.children[b];
        if (child !== cur && child.id !== 'wbwFsTopBarV1' && child.id !== 'wbwFsHintV3' && child.tagName !== 'SCRIPT' && child.tagName !== 'STYLE') {
          child.classList.add('wbw-fs-hidden');
        }
      }
      stage.scrollTop = 0;
    }
    demanderWakeLock(actif);
    syncFsBar();
  }

  function entrerPleinEcran() {
    marquerDOMFullscreen(true);
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(function() {});
      }
    } catch (e) {}
  }

  function quitterPleinEcran() {
    marquerDOMFullscreen(false);
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(function() {});
      }
    } catch (e) {}
  }

  function installerFullscreen() {
    var stage = document.querySelector('.verse-stage');
    if (!stage) return;

    if (!document.getElementById('wbwFsTopBarV1')) {
      var bar = document.createElement('div');
      bar.id = 'wbwFsTopBarV1';
      bar.className = 'notranslate';
      bar.setAttribute('translate', 'no');
      bar.innerHTML =
        '<div class="wbw-fs-group wbw-fs-scroll">' +
          '<span id="wbwFsBadgeV1" class="wbw-fs-badge"></span>' +
          '<button type="button" id="wbwFsWbwV1" class="wbw-fs-pill">📖 Mot à mot</button>' +
          '<button type="button" id="wbwFsSuiviV1" class="wbw-fs-pill">✨ Suivi</button>' +
          '<button type="button" id="wbwFsTajwidV1" class="wbw-fs-pill">🎨 Tajwid</button>' +
          '<button type="button" id="wbwFsAutoV1" class="wbw-fs-pill">🔁 Auto</button>' +
          '<button type="button" id="wbwFsZoomOutV1" class="wbw-fs-pill" aria-label="Réduire le texte">A−</button>' +
          '<button type="button" id="wbwFsZoomInV1" class="wbw-fs-pill" aria-label="Agrandir le texte">A+</button>' +
        '</div>' +
        '<button type="button" id="wbwFsExitV1" class="wbw-fs-exit">✕ Quitter</button>';
      document.body.appendChild(bar);

      var hint = document.createElement('div');
      hint.id = 'wbwFsHintV3';
      hint.className = 'notranslate';
      hint.setAttribute('translate', 'no');
      document.body.appendChild(hint);

      document.getElementById('wbwFsExitV1').addEventListener('click', function(e) { e.stopPropagation(); quitterPleinEcran(); });
      document.getElementById('wbwFsWbwV1').addEventListener('click', function(e) { e.stopPropagation(); var b = getOrigWbw(); if (b) b.click(); setTimeout(syncFsBar, 60); });
      document.getElementById('wbwFsSuiviV1').addEventListener('click', function(e) { e.stopPropagation(); var b = getOrigSuivi(); if (b) b.click(); setTimeout(syncFsBar, 60); });
      document.getElementById('wbwFsTajwidV1').addEventListener('click', function(e) { e.stopPropagation(); var b = getOrigTajwid(); if (b) b.click(); setTimeout(syncFsBar, 60); });
      document.getElementById('wbwFsAutoV1').addEventListener('click', function(e) {
        e.stopPropagation();
        var cb = getAutoCheckbox();
        if (cb) { cb.checked = !cb.checked; cb.dispatchEvent(new Event('change', { bubbles: true })); }
        setTimeout(syncFsBar, 40);
      });
      document.getElementById('wbwFsZoomOutV1').addEventListener('click', function(e) { e.stopPropagation(); var b = findBtnByTxt(['A-', 'A−', 'A–']); if (b) b.click(); });
      document.getElementById('wbwFsZoomInV1').addEventListener('click', function(e) { e.stopPropagation(); var b = findBtnByTxt(['A+', 'A＋']); if (b) b.click(); });
    }

    if (!document.getElementById('wbwFullscreenBtnV1')) {
      var cible = document.getElementById('wbwAudioRangeBtnV110') || findBtnByTxt(['Bruit', 'Brown', 'Suivi', 'Follow', 'Tajw']);
      if (cible && cible.parentElement) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.id = 'wbwFullscreenBtnV1';
        btn.className = 'notranslate';
        btn.addEventListener('click', function() {
          if (document.body.classList.contains('wbw-fullscreen-mode')) quitterPleinEcran();
          else entrerPleinEcran();
        });
        cible.parentElement.insertBefore(btn, cible.nextSibling);
      }
    }
    syncFsBar();
  }

  // Swipe gauche/droite fluide sur iPhone / mobile en mode Plein écran
  var touchStartX = 0, touchStartY = 0, touchStartT = 0, touchIgnore = false;
  document.addEventListener('touchstart', function(e) {
    if (!document.body.classList.contains('wbw-fullscreen-mode')) return;
    if (!e.touches || e.touches.length !== 1) { touchIgnore = true; return; }
    var tgt = e.target;
    touchIgnore = Boolean(tgt && (tgt.closest('#wbwFsTopBarV1') || tgt.closest('.stage-blue-nav') || /^(BUTTON|A|INPUT|SELECT)$/i.test(tgt.tagName)));
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
    touchStartT = Date.now();
  }, { passive: true });

  document.addEventListener('touchend', function(e) {
    if (touchIgnore || !document.body.classList.contains('wbw-fullscreen-mode')) return;
    if (!e.changedTouches || !e.changedTouches.length) return;
    var dx = e.changedTouches[0].clientX - touchStartX;
    var dy = e.changedTouches[0].clientY - touchStartY;
    var dt = Date.now() - touchStartT;
    if (dt < 550 && Math.abs(dx) > 72 && Math.abs(dx) > Math.abs(dy) * 1.75) {
      var lien = dx < 0 ? document.getElementById('nextVerseLink') : document.getElementById('prevVerseLink');
      if (lien) lien.click();
    }
  }, { passive: true });

  // Raccourcis clavier sur PC en mode Plein écran
  document.addEventListener('keydown', function(e) {
    if (!document.body.classList.contains('wbw-fullscreen-mode')) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/i.test(e.target.tagName)) return;
    if (e.key === 'Escape') {
      quitterPleinEcran();
    } else if (e.code === 'Space') {
      e.preventDefault();
      var playBtn = document.querySelector('.verse-stage .stage-blue-nav button[onclick*="toggleAudio"], .verse-stage #playBtn, .verse-stage .play-btn') || findBtnByTxt(['Écouter', 'Pause', 'Listen', 'Escuchar', 'Hören', 'Ascolta', 'Dengar', 'Слушать', 'استمع']);
      if (playBtn) playBtn.click();
    } else if (e.key === 'ArrowRight') {
      var nxt = document.getElementById('nextVerseLink');
      if (nxt) nxt.click();
    } else if (e.key === 'ArrowLeft') {
      var prv = document.getElementById('prevVerseLink');
      if (prv) prv.click();
    } else if (e.key === 'r' || e.key === 'R') {
      var rep = findBtnByTxt(['Rejouer', 'Replay', 'Repetir', 'Wiederholen', 'Riascolta', 'Ulangi', 'Повторить']);
      if (rep) rep.click();
    } else if (e.key === 'w' || e.key === 'W') {
      var wbwB = getOrigWbw();
      if (wbwB) wbwB.click();
      setTimeout(syncFsBar, 60);
    } else if (e.key === 's' || e.key === 'S') {
      var suivB = getOrigSuivi();
      if (suivB) suivB.click();
      setTimeout(syncFsBar, 60);
    } else if (e.key === '+' || e.key === '=') {
      var zi = findBtnByTxt(['A+', 'A＋']);
      if (zi) zi.click();
    } else if (e.key === '-') {
      var zo = findBtnByTxt(['A-', 'A−', 'A–']);
      if (zo) zo.click();
    }
  });

  document.addEventListener('fullscreenchange', function() {
    if (!document.fullscreenElement && document.body.classList.contains('wbw-fullscreen-mode')) {
      marquerDOMFullscreen(false);
    }
  });
  document.addEventListener('click', function() { setTimeout(installerFullscreen, 50); });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installerFullscreen);
  else installerFullscreen();
  setTimeout(installerFullscreen, 300);

  if (typeof MutationObserver !== 'undefined') {
    var _bObs = document.getElementById('badgeNumEl');
    if (_bObs) {
      new MutationObserver(function() { syncFsBar(); })
        .observe(_bObs, { childList: true, characterData: true, subtree: true });
    }
  }
  setInterval(function() {
    if (document.body && document.body.classList.contains('wbw-fullscreen-mode')) syncFsBar();
  }, 500);
})();

/* __SW_AUTO_UPDATE_V1__ */
(function swAutoUpdateV1() {
  if (!('serviceWorker' in navigator)) return;
  var avaitControleur = Boolean(navigator.serviceWorker.controller);
  var reloadFait = false;
  navigator.serviceWorker.addEventListener('controllerchange', function() {
    if (!avaitControleur || reloadFait) return;
    try {
      var last = Number(sessionStorage.getItem('__swReloadTs') || 0);
      if (Date.now() - last < 15000) return;
      sessionStorage.setItem('__swReloadTs', String(Date.now()));
    } catch (e) {}
    reloadFait = true;
    window.location.reload();
  });
  window.addEventListener('load', function() {
    navigator.serviceWorker.register('/sw.js', { updateViaCache: 'none' }).then(function(reg) {
      try { reg.update(); } catch (e) {}
      document.addEventListener('visibilitychange', function() {
        if (!document.hidden) { try { reg.update(); } catch (e) {} }
      });
    }).catch(function() {});
  });
})();


/* === MODULE AUDIO MOT-A-MOT PRO V4 === */
(function() {
  if (window.__MODULE_WBW_AUDIO_CLICK_V4__) return;
  window.__MODULE_WBW_AUDIO_CLICK_V4__ = true;

  var player = null;
  var activeEl = null;
  var playToken = 0;
  var safetyTimer = null;
  var loadTimer = null;
  var jumpTimer = null;

  function getPlayer() {
    if (!player) {
      player = document.getElementById('wbwSingleWordAudio');
      if (!player) {
        player = document.createElement('audio');
        player.id = 'wbwSingleWordAudio';
        player.style.display = 'none';
        document.body.appendChild(player);
      }
      player.setAttribute('playsinline', '');
      player.preload = 'auto';

      player.addEventListener('playing', function() {
        clearTimeout(loadTimer);
        if (activeEl) activeEl.classList.remove('wbw-word-loading');
      });
      player.addEventListener('ended', nettoyerVisuel);
      player.addEventListener('error', nettoyerVisuel);
    }
    return player;
  }

  function nettoyerVisuel() {
    clearTimeout(safetyTimer);
    clearTimeout(loadTimer);
    if (activeEl) {
      activeEl.classList.remove('wbw-word-speaking', 'wbw-word-loading');
      activeEl = null;
    }
    var restes = document.querySelectorAll('.wbw-word-speaking, .wbw-word-loading');
    for (var i = 0; i < restes.length; i++) {
      restes[i].classList.remove('wbw-word-speaking', 'wbw-word-loading');
    }
  }

  function stopperMotIsole() {
    playToken++;
    nettoyerVisuel();
    if (player) {
      try {
        player.pause();
        player.currentTime = 0;
      } catch (e) {}
    }
  }

  function flasherSaut(el) {
    clearTimeout(jumpTimer);
    var anciens = document.querySelectorAll('.wbw-word-jumped');
    for (var i = 0; i < anciens.length; i++) anciens[i].classList.remove('wbw-word-jumped');
    if (!el) return;
    el.classList.add('wbw-word-jumped');
    jumpTimer = setTimeout(function() {
      el.classList.remove('wbw-word-jumped');
    }, 460);
  }

  function pad3(n) {
    return String(Math.max(1, parseInt(n, 10) || 1)).padStart(3, '0');
  }

  function trouverSV() {
    if (window.__wbwCleVersetActuelle && /^\d+:\d+$/.test(window.__wbwCleVersetActuelle)) {
      var parts = window.__wbwCleVersetActuelle.split(':');
      return { s: parseInt(parts[0], 10), v: parseInt(parts[1], 10) };
    }
    var mUrl = (location.pathname || '').match(/sourate-(\d+)-verset-(\d+)/i);
    if (mUrl) return { s: parseInt(mUrl[1], 10), v: parseInt(mUrl[2], 10) };
    return null;
  }

  function construireUrlMot(el, idx0) {
    var sv = trouverSV();
    if (!sv) return '';
    var ord = (el && el.dataset && el.dataset.wbwOrd)
      ? parseInt(el.dataset.wbwOrd, 10)
      : (idx0 + 1);
    if (!ord || ord < 1) ord = idx0 + 1;
    return 'https://audio.qurancdn.com/wbw/' + pad3(sv.s) + '_' + pad3(sv.v) + '_' + pad3(ord) + '.mp3';
  }

  function jouerMotIsole(el, idx0) {
    var url = construireUrlMot(el, idx0);
    if (!url) return false;

    var p = getPlayer();
    var myToken = ++playToken;

    nettoyerVisuel();
    activeEl = el;
    if (el) {
      el.classList.add('wbw-word-speaking');
      loadTimer = setTimeout(function() {
        if (myToken === playToken && activeEl === el && p.readyState < 3) {
          el.classList.add('wbw-word-loading');
        }
      }, 160);
    }

    safetyTimer = setTimeout(function() {
      if (myToken === playToken) nettoyerVisuel();
    }, 6500);

    try {
      if (p.src === url && p.readyState >= 2) {
        p.currentTime = 0;
      } else {
        p.pause();
        p.src = url;
      }
      var prom = p.play();
      if (prom && typeof prom.catch === 'function') {
        prom.catch(function() {
          if (myToken === playToken) nettoyerVisuel();
        });
      }
    } catch (e) {
      if (myToken === playToken) nettoyerVisuel();
    }
    return true;
  }

  function sauterMotClassique(idxM, totalM) {
    var aud = document.getElementById('ayahAudio');
    if (!aud || !aud.duration || !isFinite(aud.duration)) return;
    var dur = aud.duration;
    var tCible = 0;
    if (idxM > 0) {
      var sv = trouverSV();
      var vk = sv ? (sv.s + ':' + sv.v) : '';
      var rQdc = (typeof window.__wbwGetQdcSegmentStart === 'function' && vk)
        ? window.__wbwGetQdcSegmentStart(idxM, vk)
        : null;
      if (typeof rQdc === 'number' && isFinite(rQdc) && rQdc >= 0 && rQdc <= 0.99) {
        tCible = Math.max(0, Math.min(dur - 0.08, rQdc * dur - 0.04));
      } else if (Array.isArray(window.__wbwMotsCourants) && window.__wbwMotsCourants[idxM] && typeof window.__wbwMotsCourants[idxM].ratioDebut === 'number') {
        tCible = Math.max(0, Math.min(dur - 0.08, window.__wbwMotsCourants[idxM].ratioDebut * dur * 0.96));
      } else {
        tCible = Math.max(0, Math.min(dur - 0.08, (idxM / Math.max(1, totalM)) * dur * 0.95));
      }
    }
    try { aud.currentTime = tCible; } catch (e) {}
    if (aud.paused) aud.play().catch(function() {});
  }

  function estVersetEnLecture() {
    var aud = document.getElementById('ayahAudio');
    return !!(aud && !aud.paused && !aud.ended);
  }

  function synchroniserEtatBoutonPlay() {
    var aud = document.getElementById('ayahAudio');
    var playBtn = document.getElementById('playSyncBtn');
    var st = document.querySelector('.verse-stage');
    if (!aud || !playBtn) return;
    var lang = (document.documentElement.lang || 'fr').slice(0, 2).toLowerCase();
    var playing = !aud.paused && !aud.ended;
    if (playing) {
      if (st) st.classList.add('playing');
      playBtn.classList.add('active');
      playBtn.textContent = (lang === 'ar') ? '⏸ إيقاف مؤقت' : '⏸ Pause';
    } else {
      if (st) st.classList.remove('playing');
      playBtn.classList.remove('active');
      if (typeof window.txtPlay === 'function') {
        playBtn.textContent = window.txtPlay();
      } else {
        playBtn.textContent = (lang === 'ar') ? '▶ استمع للآية' : (lang === 'en' ? '▶ Listen to verse' : (lang === 'es' ? '▶ Escuchar aleya' : '▶ Écouter le verset'));
      }
    }
  }

  function attacherArretAuto() {
    var aud = document.getElementById('ayahAudio');
    if (aud && !aud.__wbwStopHookedV4) {
      aud.__wbwStopHookedV4 = true;
      aud.addEventListener('play', function() {
        stopperMotIsole();
        synchroniserEtatBoutonPlay();
        var sv = trouverSV();
        if (sv && typeof window.__wbwGetQdcSegmentStart === 'function') {
          window.__wbwGetQdcSegmentStart(0, sv.s + ':' + sv.v);
        }
      });
      aud.addEventListener('playing', synchroniserEtatBoutonPlay);
      aud.addEventListener('pause', synchroniserEtatBoutonPlay);
      aud.addEventListener('ended', synchroniserEtatBoutonPlay);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', attacherArretAuto);
  } else {
    attacherArretAuto();
  }
  window.addEventListener('popstate', stopperMotIsole);
  document.addEventListener('visibilitychange', function() {
    if (document.hidden) stopperMotIsole();
  });

  window.__wbwAudioClickPro = {
    jouer: jouerMotIsole,
    stopper: stopperMotIsole,
    estVersetEnLecture: estVersetEnLecture,
    flasherSaut: flasherSaut,
    sauterMotClassique: sauterMotClassique,
    attacherArretAuto: attacherArretAuto
  };
})();

/* CT_NIGHT_OLED_JS_V1_START */
(function(){
  if (window.__ctOledVersetMountedV518) return;
  window.__ctOledVersetMountedV518 = true;
  var STORAGE_KEY = 'corantafsir_oled_night';
  var MASTER_CSS = "\n/* CT_NIGHT_OLED_V1_START */\nhtml, body {\n  max-width: 100% !important;\n  overflow-x: hidden !important;\n}\n\n#ctNightToggleBtn {\n  position: fixed !important;\n  top: 12px !important;\n  right: 14px !important;\n  left: auto !important;\n  z-index: 999999 !important;\n  display: inline-flex !important;\n  align-items: center !important;\n  justify-content: center !important;\n  gap: 6px !important;\n  height: 32px !important;\n  padding: 0 11px !important;\n  border-radius: 999px !important;\n  background: rgba(7, 16, 30, 0.88) !important;\n  border: 1px solid rgba(234, 179, 8, 0.38) !important;\n  color: #e2e8f0 !important;\n  -webkit-text-fill-color: #e2e8f0 !important;\n  font-family: inherit !important;\n  font-size: 0.72rem !important;\n  font-weight: 700 !important;\n  line-height: 1 !important;\n  white-space: nowrap !important;\n  cursor: pointer !important;\n  backdrop-filter: blur(10px) !important;\n  -webkit-backdrop-filter: blur(10px) !important;\n  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.42) !important;\n  transition: background 0.2s ease, border-color 0.2s ease, color 0.2s ease !important;\n  user-select: none !important;\n  -webkit-tap-highlight-color: transparent !important;\n  box-sizing: border-box !important;\n  max-width: calc(100vw - 20px) !important;\n}\n#ctNightToggleBtn svg {\n  width: 13px !important;\n  height: 13px !important;\n  flex-shrink: 0 !important;\n  color: #eab308 !important;\n}\n\na, button, select, input, label {\n  -webkit-tap-highlight-color: transparent !important;\n}\na:focus:not(:focus-visible),\nbutton:focus:not(:focus-visible) {\n  outline: none !important;\n}\n\n/* Lien Retour aux 114 Sourates UNIQUEMENT (ne touche PAS a #prevVerseLink) */\nhtml body a.home-btn {\n  display: inline-flex !important;\n  align-items: center !important;\n  gap: 8px !important;\n  width: fit-content !important;\n  max-width: max-content !important;\n  background: transparent !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  border: none !important;\n  outline: none !important;\n  box-shadow: none !important;\n  padding: 4px 2px !important;\n}\n\n/* Espacement genereux des gloses mot-a-mot (meme a grand zoom A+) */\nhtml body .wbw-stage-grid,\nhtml body #wbwStageContainer {\n  gap: 16px 18px !important;\n  padding: 12px 8px !important;\n}\nhtml body .wbw-word-box {\n  padding: 10px 14px !important;\n  margin: 0 2px !important;\n  min-width: 98px !important;\n  border-radius: 14px !important;\n  transition:\n    opacity 0.18s cubic-bezier(0.22, 1, 0.36, 1),\n    transform 0.18s cubic-bezier(0.22, 1, 0.36, 1),\n    background-color 0.18s ease,\n    border-color 0.18s ease !important;\n}\nhtml body .wbw-tr {\n  padding: 5px 6px 0 !important;\n}\n\n/* =====================================================================\n   ANIMATIONS APPLE MUSIC LYRICS V5.18 (FLASH CHAMPAGNE CHAUD, 0% BLEU)\n   ===================================================================== */\n@keyframes ctOledAppleFlash {\n  0% {\n    transform: translateY(0) scale(1);\n    text-shadow: 0 0 0 rgba(255, 248, 230, 0);\n  }\n  24% {\n    transform: translateY(-3px) scale(1.06);\n    text-shadow:\n      0 0 12px rgba(255, 248, 228, 0.85),\n      0 0 26px rgba(234, 179, 8, 0.42),\n      0 0 42px rgba(203, 182, 134, 0.18);\n  }\n  100% {\n    transform: translateY(-1.5px) scale(1.03);\n    text-shadow:\n      0 0 8px rgba(255, 246, 220, 0.50),\n      0 0 18px rgba(234, 179, 8, 0.26);\n  }\n}\n\n@keyframes ctNormalAppleFlash {\n  0% {\n    transform: translateY(0) scale(1);\n    text-shadow: 0 0 0 rgba(255, 255, 255, 0);\n  }\n  26% {\n    transform: translateY(-3px) scale(1.06);\n    text-shadow:\n      0 0 12px rgba(255, 255, 255, 0.88),\n      0 0 24px rgba(56, 189, 248, 0.68),\n      0 0 40px rgba(234, 179, 8, 0.22);\n  }\n  100% {\n    transform: translateY(-1.5px) scale(1.03);\n    text-shadow:\n      0 0 8px rgba(255, 255, 255, 0.68),\n      0 0 18px rgba(56, 189, 248, 0.48);\n  }\n}\n\n/* PRESERVATION TOTALE DES COULEURS TAJWEED */\nhtml body #arabicVerseEl,\nhtml body #arabicVerseEl *,\nhtml body .arabic-glow-verse,\nhtml body .arabic-glow-verse *,\nhtml body #wbwStageContainer .wbw-word-box,\nhtml body #wbwStageContainer .wbw-word-box * {\n  -webkit-text-fill-color: currentColor !important;\n}\n\n/* Base des mots en mode Apple Music Lyrics (Mode Normal & Mode Noir) */\n#arabicVerseEl.ct-lyrics-active .ar-word-follow,\n#arabicVerseEl.ct-lyrics-active .inline-clickable-word,\n#arabicVerseEl.follow-active .ar-word-follow,\n#arabicVerseEl.follow-active .inline-clickable-word {\n  display: inline-block !important;\n  background: transparent !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  outline: none !important;\n  padding: 0 3px !important;\n  will-change: opacity, transform, text-shadow;\n  transition:\n    opacity 0.18s cubic-bezier(0.22, 1, 0.36, 1),\n    color 0.18s cubic-bezier(0.22, 1, 0.36, 1),\n    transform 0.18s cubic-bezier(0.22, 1, 0.36, 1),\n    text-shadow 0.18s cubic-bezier(0.22, 1, 0.36, 1) !important;\n}\n\n/* Mode Normal : vague fluide Apple Music */\nhtml:not(.ct-black-mode) #arabicVerseEl.ct-lyrics-active .ct-w-next,\nhtml:not(.ct-black-mode) #wbwStageContainer.ct-wbw-lyrics-active .wbw-word-box.ct-w-next {\n  opacity: 0.38 !important;\n  transform: translateY(0) scale(1) !important;\n  animation: none !important;\n}\nhtml:not(.ct-black-mode) #arabicVerseEl.ct-lyrics-active .ct-w-soon,\nhtml:not(.ct-black-mode) #wbwStageContainer.ct-wbw-lyrics-active .wbw-word-box.ct-w-soon {\n  opacity: 0.54 !important;\n  transform: translateY(0) scale(1) !important;\n  animation: none !important;\n}\nhtml:not(.ct-black-mode) #arabicVerseEl.ct-lyrics-active .ct-w-done,\nhtml:not(.ct-black-mode) #wbwStageContainer.ct-wbw-lyrics-active .wbw-word-box.ct-w-done {\n  opacity: 0.84 !important;\n  transform: translateY(0) scale(1) !important;\n  animation: none !important;\n}\nhtml:not(.ct-black-mode) #arabicVerseEl.ct-lyrics-active .ct-w-now {\n  opacity: 1 !important;\n  color: #ffffff !important;\n  filter: none !important;\n  animation: ctNormalAppleFlash 0.44s cubic-bezier(0.22, 1, 0.36, 1) forwards !important;\n}\n\n/* =====================================================================\n   MODE NOIR PUR OLED (#000000) — ZERO BLEU, ZERO CYAN, ZERO RGB\n   ===================================================================== */\nhtml.ct-black-mode,\n:root.ct-black-mode {\n  --bg-main: #000000 !important;\n  --bg-card: #08080a !important;\n  --bg-elevated: #0e0e12 !important;\n  --sky-accent: #52525b !important;\n  --sky-bright: #a1a1aa !important;\n  --sky-light: #d4d4d8 !important;\n  --sky-dim: rgba(255, 255, 255, 0.06) !important;\n  --accent: #a1a1aa !important;\n  --accent-color: #a1a1aa !important;\n  --primary: #cbb686 !important;\n  --primary-color: #cbb686 !important;\n  --cyan: #a1a1aa !important;\n  --gold: #cbb686 !important;\n  --gold-soft: #cbb686 !important;\n  --gold-dim: rgba(203, 182, 134, 0.08) !important;\n  --text-main: #e4e4e7 !important;\n  --text-muted: #9a9aa4 !important;\n  --border-color: rgba(255, 255, 255, 0.08) !important;\n}\n\nhtml.ct-black-mode,\nhtml.ct-black-mode body {\n  background: #000000 !important;\n  background-color: #000000 !important;\n  background-image: none !important;\n  color: #d4d4d8 !important;\n}\n\n/* Ciel noir pur + etoiles blanches discretes (sans lune ni soleil) */\nhtml.ct-black-mode body .cosmos-exterior-wrapper {\n  display: block !important;\n  visibility: visible !important;\n  background: #000000 !important;\n  background-color: #000000 !important;\n  background-image: none !important;\n}\nhtml.ct-black-mode body #fullPageSkyCanvas {\n  display: block !important;\n  visibility: visible !important;\n  z-index: 2 !important;\n  opacity: 0.40 !important;\n  filter: grayscale(100%) contrast(1.50) brightness(1.30) !important;\n  mix-blend-mode: screen !important;\n}\nhtml.ct-black-mode body #flatEarthSun,\nhtml.ct-black-mode body .flat-earth-sun,\nhtml.ct-black-mode body #flatEarthMoon,\nhtml.ct-black-mode body .flat-earth-moon {\n  display: none !important;\n  opacity: 0 !important;\n  visibility: hidden !important;\n  animation: none !important;\n}\n\nhtml.ct-black-mode body #ctNightToggleBtn {\n  background: #0d0d10 !important;\n  background-color: #0d0d10 !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.14) !important;\n  color: #b4b4bc !important;\n  -webkit-text-fill-color: #b4b4bc !important;\n  box-shadow: none !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\nhtml.ct-black-mode body #ctNightToggleBtn svg {\n  color: #cbb686 !important;\n}\n\n/* Neutralisation globale des halos/ombres neon/cyan en Mode Noir */\nhtml.ct-black-mode body *,\nhtml.ct-black-mode body *::before,\nhtml.ct-black-mode body *::after {\n  box-shadow: none !important;\n  border-image: none !important;\n}\nhtml.ct-black-mode body *:not(.ct-w-now):not(.active):not(.speaking):not(.playing):not(.current):not(.highlight),\nhtml.ct-black-mode body *::before,\nhtml.ct-black-mode body *::after {\n  text-shadow: none !important;\n}\n\n/* Coupure des pseudo-elements RGB uniquement sur les cartes/blocs principaux */\nhtml.ct-black-mode body .panel::before,\nhtml.ct-black-mode body .panel::after,\nhtml.ct-black-mode body .verse-stage::before,\nhtml.ct-black-mode body .verse-stage::after,\nhtml.ct-black-mode body [class*=\"tafsir\"]::before,\nhtml.ct-black-mode body [class*=\"tafsir\"]::after,\nhtml.ct-black-mode body [class*=\"card\"]::before,\nhtml.ct-black-mode body [class*=\"card\"]::after,\nhtml.ct-black-mode body [class*=\"glow\"]::before,\nhtml.ct-black-mode body [class*=\"glow\"]::after {\n  display: none !important;\n  content: none !important;\n  background: none !important;\n  animation: none !important;\n}\n\n/* 1) SURFACES PRINCIPALES */\nhtml.ct-black-mode body header.top-nav {\n  background: transparent !important;\n  background-image: none !important;\n  border: none !important;\n  border-bottom: 1px solid rgba(255, 255, 255, 0.06) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\nhtml.ct-black-mode body main.panel {\n  background: #060608 !important;\n  background-color: #060608 !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.07) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\nhtml.ct-black-mode body .audio-control-strip {\n  background: #0a0a0d !important;\n  background-color: #0a0a0d !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.07) !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\nhtml.ct-black-mode body section.verse-stage,\nhtml.ct-black-mode body #verseStage {\n  background: #070709 !important;\n  background-color: #070709 !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.08) !important;\n  animation: none !important;\n}\nhtml.ct-black-mode body section.verse-stage.playing,\nhtml.ct-black-mode body #verseStage.playing {\n  background: transparent !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  border: 1px solid rgba(203, 182, 134, 0.22) !important;\n}\n/* Ligne d'aide/info au-dessus du bloc verset */\nhtml.ct-black-mode body #verseStage > div:not(#arabicVerseEl):not(#wbwStageContainer):not(#frenchVerseEl):not(.stage-blue-nav):not([class*=\"progress\"]),\nhtml.ct-black-mode body #verseStage > p:not(#frenchVerseEl),\nhtml.ct-black-mode body [class*=\"wbw-info\"],\nhtml.ct-black-mode body [class*=\"wbw-hint\"],\nhtml.ct-black-mode body [class*=\"wbw-tip\"],\nhtml.ct-black-mode body [class*=\"stage-hint\"],\nhtml.ct-black-mode body [class*=\"follow-hint\"] {\n  color: #8e8e98 !important;\n  -webkit-text-fill-color: #8e8e98 !important;\n  text-shadow: none !important;\n}\nhtml.ct-black-mode body [class*=\"tafsir\"]:not(h1):not(h2):not(h3):not(p):not(span):not(a),\nhtml.ct-black-mode body [class*=\"asbab\"]:not(h1):not(h2):not(h3):not(p):not(span):not(a),\nhtml.ct-black-mode body [class*=\"context\"]:not(h1):not(h2):not(h3):not(p):not(span):not(a),\nhtml.ct-black-mode body [class*=\"hadith\"]:not(h1):not(h2):not(h3):not(p):not(span):not(a),\nhtml.ct-black-mode body [class*=\"exegese\"]:not(h1):not(h2):not(h3):not(p):not(span):not(a),\nhtml.ct-black-mode body [class*=\"miracle\"]:not(button):not(span):not(a),\nhtml.ct-black-mode body .guide-box {\n  background: #08080a !important;\n  background-color: #08080a !important;\n  background-image: none !important;\n  border-color: rgba(255, 255, 255, 0.07) !important;\n}\n\n/* Barre de progression audio : sable champagne discret */\nhtml.ct-black-mode body [class*=\"progress-track\"],\nhtml.ct-black-mode body [class*=\"progress-bg\"],\nhtml.ct-black-mode body .audio-progress-wrap {\n  background: #18181d !important;\n  background-image: none !important;\n}\nhtml.ct-black-mode body [class*=\"progress-bar\"],\nhtml.ct-black-mode body [id*=\"progressBar\"],\nhtml.ct-black-mode body [id*=\"ProgressBar\"] {\n  background: linear-gradient(90deg, #8a7852 0%, #e6d5a8 100%) !important;\n  box-shadow: none !important;\n}\n\n/* 2) SUPPRESSION TOTALE DES DOUBLE-BORDURES */\nhtml.ct-black-mode body .interface-layer,\nhtml.ct-black-mode body .centered-container,\nhtml.ct-black-mode body .main-header,\nhtml.ct-black-mode body .title-group,\nhtml.ct-black-mode body .title-top-row,\nhtml.ct-black-mode body .header-right-badges,\nhtml.ct-black-mode body .meta-badges,\nhtml.ct-black-mode body .lang-switcher-group,\nhtml.ct-black-mode body .audio-left,\nhtml.ct-black-mode body .rp,\nhtml.ct-black-mode body #reciterPicker,\nhtml.ct-black-mode body .zoom-btn-group,\nhtml.ct-black-mode body .brown-noise-group,\nhtml.ct-black-mode body #brownNoiseGroup,\nhtml.ct-black-mode body .brown-vol-box,\nhtml.ct-black-mode body .auto-scroll-toggle,\nhtml.ct-black-mode body .stage-blue-nav,\nhtml.ct-black-mode body .stage-blue-nav > div,\nhtml.ct-black-mode body .wbw-stage-grid,\nhtml.ct-black-mode body .tajweed-legend-bar {\n  background: transparent !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  border: none !important;\n  outline: none !important;\n  box-shadow: none !important;\n  backdrop-filter: none !important;\n  -webkit-backdrop-filter: none !important;\n}\n\nhtml.ct-black-mode body .lang-switcher-group {\n  padding: 2px 0 !important;\n}\n\n/* Lien Retour aux 114 Sourates */\nhtml.ct-black-mode body a.home-btn {\n  background: transparent !important;\n  border: none !important;\n  color: #a1a1aa !important;\n  -webkit-text-fill-color: #a1a1aa !important;\n}\nhtml.ct-black-mode body a.home-btn .nav-logo-svg {\n  filter: grayscale(100%) brightness(0.88) !important;\n  opacity: 0.90 !important;\n}\nhtml.ct-black-mode body a.home-btn span {\n  color: #a1a1aa !important;\n  -webkit-text-fill-color: #a1a1aa !important;\n}\n\n/* Badges d'en-tete & Bouton PDF Book (desature en sable mat OLED) */\nhtml.ct-black-mode body .revelation-pill,\nhtml.ct-black-mode body #typeSouratePillEl,\nhtml.ct-black-mode body .badge-num,\nhtml.ct-black-mode body #badgeNumEl {\n  background: #121216 !important;\n  background-color: #121216 !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.11) !important;\n  color: #b4b4bc !important;\n  -webkit-text-fill-color: #b4b4bc !important;\n}\nhtml.ct-black-mode body #revOrderTagEl,\nhtml.ct-black-mode body .meta-badges .tag,\nhtml.ct-black-mode body a[href*=\".pdf\"],\nhtml.ct-black-mode body a[class*=\"pdf\"],\nhtml.ct-black-mode body button[class*=\"pdf\"] {\n  background: #13110d !important;\n  background-color: #13110d !important;\n  background-image: none !important;\n  border: 1px solid rgba(203, 182, 134, 0.28) !important;\n  color: #cbb686 !important;\n  -webkit-text-fill-color: #cbb686 !important;\n}\n\n/* 3) SWITCH \"ENCHAINER AUTOMATIQUEMENT\" */\nhtml.ct-black-mode body .auto-scroll-toggle .switch-slider {\n  filter: grayscale(100%) sepia(32%) brightness(0.82) contrast(0.95) !important;\n  box-shadow: none !important;\n}\nhtml.ct-black-mode body .auto-scroll-toggle .switch-text {\n  color: #b8b8c2 !important;\n  -webkit-text-fill-color: #b8b8c2 !important;\n}\n\n/* 4) BOUTONS INTERACTIFS */\nhtml.ct-black-mode body button:not(#ctNightToggleBtn),\nhtml.ct-black-mode body a.btn-blue-nav,\nhtml.ct-black-mode body #prevVerseLink,\nhtml.ct-black-mode body #nextVerseLink,\nhtml.ct-black-mode body select.verse-jumper-select,\nhtml.ct-black-mode body select.reciter-mini {\n  background: #111115 !important;\n  background-color: #111115 !important;\n  background-image: none !important;\n  border: 1px solid rgba(255, 255, 255, 0.11) !important;\n  color: #d4d4d8 !important;\n  -webkit-text-fill-color: #d4d4d8 !important;\n  outline: none !important;\n  box-shadow: none !important;\n  animation: none !important;\n}\nhtml.ct-black-mode body button:not(#ctNightToggleBtn).active,\nhtml.ct-black-mode body button:not(#ctNightToggleBtn)[aria-pressed=\"true\"],\nhtml.ct-black-mode body .lang-pill-btn.active {\n  background: #1a1813 !important;\n  background-color: #1a1813 !important;\n  border-color: rgba(203, 182, 134, 0.38) !important;\n  color: #ebd8a7 !important;\n  -webkit-text-fill-color: #ebd8a7 !important;\n}\nhtml.ct-black-mode body button:not(#ctNightToggleBtn):hover,\nhtml.ct-black-mode body a.btn-blue-nav:hover {\n  background: #19191f !important;\n  border-color: rgba(203, 182, 134, 0.34) !important;\n  color: #f0e2c2 !important;\n  -webkit-text-fill-color: #f0e2c2 !important;\n}\nhtml.ct-black-mode body .rp > div,\nhtml.ct-black-mode body #reciterPicker > div {\n  background: #0c0c10 !important;\n  border: 1px solid rgba(255, 255, 255, 0.12) !important;\n}\n\n/* Mode Plein Ecran */\nhtml.ct-black-mode body [class*=\"fullscreen\"],\nhtml.ct-black-mode body [id*=\"fullscreen\"],\nhtml.ct-black-mode body [class*=\"zen-mode\"],\nhtml.ct-black-mode body [id*=\"zenMode\"],\nhtml.ct-black-mode body :fullscreen {\n  background: #000000 !important;\n  background-color: #000000 !important;\n  background-image: none !important;\n}\n\n/* Typographie douce nocturne */\nhtml.ct-black-mode body h1,\nhtml.ct-black-mode body h2,\nhtml.ct-black-mode body h3,\nhtml.ct-black-mode body h4 {\n  color: #e4e4e7 !important;\n  -webkit-text-fill-color: #e4e4e7 !important;\n  filter: none !important;\n}\nhtml.ct-black-mode body p,\nhtml.ct-black-mode body li,\nhtml.ct-black-mode body .french-glow-verse,\nhtml.ct-black-mode body #frenchVerseEl {\n  color: #c8c8d0 !important;\n  -webkit-text-fill-color: #c8c8d0 !important;\n}\nhtml.ct-black-mode body .arabic-surah {\n  color: #cbb686 !important;\n  -webkit-text-fill-color: #cbb686 !important;\n}\nhtml.ct-black-mode body .arabic-glow-verse,\nhtml.ct-black-mode body #arabicVerseEl {\n  color: #e2d5b8 !important;\n}\n\n/* 5) APPLE MUSIC LYRICS OLED — LECTURE NORMALE */\nhtml.ct-black-mode body #arabicVerseEl.ct-lyrics-active .ct-w-next,\nhtml.ct-black-mode body #arabicVerseEl.follow-active .ar-word-follow:not(.active):not(.speaking):not(.playing):not(.ct-w-now):not(.ct-w-done):not(.ct-w-soon),\nhtml.ct-black-mode body #arabicVerseEl.follow-active .inline-clickable-word:not(.active):not(.speaking):not(.playing):not(.ct-w-now):not(.ct-w-done):not(.ct-w-soon) {\n  opacity: 0.32 !important;\n  color: #b5a789 !important;\n  filter: none !important;\n  text-shadow: none !important;\n  transform: translateY(0) scale(1) !important;\n  animation: none !important;\n}\nhtml.ct-black-mode body #arabicVerseEl.ct-lyrics-active .ct-w-soon {\n  opacity: 0.50 !important;\n  color: #cbbda0 !important;\n  filter: none !important;\n  text-shadow: none !important;\n  transform: translateY(0) scale(1) !important;\n  animation: none !important;\n}\nhtml.ct-black-mode body #arabicVerseEl.ct-lyrics-active .ct-w-done {\n  opacity: 0.80 !important;\n  color: #dfd1b0 !important;\n  filter: none !important;\n  text-shadow: none !important;\n  transform: translateY(0) scale(1) !important;\n  animation: none !important;\n}\nhtml.ct-black-mode body #arabicVerseEl.ct-lyrics-active .ct-w-now,\nhtml.ct-black-mode body #arabicVerseEl span.active,\nhtml.ct-black-mode body #arabicVerseEl span.speaking,\nhtml.ct-black-mode body #arabicVerseEl span.playing,\nhtml.ct-black-mode body #arabicVerseEl span.current,\nhtml.ct-black-mode body #arabicVerseEl span.highlight,\nhtml.ct-black-mode body .arabic-glow-verse span.active,\nhtml.ct-black-mode body .arabic-glow-verse span.speaking,\nhtml.ct-black-mode body .arabic-glow-verse span.playing,\nhtml.ct-black-mode body .arabic-glow-verse span.current,\nhtml.ct-black-mode body .arabic-glow-verse span.highlight,\nhtml.ct-black-mode body #arabicVerseEl .inline-clickable-word.playing,\nhtml.ct-black-mode body .inline-clickable-word.playing,\nhtml.ct-black-mode body .inline-clickable-word.active,\nhtml.ct-black-mode body .ar-word-follow.active,\nhtml.ct-black-mode body .ar-word.active,\nhtml.ct-black-mode body .follow-word.active,\nhtml.ct-black-mode body .karaoke-word.active,\nhtml.ct-black-mode body [data-word-index].active,\nhtml.ct-black-mode body [data-widx].active,\nhtml.ct-black-mode body [data-ct-widx].active {\n  opacity: 1 !important;\n  background: transparent !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  outline: none !important;\n  color: #fff8e6 !important;\n  filter: none !important;\n  text-shadow:\n    0 0 8px rgba(255, 246, 220, 0.50),\n    0 0 18px rgba(234, 179, 8, 0.26) !important;\n  animation: ctOledAppleFlash 0.44s cubic-bezier(0.22, 1, 0.36, 1) forwards !important;\n}\n\n/* 6) APPLE MUSIC LYRICS OLED — MODE MOT-A-MOT (.wbw-ar & .wbw-tr SANS CYAN) */\nhtml.ct-black-mode body #wbwStageContainer .wbw-word-box,\nhtml.ct-black-mode body .wbw-word-box {\n  background: transparent !important;\n  background-color: transparent !important;\n  background-image: none !important;\n  border: none !important;\n  box-shadow: none !important;\n  filter: none !important;\n}\nhtml.ct-black-mode body #wbwStageContainer .wbw-word-box .wbw-ar,\nhtml.ct-black-mode body .wbw-ar {\n  color: #e2d5b8 !important;\n  text-shadow: none !important;\n  filter: none !important;\n}\nhtml.ct-black-mode body #wbwStageContainer .wbw-word-box .wbw-tr,\nhtml.ct-black-mode body .wbw-tr {\n  color: #9e9ea9 !important;\n  border-top-color: rgba(255, 255, 255, 0.08) !important;\n  text-shadow: none !important;\n  filter: none !important;\n}\nhtml.ct-black-mode body #wbwStageContainer .wbw-word-box:hover,\nhtml.ct-black-mode body .wbw-word-box:hover {\n  background: transparent !important;\n  background-image: none !important;\n  border-color: transparent !important;\n  box-shadow: none !important;\n}\nhtml.ct-black-mode body #wbwStageContainer.ct-wbw-lyrics-active .wbw-word-box.ct-w-next {\n  opacity: 0.34 !important;\n  transform: translateY(0) scale(1) !important;\n}\nhtml.ct-black-mode body #wbwStageContainer.ct-wbw-lyrics-active .wbw-word-box.ct-w-soon {\n  opacity: 0.52 !important;\n  transform: translateY(0) scale(1) !important;\n}\nhtml.ct-black-mode body #wbwStageContainer.ct-wbw-lyrics-active .wbw-word-box.ct-w-done {\n  opacity: 0.80 !important;\n  transform: translateY(0) scale(1) !important;\n}\nhtml.ct-black-mode body #wbwStageContainer .wbw-word-box.playing,\nhtml.ct-black-mode body #wbwStageContainer .wbw-word-box.ct-w-now,\nhtml.ct-black-mode body .wbw-word-box.playing {\n  opacity: 1 !important;\n  background: #15130e !important;\n  background-color: #15130e !important;\n  background-image: none !important;\n  border: 1px solid rgba(203, 182, 134, 0.34) !important;\n  border-color: rgba(203, 182, 134, 0.34) !important;\n  box-shadow: none !important;\n  filter: none !important;\n  transform: translateY(-2.5px) scale(1.035) !important;\n}\nhtml.ct-black-mode body #wbwStageContainer .wbw-word-box.playing .wbw-ar,\nhtml.ct-black-mode body #wbwStageContainer .wbw-word-box.ct-w-now .wbw-ar,\nhtml.ct-black-mode body .wbw-word-box.playing .wbw-ar {\n  color: #fff8e6 !important;\n  filter: none !important;\n  text-shadow:\n    0 0 8px rgba(255, 246, 220, 0.54),\n    0 0 20px rgba(234, 179, 8, 0.30) !important;\n  animation: ctOledAppleFlash 0.44s cubic-bezier(0.22, 1, 0.36, 1) forwards !important;\n}\nhtml.ct-black-mode body #wbwStageContainer .wbw-word-box.playing .wbw-tr,\nhtml.ct-black-mode body #wbwStageContainer .wbw-word-box.ct-w-now .wbw-tr,\nhtml.ct-black-mode body .wbw-word-box.playing .wbw-tr {\n  color: #e6d5a8 !important;\n  border-top-color: rgba(203, 182, 134, 0.28) !important;\n  text-shadow: none !important;\n  filter: none !important;\n  animation: none !important;\n}\n\n/* Compatibilite Tajwid + Karaoke */\nhtml.ct-black-mode body #arabicVerseEl tajweed,\nhtml.ct-black-mode body #arabicVerseEl [class*=\"taj\"],\nhtml.ct-black-mode body #arabicVerseEl [class*=\"tj-\"],\nhtml.ct-black-mode body #arabicVerseEl [class*=\"ghunnah\"],\nhtml.ct-black-mode body #arabicVerseEl [class*=\"qalqalah\"],\nhtml.ct-black-mode body #arabicVerseEl [class*=\"madd\"],\nhtml.ct-black-mode body #arabicVerseEl [class*=\"idgham\"],\nhtml.ct-black-mode body #arabicVerseEl [class*=\"ikhfa\"],\nhtml.ct-black-mode body #arabicVerseEl [class*=\"iqlab\"],\nhtml.ct-black-mode body #arabicVerseEl [class*=\"silent\"],\nhtml.ct-black-mode body #arabicVerseEl [class*=\"ham_wasl\"],\nhtml.ct-black-mode body #arabicVerseEl [class*=\"slnt\"],\nhtml.ct-black-mode body #wbwStageContainer tajweed,\nhtml.ct-black-mode body #wbwStageContainer [class*=\"taj\"],\nhtml.ct-black-mode body #wbwStageContainer [class*=\"tj-\"] {\n  -webkit-text-fill-color: currentColor !important;\n  background: transparent !important;\n  border: none !important;\n  animation: none !important;\n  filter: none !important;\n}\n\nhtml.ct-black-mode body a:not(.home-btn):not(.btn-blue-nav) {\n  color: #cbb686 !important;\n}\n\n/* 7) CADRAGE IPHONE SAFARI */\n@media (max-width: 768px) {\n  body {\n    padding-top: 38px !important;\n  }\n  #mainTitleEl,\n  .title-top-row h1 {\n    padding-right: 72px !important;\n    box-sizing: border-box !important;\n  }\n  #ctNightToggleBtn {\n    top: max(8px, env(safe-area-inset-top)) !important;\n    right: 10px !important;\n    left: auto !important;\n    height: 26px !important;\n    padding: 0 9px !important;\n    font-size: 0.66rem !important;\n    gap: 4px !important;\n    max-width: calc(100vw - 20px) !important;\n  }\n  #ctNightToggleBtn svg {\n    width: 12px !important;\n    height: 12px !important;\n  }\n}\n/* CT_NIGHT_OLED_V1_END */\n";
  var _busyV = false;

  try {
    if (localStorage.getItem(STORAGE_KEY) === '1') {
      document.documentElement.classList.add('ct-black-mode');
    }
  } catch(e){}

  function isBlackMode(){ return document.documentElement.classList.contains('ct-black-mode'); }

  function ensureMasterStyleLast(){
    var targetParent = document.body || document.head || document.documentElement;
    if (!targetParent) return;
    var st = document.getElementById('ctVersetOledMaster');
    if (!st) {
      st = document.createElement('style');
      st.id = 'ctVersetOledMaster';
      st.textContent = MASTER_CSS;
      targetParent.appendChild(st);
    } else if (st.parentNode !== targetParent || targetParent.lastElementChild !== st) {
      targetParent.appendChild(st);
    }
  }

  /* =====================================================================
     MOTEUR APPLE MUSIC LYRICS V5.18 — 60fps QDC + WBW WAVE + TENUE FINALE PROPRE
     ===================================================================== */
  var _lyrRaf = 0;
  var _lyrSpans = [];
  var _lyrWeights = [];
  var _lyrLastIdx = -1;
  var _wbwLastIdx = -1;
  var _wrappingDom = false;

  function isWbwOn(){
    var c = document.getElementById('wbwStageContainer');
    return Boolean(c && c.style.display !== 'none');
  }

  function isSuiviDisabledByUser(){
    return false;
  }

  function wrapWordsPreservingTajweed(ar){
    if (_wrappingDom) return [];
    _wrappingDom = true;
    try {
      var frag = document.createDocumentFragment();
      var currentWord = null;
      var wordCount = 0;

      function ensureWord(){
        if (!currentWord) {
          currentWord = document.createElement('span');
          currentWord.className = 'ar-word-follow';
          currentWord.setAttribute('data-ct-widx', String(wordCount++));
        }
        return currentWord;
      }

      function flushWord(){
        if (currentWord && currentWord.childNodes.length > 0) {
          frag.appendChild(currentWord);
        }
        currentWord = null;
      }

      function appendTextWithSplits(txt, wrapperTag){
        if (!txt) return;
        var parts = txt.split(/(\s+)/);
        for (var p = 0; p < parts.length; p++) {
          var part = parts[p];
          if (!part) continue;
          if (/^\s+$/.test(part)) {
            flushWord();
            frag.appendChild(document.createTextNode(' '));
          } else {
            var w = ensureWord();
            if (wrapperTag) {
              var clone = wrapperTag.cloneNode(false);
              clone.textContent = part;
              w.appendChild(clone);
            } else {
              w.appendChild(document.createTextNode(part));
            }
          }
        }
      }

      var children = Array.prototype.slice.call(ar.childNodes);
      for (var i = 0; i < children.length; i++) {
        var node = children[i];
        if (node.nodeType === 3) {
          appendTextWithSplits(node.nodeValue || '', null);
        } else if (node.nodeType === 1) {
          var txt = node.textContent || '';
          if (!txt) continue;
          if (/^\s+$/.test(txt)) {
            flushWord();
            frag.appendChild(document.createTextNode(' '));
          } else if (/\s/.test(txt) && node.children.length === 0) {
            appendTextWithSplits(txt, node);
          } else {
            ensureWord().appendChild(node);
          }
        }
      }
      flushWord();

      ar.innerHTML = '';
      ar.appendChild(frag);
      return Array.prototype.slice.call(ar.querySelectorAll('.ar-word-follow'));
    } finally {
      _wrappingDom = false;
    }
  }

  function computePhoneticWeights(spans){
    var n = spans.length;
    if (n === 0) return [];
    var texts = spans.map(function(sp){ return (sp.textContent || '').trim(); });
    var bases = texts.map(function(t){ return t.replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, ''); });
    var raw = [];
    var total = 0;

    for (var i = 0; i < n; i++) {
      var clean = texts[i];
      var base = bases[i];
      var score = Math.max(2.2, base.length * 1.0);

      var mMadd = clean.match(/\u0653/g);
      if (mMadd) score += mMadd.length * 5.8;

      if (i + 1 < n && /[اويى]$/.test(base) && /^[أإآ]/.test(bases[i + 1])) {
        if (!mMadd) score += 4.2;
      }

      var mDag = clean.match(/\u0670/g);
      if (mDag) score += mDag.length * 1.4;

      if (base.length > 1) {
        var mInt = base.slice(1).match(/[اويى]/g);
        if (mInt) score += mInt.length * 1.15;
      }

      var mShad = clean.match(/\u0651/g);
      if (mShad) score += mShad.length * 1.1;
      var mGhun = clean.match(/[نم]\u0651/g);
      if (mGhun) score += mGhun.length * 2.2;

      if (/ن(?:\u0652|\u06E1)?[تثجدذزسشصضطظفقك]/.test(clean)) {
        score += 2.2;
      } else if (i + 1 < n && /ن$/.test(base) && /^[تثجدذزسشصضطظفقكملور]/.test(bases[i + 1])) {
        score += 1.6;
      }

      if (i === n - 1 && n > 1) {
        if (base.length >= 3 && /[اويى]/.test(base.charAt(base.length - 2))) {
          score *= 2.35;
        } else if (clean.slice(-4).indexOf('\u0670') !== -1) {
          score *= 2.1;
        } else {
          score *= 1.40;
        }
      }

      raw.push(score);
      total += score;
    }

    var acc = 0;
    return raw.map(function(r){
      acc += r / (total || 1);
      return acc;
    });
  }

  function prepareLyricsSpans(){
    var ar = document.getElementById('arabicVerseEl');
    if (!ar || isWbwOn()) return [];
    var existing = ar.querySelectorAll('.ar-word-follow, .inline-clickable-word, .follow-word, .karaoke-word');
    if (existing.length >= 1) {
      _lyrSpans = Array.prototype.slice.call(existing);
    } else {
      _lyrSpans = wrapWordsPreservingTajweed(ar);
    }
    _lyrWeights = computePhoneticWeights(_lyrSpans);
    return _lyrSpans;
  }

  function clearWbwWave(){
    var wbw = document.getElementById('wbwStageContainer');
    if (!wbw) return;
    wbw.classList.remove('ct-wbw-lyrics-active');
    wbw.querySelectorAll('.wbw-word-box').forEach(function(box){
      box.classList.remove('ct-w-now', 'ct-w-done', 'ct-w-soon', 'ct-w-next');
    });
    _wbwLastIdx = -1;
  }

  function clearLyricsState(){
    if (_lyrRaf) { cancelAnimationFrame(_lyrRaf); _lyrRaf = 0; }
    var ar = document.getElementById('arabicVerseEl');
    if (ar) {
      ar.classList.remove('ct-lyrics-active');
      ar.classList.remove('follow-active');
      ar.querySelectorAll('.ct-w-now, .ct-w-done, .ct-w-soon, .ct-w-next, .active, .speaking').forEach(function(el){
        el.classList.remove('ct-w-now', 'ct-w-done', 'ct-w-soon', 'ct-w-next', 'active', 'speaking');
      });
    }
    clearWbwWave();
    _lyrLastIdx = -1;
  }

  function applyWaveToList(list, idx, isWbw){
    for (var j = 0; j < list.length; j++) {
      var el = list[j];
      el.classList.remove('ct-w-now', 'ct-w-done', 'ct-w-soon', 'ct-w-next');
      if (!isWbw) el.classList.remove('active');
      if (j < idx) {
        el.classList.add('ct-w-done');
      } else if (j === idx) {
        el.classList.add('ct-w-now');
        if (!isWbw) el.classList.add('active');
      } else if (j === idx + 1) {
        el.classList.add('ct-w-soon');
      } else {
        el.classList.add('ct-w-next');
      }
    }
  }

  function stepLyricsFrame(){
    var audio = document.getElementById('ayahAudio');
    if (!audio || audio.paused || audio.ended || isSuiviDisabledByUser()) {
      _lyrRaf = 0;
      return;
    }

    /* Extinction douce uniquement sur les 80 dernieres millisecondes (ne coupe plus قَدِيرٌ trop tot!) */
    var nearEnd = audio.duration && isFinite(audio.duration) && audio.duration > 2.0 && (audio.duration - audio.currentTime) < 0.08;

    /* BRANCHE 1 : MODE MOT-A-MOT (WBW) */
    if (isWbwOn()) {
      var wbw = document.getElementById('wbwStageContainer');
      if (wbw) {
        var boxes = Array.prototype.slice.call(wbw.querySelectorAll('.wbw-word-box'));
        if (boxes.length > 0) {
          var activeBox = wbw.querySelector('.wbw-word-box.playing');
          var wIdx = activeBox ? boxes.indexOf(activeBox) : -1;

          if (wIdx === -1 && audio.duration && isFinite(audio.duration) && audio.duration > 0.1 && !nearEnd) {
            var wWeights = computePhoneticWeights(boxes.map(function(b){ return b.querySelector('.wbw-ar') || b.firstElementChild || b; }));
            var effD = Math.max(0.25, audio.duration * 0.96);
            var progW = Math.min(1, Math.max(0, (audio.currentTime + 0.18) / effD));
            wIdx = wWeights.length - 1;
            for (var k = 0; k < wWeights.length; k++) {
              if (progW <= wWeights[k]) { wIdx = k; break; }
            }
          }

          if (nearEnd && wIdx === boxes.length - 1) {
            if (activeBox) activeBox.classList.remove('playing');
            clearWbwWave();
          } else if (wIdx !== -1) {
            wbw.classList.add('ct-wbw-lyrics-active');
            if (wIdx !== _wbwLastIdx) {
              _wbwLastIdx = wIdx;
              applyWaveToList(boxes, wIdx, true);
            }
          }
        }
      }
      _lyrRaf = requestAnimationFrame(stepLyricsFrame);
      return;
    }

    /* BRANCHE 2 : MODE LECTURE NORMALE (#arabicVerseEl) */
    var ar = document.getElementById('arabicVerseEl');
    if (!ar) {
      _lyrRaf = 0;
      return;
    }

    var detached = (_lyrSpans.length === 0) || !_lyrSpans[0] || !ar.contains(_lyrSpans[0]);
    if (detached) {
      prepareLyricsSpans();
      _lyrLastIdx = -1;
    }

    var nativePlaying = ar.querySelector('.inline-clickable-word.playing');
    if (nativePlaying) {
      var qdcIdx = _lyrSpans.indexOf(nativePlaying);
      if (qdcIdx !== -1) {
        if (nearEnd && qdcIdx === _lyrSpans.length - 1) {
          nativePlaying.classList.remove('playing');
          clearLyricsState();
          return;
        }
        ar.classList.add('ct-lyrics-active', 'follow-active');
        if (qdcIdx !== _lyrLastIdx) {
          _lyrLastIdx = qdcIdx;
          applyWaveToList(_lyrSpans, qdcIdx, false);
        }
        _lyrRaf = requestAnimationFrame(stepLyricsFrame);
        return;
      }
    }

    if (_lyrSpans.length > 0 && audio.duration && isFinite(audio.duration) && audio.duration > 0.1) {
      if (nearEnd && _lyrLastIdx === _lyrSpans.length - 1) {
        clearLyricsState();
        return;
      }
      ar.classList.add('ct-lyrics-active', 'follow-active');
      var effDur = Math.max(0.25, audio.duration * 0.96);
      var prog = Math.min(1, Math.max(0, (audio.currentTime + 0.18) / effDur));
      var idx = _lyrWeights.length - 1;
      for (var i = 0; i < _lyrWeights.length; i++) {
        if (prog <= _lyrWeights[i]) { idx = i; break; }
      }
      if (idx !== _lyrLastIdx) {
        _lyrLastIdx = idx;
        applyWaveToList(_lyrSpans, idx, false);
      }
    }
    _lyrRaf = requestAnimationFrame(stepLyricsFrame);
  }

  function startLyricsEngine(){
    if (isSuiviDisabledByUser()) return;
    if (!isWbwOn()) prepareLyricsSpans();
    _lyrLastIdx = -1;
    _wbwLastIdx = -1;
    if (_lyrRaf) cancelAnimationFrame(_lyrRaf);
    _lyrRaf = requestAnimationFrame(stepLyricsFrame);
  }

  function bindLyricsEngine(){
    var audio = document.getElementById('ayahAudio');
    if (!audio || audio.dataset.ctLyricsBoundV518) return;
    audio.dataset.ctLyricsBoundV518 = '1';

    audio.addEventListener('play', function(){
      startLyricsEngine();
      setTimeout(function(){
        if (!audio.paused && !audio.ended) startLyricsEngine();
      }, 120);
    });
    audio.addEventListener('playing', function(){
      if (!_lyrRaf) startLyricsEngine();
    });
    audio.addEventListener('loadedmetadata', function(){
      if (!audio.paused && !audio.ended) startLyricsEngine();
    });
    audio.addEventListener('timeupdate', function(){
      if (!audio.paused && !audio.ended && !_lyrRaf) startLyricsEngine();
    });
    audio.addEventListener('pause', clearLyricsState);
    audio.addEventListener('ended', function(){
      clearLyricsState();
      _lyrSpans = [];
      _lyrLastIdx = -1;
      _wbwLastIdx = -1;
    });
  }

  /* Nettoyeur inline bleu : preserve 100% des couleurs Tajwid (#arabicVerseEl et .wbw-ar) */
  var BLUE_RE = /#(?:0ea5e9|38bdf8|7dd3fc|00e5ff|0284c7|22d3ee|06b6d4|60a5fa|3b82f6|93c5fd|bae6fd|071426|0b1c36)|rgba?\(\s*(?:0|14|56|125|34|6|59|96|2|3|7|10|186)\s*,\s*(?:132|165|189|211|229|182|130|20|22|28|30|230)\s*,\s*(?:199|233|248|252|255|212|246|38|45|54|60|253)/i;
  var YELLOW_GLOW_RE = /#(?:facc15|fde047|eab308|fbbf24)|rgba?\(\s*(?:250|253|234|251)\s*,\s*(?:204|224|179|191)\s*,\s*(?:21|71|8|36)/i;

  function sanitizeInlineColors(root){
    if (!isBlackMode()) return;
    var scope = root || document.body;
    if (!scope || !scope.querySelectorAll) return;
    var nodes = scope.querySelectorAll('[style]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el || el.id === 'ctNightToggleBtn' || el.id === 'fullPageSkyCanvas' || el.id === 'arabicVerseEl') continue;
      if (el.closest && (el.closest('#arabicVerseEl') || el.closest('.wbw-ar') || el.closest('.auto-scroll-toggle') || el.closest('#tajweedLegendBar'))) continue;
      var s = el.style;
      if (s.boxShadow && s.boxShadow !== 'none') s.setProperty('box-shadow', 'none', 'important');
      if (s.textShadow && s.textShadow !== 'none') s.setProperty('text-shadow', 'none', 'important');
      if (s.borderColor && (BLUE_RE.test(s.borderColor) || YELLOW_GLOW_RE.test(s.borderColor))) {
        s.setProperty('border-color', 'rgba(255, 255, 255, 0.09)', 'important');
      }
      if (s.background && (BLUE_RE.test(s.background) || /gradient/i.test(s.background))) {
        s.setProperty('background', '#08080a', 'important');
        s.setProperty('background-image', 'none', 'important');
      }
      if (s.backgroundColor && BLUE_RE.test(s.backgroundColor)) {
        s.setProperty('background-color', '#0c0c10', 'important');
      }
      if (s.color && BLUE_RE.test(s.color)) {
        s.setProperty('color', '#9a9aa4', 'important');
        s.setProperty('-webkit-text-fill-color', '#9a9aa4', 'important');
      }
    }
  }

  function applyVersetMinimalOled(){
    if (_busyV) return;
    _busyV = true;
    try {
      ensureMasterStyleLast();
      var black = isBlackMode();
      var canvas = document.getElementById('fullPageSkyCanvas');
      var sunWrap = document.getElementById('flatEarthSun') || document.querySelector('.flat-earth-sun');
      var moonWrap = document.getElementById('flatEarthMoon') || document.querySelector('.flat-earth-moon');
      if (black) {
        if (canvas) {
          canvas.style.setProperty('display', 'block', 'important');
          
          
          canvas.style.setProperty('filter', 'grayscale(100%) contrast(1.50) brightness(1.30)', 'important');
          canvas.style.setProperty('mix-blend-mode', 'screen', 'important');
        }
        [sunWrap, moonWrap].forEach(function(el){
          if (!el) return;
          el.style.setProperty('display', 'none', 'important');
          el.style.setProperty('opacity', '0', 'important');
          el.style.setProperty('visibility', 'hidden', 'important');
        });
        sanitizeInlineColors(document.body);
      } else {
        var props = ['background', 'box-shadow', 'filter', 'animation', 'opacity', 'mix-blend-mode', 'z-index', 'border-radius', 'display', 'visibility'];
        [canvas, sunWrap, moonWrap].forEach(function(el){
          if (!el) return;
          props.forEach(function(p){ el.style.removeProperty(p); });
        });
      }
    } finally {
      _busyV = false;
    }
  }

  function renderBtn(btn){
    var on = isBlackMode();
    var lang = (document.documentElement.lang || 'fr').toLowerCase().slice(0, 2);
    var compact = window.innerWidth <= 480;
    var lblOn = compact
      ? ({ fr:'Normal', en:'Normal', es:'Normal', ar:'عادي', de:'Normal', it:'Normal', id:'Normal', ru:'Обычн.' }[lang] || 'Normal')
      : ({ fr:'Mode normal', en:'Normal mode', es:'Modo normal', ar:'الوضع العادي', de:'Normal', it:'Normale', id:'Normal', ru:'Обычный' }[lang] || 'Mode normal');
    var lblOff = compact
      ? ({ fr:'Noir', en:'Black', es:'Negro', ar:'أسود', de:'Schwarz', it:'Nero', id:'Hitam', ru:'Чёрный' }[lang] || 'Noir')
      : ({ fr:'Mode noir', en:'Pure black', es:'Modo negro', ar:'وضع أسود', de:'Schwarz', it:'Nero', id:'Hitam', ru:'Чёрный' }[lang] || 'Mode noir');
    var moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    var sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    btn.innerHTML = (on ? sun : moon) + '<span>' + (on ? lblOn : lblOff) + '</span>';
  }

  function mount(){
    ensureMasterStyleLast();
    applyVersetMinimalOled();
    bindLyricsEngine();
    if (!document.getElementById('ctNightToggleBtn') && document.body) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'ctNightToggleBtn';
      btn.className = 'notranslate';
      btn.setAttribute('translate', 'no');
      btn.addEventListener('click', function(){
        var nextOn = !isBlackMode();
        document.documentElement.classList.toggle('ct-black-mode', nextOn);
        try { localStorage.setItem(STORAGE_KEY, nextOn ? '1' : '0'); } catch(e){}
        applyVersetMinimalOled();
        renderBtn(btn);
      });
      document.body.appendChild(btn);
      renderBtn(btn);
      window.addEventListener('resize', function(){ renderBtn(btn); });
    }
    if (window.MutationObserver && document.body) {
      var obsTimer = null;
      new MutationObserver(function(){
        if (_wrappingDom || obsTimer) return;
        obsTimer = setTimeout(function(){
          obsTimer = null;
          bindLyricsEngine();
          if (isBlackMode()) {
            ensureMasterStyleLast();
            sanitizeInlineColors(document.body);
          }
        }, 70);
      }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
    }
    setTimeout(function(){ applyVersetMinimalOled(); bindLyricsEngine(); }, 250);
    setTimeout(function(){ applyVersetMinimalOled(); bindLyricsEngine(); }, 900);
  }

  ensureMasterStyleLast();
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
/* CT_NIGHT_OLED_JS_V1_END */

/* CONSENSUS_NOTE_DESIGN_V1 */
(function () {
  var cssText = "\n/* CONSENSUS_NOTE_DESIGN_V1 */\nhtml body .tafsir-box .consensus-note,\nhtml.ct-black-mode body .tafsir-box .consensus-note,\nhtml.ct-black-mode body #extraNotesContainer .consensus-note {\n  position: relative !important;\n  margin: 18px 0 20px 0 !important;\n  padding: 18px 22px 18px 24px !important;\n  border-radius: 14px !important;\n  background: linear-gradient(180deg, rgba(255, 255, 255, 0.034) 0%, rgba(255, 255, 255, 0.012) 100%) !important;\n  background-color: transparent !important;\n  border: 1px solid rgba(216, 195, 148, 0.16) !important;\n  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.05) !important;\n  color: #e5dfd1 !important;\n  -webkit-text-fill-color: #e5dfd1 !important;\n  font-size: clamp(0.96rem, 1.04vw, 1.04rem) !important;\n  line-height: 1.74 !important;\n  letter-spacing: 0.005em !important;\n  overflow: hidden !important;\n  box-sizing: border-box !important;\n  backdrop-filter: blur(8px) !important;\n}\n\n/* Filet dore flottant a gauche (ne casse plus les coins arrondis) */\nhtml body .tafsir-box .consensus-note::before,\nhtml.ct-black-mode body #extraNotesContainer .consensus-note::before {\n  content: \"\" !important;\n  position: absolute !important;\n  left: 0 !important;\n  top: 14px !important;\n  bottom: 14px !important;\n  width: 3px !important;\n  border-radius: 0 99px 99px 0 !important;\n  background: linear-gradient(180deg, rgba(216, 195, 148, 0.85), rgba(216, 195, 148, 0.22)) !important;\n  pointer-events: none !important;\n}\n\n/* Support Arabe (RTL) */\nhtml body .tafsir-box[dir=\"rtl\"] .consensus-note,\nhtml.ct-black-mode body .tafsir-box[dir=\"rtl\"] #extraNotesContainer .consensus-note {\n  padding: 18px 24px 18px 22px !important;\n  border-left: 1px solid rgba(216, 195, 148, 0.16) !important;\n  border-right: 1px solid rgba(216, 195, 148, 0.16) !important;\n  border-radius: 14px !important;\n}\n\nhtml body .tafsir-box[dir=\"rtl\"] .consensus-note::before,\nhtml.ct-black-mode body .tafsir-box[dir=\"rtl\"] #extraNotesContainer .consensus-note::before {\n  left: auto !important;\n  right: 0 !important;\n  border-radius: 99px 0 0 99px !important;\n}\n\nhtml body .tafsir-box .consensus-note strong,\nhtml body .tafsir-box .consensus-note b,\nhtml.ct-black-mode body #extraNotesContainer .consensus-note strong,\nhtml.ct-black-mode body #extraNotesContainer .consensus-note b {\n  color: #fffaf0 !important;\n  -webkit-text-fill-color: #fffaf0 !important;\n  font-weight: 700 !important;\n}\n";
  function injectNoteStyle() {
    if (!document.body) return;
    var el = document.getElementById('consensusNoteDesignV1');
    if (!el) {
      el = document.createElement('style');
      el.id = 'consensusNoteDesignV1';
      el.textContent = cssText;
      document.body.appendChild(el);
    } else if (document.body.lastElementChild !== el) {
      document.body.appendChild(el);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectNoteStyle);
  else injectNoteStyle();
  setTimeout(injectNoteStyle, 400);
})();
/* END_CONSENSUS_NOTE_DESIGN */

/* WBW_INLINE_TAFSIR_V14 */
(function () {
  var col = false;
  var lastKey = '';
  var lastVis = null;
  var lastFs = null;
  var obsAttached = false;
  var rafId = 0;

  var SHADOW_CSS = [
    ':host {',
    '  all: initial;',
    '  display: block;',
    '  width: 100%;',
    '  box-sizing: border-box;',
    '  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Inter, Roboto, sans-serif;',
    '  -webkit-font-smoothing: antialiased;',
    '}',
    '.card {',
    '  position: relative;',
    '  width: 100%;',
    '  box-sizing: border-box;',
    '  padding: 20px 26px;',
    '  border-radius: 18px;',
    '  background: linear-gradient(180deg, rgba(18,20,24,0.78) 0%, rgba(10,11,14,0.86) 100%);',
    '  border: 1px solid rgba(216,195,148,0.17);',
    '  box-shadow: 0 16px 40px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.05);',
    '  backdrop-filter: blur(14px);',
    '  overflow: hidden;',
    '  color: #dcd5c6;',
    '  transition: border-color 0.2s ease;',
    '}',
    '.card:hover { border-color: rgba(216,195,148,0.28); }',
    '.card::before {',
    '  content: "";',
    '  position: absolute;',
    '  top: 0; left: 14%; right: 14%; height: 1px;',
    '  background: linear-gradient(90deg, transparent, rgba(216,195,148,0.52), transparent);',
    '  pointer-events: none;',
    '}',
    '.card[dir="rtl"] { text-align: right; }',
    '.card[dir="ltr"] { text-align: left; }',

    '.trad-wrap {',
    '  position: relative;',
    '  display: block;',
    '  padding-bottom: 16px;',
    '  margin-bottom: 15px;',
    '}',
    '.trad-wrap::after {',
    '  content: "";',
    '  position: absolute;',
    '  bottom: 0; left: 0; right: 0; height: 1px;',
    '  background: linear-gradient(90deg, rgba(216,195,148,0.22), rgba(255,255,255,0.06) 65%, transparent);',
    '}',
    '.card[dir="rtl"] .trad-wrap::after {',
    '  background: linear-gradient(270deg, rgba(216,195,148,0.22), rgba(255,255,255,0.06) 65%, transparent);',
    '}',
    '.trad-wrap.only-trad { padding-bottom: 0; margin-bottom: 0; }',
    '.trad-wrap.only-trad::after { display: none; }',
    '.trad-wrap.is-empty { display: none; }',
    '.trad-label {',
    '  display: inline-flex;',
    '  align-items: center;',
    '  gap: 7px;',
    '  font-size: 10.5px;',
    '  font-weight: 700;',
    '  letter-spacing: 0.12em;',
    '  text-transform: uppercase;',
    '  color: #a9a08f;',
    '  margin-bottom: 8px;',
    '}',
    '.trad-label::before {',
    '  content: "";',
    '  width: 5px; height: 5px;',
    '  border-radius: 50%;',
    '  background: rgba(216,195,148,0.75);',
    '  flex-shrink: 0;',
    '}',
    '.trad-text {',
    '  margin: 0;',
    '  font-size: clamp(16.5px, 1.2vw, 18.5px);',
    '  font-weight: 500;',
    '  line-height: 1.62;',
    '  letter-spacing: -0.005em;',
    '  color: #fffbf2;',
    '}',

    '.taf-wrap { display: block; }',
    '.taf-wrap.is-empty { display: none; }',
    '.taf-head {',
    '  display: flex;',
    '  align-items: center;',
    '  justify-content: space-between;',
    '  gap: 12px;',
    '  cursor: pointer;',
    '  user-select: none;',
    '  padding: 2px 0;',
    '}',
    '.taf-title-wrap { display: inline-flex; align-items: center; gap: 8px; }',
    '.taf-dot { color: #d8c394; font-size: 12px; }',
    '.taf-title {',
    '  font-size: 11px;',
    '  font-weight: 700;',
    '  letter-spacing: 0.13em;',
    '  text-transform: uppercase;',
    '  color: #d8c394;',
    '}',
    '.taf-toggle {',
    '  font-size: 11px;',
    '  font-weight: 600;',
    '  letter-spacing: 0.02em;',
    '  padding: 5px 13px;',
    '  border-radius: 999px;',
    '  border: 1px solid rgba(216,195,148,0.24);',
    '  background: rgba(216,195,148,0.07);',
    '  color: #ead9b4;',
    '  white-space: nowrap;',
    '  flex-shrink: 0;',
    '  transition: background 0.16s ease, border-color 0.16s ease, transform 0.12s ease;',
    '}',
    '.taf-head:hover .taf-toggle {',
    '  background: rgba(216,195,148,0.16);',
    '  border-color: rgba(216,195,148,0.46);',
    '}',
    '.taf-head:active .taf-toggle { transform: scale(0.97); }',
    '.taf-body-outer {',
    '  display: grid;',
    '  grid-template-rows: 1fr;',
    '  opacity: 1;',
    '  transition: grid-template-rows 0.22s ease, opacity 0.18s ease;',
    '}',
    '.card.collapsed .taf-body-outer { grid-template-rows: 0fr; opacity: 0; }',
    '.taf-body-inner { overflow: hidden; }',
    '.taf-body {',
    '  padding-top: 12px;',
    '  font-size: clamp(14.5px, 1.02vw, 15.8px);',
    '  font-weight: 400;',
    '  line-height: 1.76;',
    '  color: #cfc7b7;',
    '}',
    '.card[dir="rtl"] .taf-body {',
    '  font-family: "Scheherazade New", "Amiri", serif;',
    '  font-size: 20px;',
    '  line-height: 1.9;',
    '}',
    '.taf-main { margin: 0; color: #cfc7b7; font-weight: 400; }',
    '.taf-main strong, .taf-main b {',
    '  color: #ebe4d5;',
    '  font-weight: 600;',
    '}',
    '.taf-note {',
    '  margin: 12px 0 0 0;',
    '  padding: 8px 14px;',
    '  border-left: 2px solid rgba(216,195,148,0.42);',
    '  border-radius: 0 8px 8px 0;',
    '  background: rgba(216,195,148,0.035);',
    '  font-size: 0.94em;',
    '  line-height: 1.68;',
    '  color: #bfb6a5;',
    '}',
    '.taf-main { color: #f3efe6; font-weight: 600; }',
    '.card[dir="rtl"] .taf-note {',
    '  border-left: none;',
    '  border-right: 2px solid rgba(216,195,148,0.42);',
    '  border-radius: 8px 0 0 8px;',
    '}',
    ':host([data-fullscreen="1"]) .card { padding: 18px 24px; }',
    ':host([data-fullscreen="1"]) .taf-body {',
    '  max-height: 26vh;',
    '  overflow-y: auto;',
    '  padding-right: 6px;',
    '  scrollbar-width: thin;',
    '  scrollbar-color: rgba(216,195,148,0.35) transparent;',
    '}'
  ].join('\n');

  function setClass(el, cls, on) {
    if (!el) return;
    var has = el.classList.contains(cls);
    if (on && !has) el.classList.add(cls);
    else if (!on && has) el.classList.remove(cls);
  }

  function getLang() {
    /* CT_TAFSIR_LANG_V58 */
    if (typeof window.__getCtTrueLang === 'function') {
      var tl = window.__getCtTrueLang();
      if (tl) return tl;
    }
    var l = (document.documentElement.lang || '').toLowerCase().slice(0, 2);
    if (!l) {
      var m = (window.location.pathname || '').match(/^\/(en|es|ar|de|it|id|ru)\//i);
      l = m ? m[1].toLowerCase() : 'fr';
    }
    return l || 'fr';
  }

  function lblToggle(isCol) {
    var l = getLang();
    if (l === 'en') return isCol ? 'Show ▾' : 'Hide ▴';
    if (l === 'es') return isCol ? 'Mostrar ▾' : 'Ocultar ▴';
    if (l === 'ar') return isCol ? 'إظهار ▾' : 'إخفاء ▴';
    if (l === 'de') return isCol ? 'Anzeigen ▾' : 'Ausblenden ▴';
    if (l === 'it') return isCol ? 'Mostra ▾' : 'Nascondi ▴';
    if (l === 'id') return isCol ? 'Tampilkan ▾' : 'Sembunyikan ▴';
    if (l === 'ru') return isCol ? 'Показать ▾' : 'Скрыть ▴';
    return isCol ? 'Afficher ▾' : 'Masquer ▴';
  }

  function lblTrad() {
    var l = getLang();
    if (l === 'en') return 'Translation — Saheeh International';
    if (l === 'es') return 'Traducción — Sheikh Isa García';
    if (l === 'ar') return '';
    if (l === 'de') return 'Übersetzung — Bubenheim & Elyas';
    if (l === 'it') return 'Traduzione — Hamza Roberto Piccardo';
    if (l === 'id') return 'Terjemahan — Kemenag RI';
    if (l === 'ru') return 'Перевод — Э. Кулиев';
    return 'Traduction — Muhammad Hamidullah';
  }

  function getTradText() {
    if (getLang() === 'ar') return '';
    var fr = document.getElementById('frenchVerseEl');
    if (!fr) return '';
    return (fr.textContent || '').trim().replace(/^\d+\.\s*/, '');
  }

  function buildTafsirHtml() {
    var ex = document.getElementById('mainExplanationEl');
    var extra = document.getElementById('extraNotesContainer');
    var mainHtml = ex ? ex.innerHTML.trim() : '';
    var noteEl = extra ? extra.querySelector('.consensus-note') : null;
    var noteHtml = noteEl ? noteEl.innerHTML.trim() : '';
    var out = '';
    if (mainHtml) out += '<div class="taf-main">' + mainHtml + '</div>';
    if (noteHtml) out += '<div class="taf-note">' + noteHtml + '</div>';
    return out;
  }

  function hasExtraBottomBox() {
    var mir = document.getElementById('miracleContainer');
    if (mir && (mir.textContent || '').trim().length > 0) return true;
    var extra = document.getElementById('extraNotesContainer');
    if (extra) {
      var clone = extra.cloneNode(true);
      clone.querySelectorAll('.consensus-note').forEach(function (n) { n.remove(); });
      if ((clone.textContent || '').trim().length > 0) return true;
    }
    return false;
  }

  function ensureHost() {
    var oldStyle = document.getElementById('wbwInlineTafsirStyleV9');
    if (oldStyle) oldStyle.remove();

    var host = document.getElementById('wbwInlineTafsirV1');
    if (host && (host.tagName.toLowerCase() !== 'wbw-tafsir-card' || !host.shadowRoot || host.getAttribute('data-v') !== '14')) {
      host.remove();
      host = null;
    }
    if (!host) {
      host = document.createElement('wbw-tafsir-card');
      host.id = 'wbwInlineTafsirV1';
      host.setAttribute('data-v', '14');
      var sr = host.attachShadow({ mode: 'open' });
      var styleEl = document.createElement('style');
      styleEl.textContent = SHADOW_CSS;
      var card = document.createElement('div');
      card.className = 'card';
      card.innerHTML =
        '<div class="trad-wrap">' +
          '<span class="trad-label"></span>' +
          '<p class="trad-text"></p>' +
        '</div>' +
        '<div class="taf-wrap">' +
          '<div class="taf-head">' +
            '<span class="taf-title-wrap"><span class="taf-dot">✦</span><span class="taf-title"></span></span>' +
            '<span class="taf-toggle"></span>' +
          '</div>' +
          '<div class="taf-body-outer"><div class="taf-body-inner"><div class="taf-body"></div></div></div>' +
        '</div>';
      sr.appendChild(styleEl);
      sr.appendChild(card);

      card.addEventListener('click', function (e) { e.stopPropagation(); });
      card.querySelector('.taf-head').addEventListener('click', function (e) {
        e.stopPropagation();
        col = !col;
        card.classList.toggle('collapsed', col);
        card.querySelector('.taf-toggle').textContent = lblToggle(col);
      });
      lastKey = '';
      lastVis = null;
      lastFs = null;
    }
    return host;
  }

  function applyHostStyles(host, visible, isFs) {
    if (lastVis === visible && lastFs === isFs) return;
    lastVis = visible;
    lastFs = isFs;
    if (!visible) {
      host.style.setProperty('display', 'none', 'important');
      return;
    }
    host.style.setProperty('display', 'block', 'important');
    host.style.setProperty('opacity', '1', 'important');
    host.style.setProperty('visibility', 'visible', 'important');
    host.style.setProperty('height', 'auto', 'important');
    host.style.setProperty('max-height', 'none', 'important');
    host.style.setProperty('transform', 'none', 'important');
    host.style.setProperty('pointer-events', 'auto', 'important');
    host.style.setProperty('box-sizing', 'border-box', 'important');
    host.style.setProperty('z-index', '8', 'important');
    if (isFs) {
      host.setAttribute('data-fullscreen', '1');
      host.style.setProperty('width', 'min(880px, 90vw)', 'important');
      host.style.setProperty('max-width', '90vw', 'important');
      host.style.setProperty('margin', '18px auto 10px auto', 'important');
    } else {
      host.removeAttribute('data-fullscreen');
      host.style.setProperty('width', '100%', 'important');
      host.style.setProperty('max-width', '100%', 'important');
      host.style.setProperty('margin', '22px auto 14px auto', 'important');
    }
  }

  function scheduleSync() {
    if (rafId) return;
    rafId = requestAnimationFrame(function () {
      rafId = 0;
      sync();
    });
  }

  function attachObservers() {
    if (obsAttached || typeof MutationObserver === 'undefined') return;
    var textTargets = [
      document.getElementById('frenchVerseEl'),
      document.getElementById('mainExplanationEl'),
      document.getElementById('extraNotesContainer')
    ].filter(Boolean);
    var wbw = document.getElementById('wbwStageContainer');
    if (textTargets.length === 0 && !wbw) return;

    var mo = new MutationObserver(scheduleSync);
    textTargets.forEach(function (t) { mo.observe(t, { childList: true }); });
    if (wbw) {
      mo.observe(wbw, { childList: true, attributes: true, attributeFilter: ['style', 'class'] });
    }
    obsAttached = true;
  }

  function sync() {
    attachObservers();
    var st = document.getElementById('verseStage');
    var wbw = document.getElementById('wbwStageContainer');
    if (!st || !wbw) return;

    var isFs = document.body.classList.contains('wbw-fullscreen-mode');
    var wbwVis = getComputedStyle(wbw).display !== 'none' && wbw.children.length > 0;
    var anchor = wbwVis ? wbw : (document.getElementById('frenchVerseEl') || wbw);

    var host = ensureHost();
    if (host.previousElementSibling !== anchor) {
      anchor.insertAdjacentElement('afterend', host);
      lastVis = null;
    }

    var tradTxt = getTradText();
    var tafHtml = buildTafsirHtml();
    var tmp = document.createElement('span');
    tmp.innerHTML = tafHtml;
    var tafTxt = (tmp.textContent || '').trim();

    var showTrad = wbwVis && tradTxt.length > 0;
    var showTaf = tafTxt.length > 0;
    var showCard = (wbwVis && (showTrad || showTaf)) || (isFs && showTaf);

    if (showCard) {
      var tag = document.getElementById('tafsirSectionTagEl');
      var tBox = document.querySelector('.tafsir-box');
      var isRtl = (tBox && tBox.getAttribute('dir') === 'rtl') || getLang() === 'ar';
      var titleTxt = (tag && tag.textContent.trim()) ? tag.textContent.trim() : 'Tafsir & Explication du verset';
      var tradLabel = lblTrad();
      var togTxt = lblToggle(col);
      var key = [showTrad, tradLabel, tradTxt, titleTxt, tafHtml, isRtl, col].join('||');

      if (key !== lastKey) {
        lastKey = key;
        var card = host.shadowRoot.querySelector('.card');
        card.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
        card.classList.toggle('collapsed', col);

        var tradWrap = card.querySelector('.trad-wrap');
        if (showTrad) {
          tradWrap.classList.remove('is-empty');
          tradWrap.classList.toggle('only-trad', !showTaf);
          card.querySelector('.trad-label').textContent = tradLabel;
          card.querySelector('.trad-text').textContent = tradTxt;
        } else {
          tradWrap.classList.add('is-empty');
        }

        var tafWrap = card.querySelector('.taf-wrap');
        if (showTaf) {
          tafWrap.classList.remove('is-empty');
          card.querySelector('.taf-title').textContent = titleTxt;
          card.querySelector('.taf-toggle').textContent = togTxt;
          card.querySelector('.taf-body').innerHTML = tafHtml;
        } else {
          tafWrap.classList.add('is-empty');
        }
      }

      applyHostStyles(host, true, isFs);
      setClass(st, 'wbw-has-inline-tafsir', wbwVis);

      if (wbwVis && showTaf) {
        var extraB = hasExtraBottomBox();
        setClass(document.body, 'wbw-inline-hide-tafsir-box', !extraB);
        setClass(document.body, 'wbw-inline-hide-dup', extraB);
      } else {
        setClass(document.body, 'wbw-inline-hide-tafsir-box', false);
        setClass(document.body, 'wbw-inline-hide-dup', false);
      }
    } else {
      applyHostStyles(host, false, isFs);
      setClass(st, 'wbw-has-inline-tafsir', false);
      setClass(document.body, 'wbw-inline-hide-tafsir-box', false);
      setClass(document.body, 'wbw-inline-hide-dup', false);
    }
  }

  document.addEventListener('play', scheduleSync, true);
  document.addEventListener('pause', scheduleSync, true);
  document.addEventListener('ended', scheduleSync, true);
  document.addEventListener('fullscreenchange', scheduleSync, true);
  setInterval(scheduleSync, 300);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scheduleSync);
  else sync();
})();
/* END_WBW_INLINE_TAFSIR */


/* CT_UX_SYNC_PATCH_V1 */
(function () {
  if (window.__ctUxSyncV21) return;
  window.__ctUxSyncV21 = true;

  var oldMorning = document.getElementById('ctMorningBodies');
  if (oldMorning) oldMorning.remove();

  function shortenPlayLabel(txt) {
    var t = (txt || '').trim();
    if (/écouter le verset/i.test(t)) return '▶ Écouter';
    if (/listen to verse/i.test(t)) return '▶ Listen';
    if (/escuchar la aleya/i.test(t)) return '▶ Escuchar';
    return t || '▶ Écouter';
  }

  function cleanNavLabel(txt) {
    return (txt || '').replace(/[‹›<>]/g, '').trim();
  }

  function normalizeAr(s) {
    return (s || '')
      .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u0640]/g, '')
      .replace(/[آأإٱ]/g, 'ا')
      .trim();
  }


  function syncAuroraThemeFlag() {
    var showAurora = true;
    var found = false;
    var btns = document.querySelectorAll('button, a');
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var cs = window.getComputedStyle(b);
      if (cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0') continue;
      var t = (b.textContent || '').trim();
      if (!t || t.length > 26) continue;
      if (/mode\s*normal/i.test(t)) { showAurora = false; found = true; break; }
      if (/mode\s*(noir|nuit|oled|sombre)/i.test(t)) { showAurora = true; found = true; break; }
    }
    if (!found) {
      var cls = (document.documentElement.className + ' ' + document.body.className).toLowerCase();
      if (/oled|pure-black|mode-noir/.test(cls)) showAurora = false;
    }
    var prev = document.documentElement.getAttribute('data-ct-aurora');
    var next = showAurora ? '1' : '0';
    if (prev !== next) {
      document.documentElement.setAttribute('data-ct-aurora', next);
      if (next === '0' && window.__ctClearAuroraFrame) window.__ctClearAuroraFrame();
    }
  }

  function initProceduralAurora() {
    var oldDiv = document.getElementById('ctAuroraGlobal');
    if (oldDiv) oldDiv.remove();
    var oldStageAu = document.getElementById('ctStageAurora');
    if (oldStageAu) oldStageAu.remove();
    var oldCanvas = document.getElementById('ctAuroraCanvas');
    if (oldCanvas) oldCanvas.remove();
    if (!document.body) return;

    var canvas = document.createElement('canvas');
    canvas.id = 'ctAuroraCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(canvas, document.body.firstChild);

    var gl = canvas.getContext('webgl', { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power' }) ||
             canvas.getContext('experimental-webgl', { alpha: true, antialias: false, depth: false });
    if (!gl) return;

    window.__ctClearAuroraFrame = function () {
      try {
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
      } catch (e) {}
    };

    var seedA = Math.random() * 100.0;
    var seedB = Math.random() * 100.0;
    var styleOffset = Math.floor(Math.random() * 6);

    var vertSrc = [
      'attribute vec2 a_pos;',
      'varying vec2 v_uv;',
      'void main() {',
      '  v_uv = a_pos * 0.5 + 0.5;',
      '  gl_Position = vec4(a_pos, 0.0, 1.0);',
      '}'
    ].join('\n');

    var fragSrc = [
      'precision mediump float;',
      'varying vec2 v_uv;',
      'uniform float u_time;',
      'uniform vec2 u_res;',
      'uniform vec3 u_seed;',
      '',
      'float hash(vec2 p) {',
      '  p = fract(p * vec2(123.34, 456.21));',
      '  p += dot(p, p + 45.32);',
      '  return fract(p.x * p.y);',
      '}',
      '',
      'float noise(vec2 p) {',
      '  vec2 i = floor(p);',
      '  vec2 f = fract(p);',
      '  f = f * f * (3.0 - 2.0 * f);',
      '  float a = hash(i);',
      '  float b = hash(i + vec2(1.0, 0.0));',
      '  float c = hash(i + vec2(0.0, 1.0));',
      '  float d = hash(i + vec2(1.0, 1.0));',
      '  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);',
      '}',
      '',
      'float fbm(vec2 p) {',
      '  float v = 0.0;',
      '  float amp = 0.5;',
      '  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);',
      '  for (int i = 0; i < 5; i++) {',
      '    v += amp * noise(p);',
      '    p = rot * p * 2.03 + vec2(11.3, 7.7);',
      '    amp *= 0.5;',
      '  }',
      '  return v;',
      '}',
      '',
      'float ridged(vec2 p) {',
      '  float v = 0.0;',
      '  float amp = 0.55;',
      '  mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);',
      '  for (int i = 0; i < 4; i++) {',
      '    float n = 1.0 - abs(noise(p) * 2.0 - 1.0);',
      '    v += amp * n * n;',
      '    p = rot * p * 2.08 + vec2(5.2, 9.1);',
      '    amp *= 0.48;',
      '  }',
      '  return v;',
      '}',
      '',
      'void main() {',
      '  // CT_PC_CROP_V6',
      '  // CT_PC_CROP_V8',
      '  // CT_PC_CROP_V9',
      '  float aspect = u_res.x / max(u_res.y, 1.0);',
      '  float mobMix = 1.0 - smoothstep(0.55, 1.10, aspect);',
      '  float deskCrop = clamp(aspect / 1.05, 0.70, 1.0);',
      '  float uvX = mix(0.5, 0.53, mobMix) + (v_uv.x - 0.5) * deskCrop;',
      '  float uvY = mix(v_uv.y, 0.50 + (v_uv.y - 0.56) * 1.22, mobMix);',
      '  vec2 uv = vec2(uvX, uvY);',
      '  float isPortrait = 0.0;',
      '  vec2 p = vec2((v_uv.x - 0.5) * max(aspect, 0.82), uvY - 0.5);',
      '  float t = u_time * 0.105;',
      '  float cycle = u_time * 0.018 + u_seed.z;',
      '  float m1 = sin(cycle) * 0.5 + 0.5;',
      '  float m2 = sin(cycle * 0.63 + 2.1) * 0.5 + 0.5;',
      '  float m3 = cos(cycle * 0.41 + 1.0) * 0.5 + 0.5;',
      '',
      '  vec2 sOff = vec2(u_seed.x * 0.12, u_seed.y * 0.10);',
      '  vec2 q = vec2(fbm(p * 1.75 + sOff + vec2(t * 0.32, -t * 0.14)), fbm(p * 1.9 - sOff + vec2(-t * 0.18, t * 0.28) + 4.1));',
      '  vec2 r = vec2(fbm(p * 2.45 + 1.5 * q + vec2(1.7, 9.2) + t * 0.16), fbm(p * 2.55 + 1.45 * q + vec2(8.3, 2.8) - t * 0.15));',
      '  float wisps = fbm(p * 2.3 + 1.75 * r);',
      '  float silk  = ridged(p * 2.5 + 1.25 * q + vec2(t * 0.14, -t * 0.08));',
      '',
      '  // Drapes verticaux multi-frequences (texture aurore photographique, zero tube neon)',
      '  float fineRays = ridged(vec2(uv.x * 19.0 + q.y * 1.4 + sin(t * 0.4) * 0.25, uv.y * 1.05 - t * 0.42));',
      '  float broadFolds = 0.55 + 0.45 * noise(vec2(uv.x * 6.5 - t * 0.25, uv.y * 1.4 + q.x));',
      '  float upRays = (0.42 + 0.72 * fineRays) * broadFolds;',
      '',
      '  vec3 colMint    = mix(vec3(0.42, 1.00, 0.76), vec3(0.56, 0.98, 0.86), m1);',
      '  vec3 colEmerald = mix(vec3(0.06, 0.92, 0.54), vec3(0.10, 0.86, 0.72), m2);',
      '  vec3 colCyan    = mix(vec3(0.14, 0.84, 0.98), vec3(0.24, 0.72, 1.00), m3);',
      '  vec3 colIce     = mix(vec3(0.76, 0.96, 1.00), vec3(0.92, 0.90, 0.82), m2 * 0.25);',
      '  vec3 colViolet  = mix(vec3(0.56, 0.24, 0.96), vec3(0.44, 0.28, 0.96), m1);',
      '  vec3 colMagenta = mix(vec3(0.86, 0.22, 0.58), vec3(0.76, 0.24, 0.82), m3);',
      '  vec3 colRuby    = mix(vec3(0.94, 0.22, 0.36), vec3(0.95, 0.36, 0.34), m2 * 0.4);',
      '',
      '  // === BRANCHE DESKTOP (16:9) : UN SEUL GRAND RUBAN CONTINU DE GAUCHE A DROITE ===',
      '  vec3 colDesk = vec3(0.0);',
      '  if (isPortrait < 0.99) {',
      '    // Courbe continue en S : 0.67 a gauche -> creux 0.46 -> pont 0.56 au centre -> monte a 0.76 a droite',
      '    float mainCurve = 0.67 - 0.23 * smoothstep(0.02, 0.32, uv.x)',
      '                    + 0.34 * smoothstep(0.26, 0.96, uv.x)',
      '                    + sin(uv.x * 7.2 + t * 0.75) * 0.032',
      '                    + (q.x - 0.5) * 0.075;',
      '    float dMain = uv.y - mainCurve;',
      '',
      '    // Bord bas organique (adouci par le bruit) + grand rideau montant vaporeux',
      '    float edgeMod = 0.45 + 0.65 * silk;',
      '    float mainRidge   = exp(-abs(dMain) * 16.5) * edgeMod * (0.65 + 0.45 * fineRays);',
      '    float mainCurtain = (dMain < 0.0 ? exp(dMain * 15.0) : exp(-dMain * 3.6)) * upRays * (0.48 + 0.68 * wisps);',
      '',
      '    // Second voile superieur continu qui relie aussi le haut gauche et le haut droit',
      '    float upperCurve = 0.84 - 0.14 * sin(uv.x * 3.14159) + sin(uv.x * 5.2 - t * 0.62) * 0.028 + (r.x - 0.5) * 0.06;',
      '    float dUp = uv.y - upperCurve;',
      '    float upperCurtain = (dUp < 0.0 ? exp(dUp * 14.0) : exp(-dUp * 4.5)) * upRays * (0.38 + 0.62 * silk) * smoothstep(0.0, 0.12, uv.x) * smoothstep(1.0, 0.88, uv.x);',
      '',
      '    // Modulation subtile au centre pour garder une lisibilite royale du texte arabe en plein ecran',
      '    float centerEase = 1.0 - 0.24 * exp(-pow((uv.x - 0.50) * 4.2, 2.0));',
      '',
      '    // Transition chromatique continue de gauche a droite : Emeraude -> Turquoise -> Cyan -> Amethyste',
      '    // V55 : Emeraude dominant (~75-80%) sur toute la largeur + accent violet/magenta discret',
      '    vec3 flowBot = mix(colEmerald, colCyan, smoothstep(0.52, 0.96, uv.x) * 0.48);',
      '    flowBot = mix(flowBot, colMint, smoothstep(0.25, 0.85, uv.x) * 0.20);',
      '    vec3 flowTop = mix(colEmerald, colCyan, smoothstep(0.22, 0.72, uv.x) * 0.75);',
      '    flowTop = mix(flowTop, colViolet, smoothstep(0.58, 0.98, uv.x) * 0.42);',
      '',
      '    vec3 curtainCol = mix(flowBot, flowTop, clamp(dMain * 3.0 + 0.10, 0.0, 1.0));',
      '    vec3 ridgeCol   = mix(colMint, colEmerald, smoothstep(0.18, 0.70, uv.x) * 0.55);',
      '    ridgeCol        = mix(ridgeCol, colCyan, smoothstep(0.62, 0.96, uv.x) * 0.38);',
      '',
      '    colDesk += curtainCol * mainCurtain * 0.96 * centerEase;',
      '    colDesk += ridgeCol * mainRidge * 0.78 * centerEase;',
      '    colDesk += mix(colEmerald, colViolet, smoothstep(0.50, 0.95, uv.x) * 0.50) * upperCurtain * 0.54 * centerEase;',
      '',
      '    // Voile emeraude a droite + legere touche amethyste/rubis (facon vraie aurore boreale)',
      '    float rightMask = smoothstep(0.46, 0.68, uv.x);',
      '    vec2 vCenter = vec2(0.77 + 0.02 * sin(cycle * 0.8), 0.58 + 0.025 * cos(cycle * 0.6));',
      '    float violetCloud = exp(-length((uv - vCenter) * vec2(3.1, 2.7))) * smoothstep(0.32, 0.84, fbm(p * 2.4 + 1.8 * r)) * rightMask;',
      '    vec2 rCenter = vec2(0.76 + 0.02 * cos(cycle * 0.7), 0.30 + 0.025 * sin(cycle * 0.9));',
      '    float rubyCloud = exp(-length((uv - rCenter) * vec2(3.8, 4.4))) * smoothstep(0.34, 0.84, fbm(p * 3.0 - r * 1.5)) * rightMask;',
      '',
      '    colDesk += mix(colEmerald, colCyan, r.x) * violetCloud * 0.52;',
      '    colDesk += mix(colViolet, colMagenta, r.y) * violetCloud * 0.24;',
      '    colDesk += colRuby * rubyCloud * 0.18;',
      '  }',
      '',
      '  // === BRANCHE IPHONE / PORTRAIT (VOILES DOUX ENCADRANT LE TEXTE) ===',
      '  vec3 colMob = vec3(0.0);',
      '  if (isPortrait > 0.01) {',
      '    float topWave = 0.83 + sin(uv.x * 2.6 + t * 0.85 + u_seed.x) * 0.055 + (q.x - 0.5) * 0.14;',
      '    float dTop = uv.y - topWave;',
      '    float topVeil = exp(-abs(dTop) * 4.5) * smoothstep(0.28, 0.86, wisps);',
      '    float topSilk = exp(-abs(dTop) * 7.8) * smoothstep(0.34, 0.88, silk) * 0.52;',
      '    float mobLeftGlow = exp(-length((uv - vec2(0.10, 0.64 + 0.05 * sin(cycle))) * vec2(2.0, 2.5))) * smoothstep(0.30, 0.86, wisps);',
      '    float mobViolet = exp(-length((uv - vec2(0.86, 0.32 + 0.05 * cos(cycle * 0.8))) * vec2(2.1, 2.4))) * smoothstep(0.34, 0.86, fbm(p * 2.3 + 1.7 * r));',
      '    float mobRuby   = exp(-length((uv - vec2(0.78, 0.16 + 0.04 * sin(cycle * 0.9))) * vec2(2.4, 2.9))) * smoothstep(0.36, 0.84, fbm(p * 2.8 - r * 1.5));',
      '    colMob += mix(colEmerald, colCyan, uv.x * 0.45 + 0.08) * (topVeil * 0.88 + topSilk * 0.66);',
      '    colMob += mix(colMint, colEmerald, 0.6) * mobLeftGlow * 0.74;',
      '    colMob += mix(colEmerald, colViolet, 0.45) * mobViolet * 0.38;',
      '    colMob += colRuby * mobRuby * 0.20;',
      '    float centerDim = 1.0 - 0.45 * exp(-length((uv - vec2(0.5, 0.52)) * vec2(2.3, 2.1)));',
      '    colMob *= centerDim;',
      '  }',
      '',
      '  vec3 color = mix(colDesk, colMob, isPortrait);',
      '  color = max(color - vec3(0.030), vec3(0.0));',
      '  color = color / (vec3(1.0) + color * 0.30);',
      '  color = pow(color, vec3(mix(1.16, 1.15, isPortrait))) * mix(1.34, 1.24, isPortrait);',
      '  float alpha = clamp(max(color.r, max(color.g, color.b)) * 1.15, 0.0, 1.0);',
      '  gl_FragColor = vec4(color, alpha);',
      '}'
    ].join('\n');

    function compile(type, src) {
      var s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
      return s;
    }

    var vs = compile(gl.VERTEX_SHADER, vertSrc);
    var fs = compile(gl.FRAGMENT_SHADER, fragSrc);
    if (!vs || !fs) return;

    var prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;

    gl.useProgram(prog);
    var buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    var aPos = gl.getAttribLocation(prog, 'a_pos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    var uTime = gl.getUniformLocation(prog, 'u_time');
    var uRes = gl.getUniformLocation(prog, 'u_res');
    var uSeed = gl.getUniformLocation(prog, 'u_seed');

    function resize() {
      var maxDim = window.innerWidth < 640 ? 480 : 900;
      var targetW = Math.min(window.innerWidth, maxDim);
      var scale = targetW / Math.max(window.innerWidth, 1);
      var targetH = Math.max(1, Math.floor(window.innerHeight * scale));
      if (canvas.width === targetW && canvas.height === targetH) return;
      canvas.width = targetW;
      canvas.height = targetH;
      gl.viewport(0, 0, targetW, targetH);
    }
    resize();
    window.addEventListener('resize', resize);

    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var startTime = performance.now();
    var lastFrame = 0;

    function render(now) {
      requestAnimationFrame(render);
      if (document.hidden || document.documentElement.getAttribute('data-ct-aurora') === '0') return;
      if (window.innerWidth < 768 && now - lastFrame < 33) return;
      lastFrame = now;
      var elapsed = reducedMotion ? 14.0 : ((now - startTime) * 0.001 + 14.0);
      gl.uniform1f(uTime, elapsed);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform3f(uSeed, seedA, seedB, styleOffset);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
    }
    requestAnimationFrame(render);
  }

  // === VOIE LACTEE DENSE ET NETTE V21 (PRE-RENDUE EN MEMOIRE = 0% CPU) ===
  function initCinematicGlobalStars() {
    var oldGc = document.getElementById('ctGlobalStarsCanvas');
    if (oldGc) oldGc.remove();
    if (!document.body) return;

    var canvas = document.createElement('canvas');
    canvas.id = 'ctGlobalStarsCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    var ac = document.getElementById('ctAuroraCanvas');
    if (ac && ac.nextSibling) document.body.insertBefore(canvas, ac.nextSibling);
    else document.body.insertBefore(canvas, document.body.firstChild);

    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var dustLayer = document.createElement('canvas');
    var dustCtx = dustLayer.getContext('2d');
    var w = 0, h = 0, dpr = 1;
    var twinklers = [];
    var heroes = [];
    var meteors = [];
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function gaussRand() {
      return (Math.random() + Math.random() + Math.random() - 1.5) / 1.5;
    }

    function buildSky() {
      dustCtx.clearRect(0, 0, w, h);
      var isMob = false;
      var dustCount = isMob
        ? Math.max(150, Math.min(260, Math.floor((w * h) / 2200)))
        : Math.max(580, Math.min(1150, Math.floor((w * h) / 1700)));

      for (var i = 0; i < dustCount; i++) {
        var inCluster = Math.random() < (isMob ? 0.45 : 0.78);
        var x, y;
        if (inCluster) {
          if (Math.random() < 0.65) {
            // Amas Voie lactee bas-gauche tres net comme sur la maquette
            var u = Math.random();
            x = (0.04 + u * 0.28 + gaussRand() * 0.055) * w;
            y = (0.76 - u * 0.28 + gaussRand() * 0.095) * h;
          } else {
            // Amas droit au coeur de la nebuleuse
            var v = Math.random();
            x = (0.66 + v * 0.28 + gaussRand() * 0.068) * w;
            y = (0.64 - v * 0.34 + gaussRand() * 0.105) * h;
          }
        } else {
          x = Math.random() * w;
          y = Math.random() * h;
        }
        var r = Math.random() < 0.86 ? (Math.random() * 0.58 + 0.28) : (Math.random() * 0.48 + 0.82);
        var cRoll = Math.random();
        var col = cRoll < 0.24 ? '255,228,164' : (cRoll < 0.48 ? '178,246,255' : '242,248,255');
        var a = (Math.random() * 0.64 + 0.24) * (isMob ? 0.72 : 1.0);
        dustCtx.beginPath();
        dustCtx.arc(x, y, r, 0, Math.PI * 2);
        dustCtx.fillStyle = 'rgba(' + col + ',' + a.toFixed(3) + ')';
        dustCtx.fill();
      }

      var twCount = isMob ? 42 : Math.max(85, Math.min(165, Math.floor((w * h) / 11500)));
      twinklers = [];
      for (var j = 0; j < twCount; j++) {
        var p = Math.random();
        twinklers.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: (Math.random() * 0.85 + 0.6) * (isMob ? 0.8 : 1.0),
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.042 + 0.014,
          minA: 0.20,
          maxA: isMob ? 0.74 : 0.96,
          color: p < 0.28 ? '255,222,148' : (p < 0.52 ? '168,244,255' : '244,248,255')
        });
      }

      var preset = isMob ? [
        { x: 0.10, y: 0.12, s: 0.58, col: '235,248,255' },
        { x: 0.88, y: 0.15, s: 0.54, col: '255,222,148' },
        { x: 0.07, y: 0.46, s: 0.48, col: '175,248,255' },
        { x: 0.92, y: 0.54, s: 0.52, col: '255,232,188' },
        { x: 0.12, y: 0.84, s: 0.52, col: '255,214,132' },
        { x: 0.86, y: 0.82, s: 0.50, col: '185,246,255' }
      ] : [
        { x: 0.15, y: 0.17, s: 1.25, col: '235,248,255' },
        { x: 0.21, y: 0.27, s: 0.88, col: '255,220,145' },
        { x: 0.09, y: 0.56, s: 0.88, col: '245,250,255' },
        { x: 0.22, y: 0.62, s: 1.35, col: '255,214,132' },
        { x: 0.31, y: 0.30, s: 1.05, col: '165,245,255' },
        { x: 0.18, y: 0.82, s: 0.82, col: '220,242,255' },
        { x: 0.70, y: 0.23, s: 1.08, col: '255,224,158' },
        { x: 0.78, y: 0.16, s: 0.88, col: '225,242,255' },
        { x: 0.86, y: 0.32, s: 1.22, col: '185,246,255' },
        { x: 0.74, y: 0.48, s: 1.00, col: '255,232,188' },
        { x: 0.89, y: 0.58, s: 0.92, col: '240,224,255' },
        { x: 0.67, y: 0.78, s: 0.85, col: '185,238,255' },
        { x: 0.82, y: 0.74, s: 1.08, col: '255,204,148' }
      ];
      heroes = [];
      for (var k = 0; k < preset.length; k++) {
        heroes.push({
          x: preset[k].x * w,
          y: preset[k].y * h,
          s: preset[k].s,
          color: preset[k].col,
          phase: Math.random() * Math.PI * 2,
          speed: 0.022 + Math.random() * 0.024
        });
      }
    }

    function drawHeroStar(hStar, alpha) {
      var x = hStar.x;
      var y = hStar.y;
      var arm = 16 * hStar.s * (0.86 + 0.20 * alpha);
      var glowR = 11 * hStar.s;

      var g = ctx.createRadialGradient(x, y, 0, x, y, glowR);
      g.addColorStop(0, 'rgba(255,255,255,' + (0.96 * alpha).toFixed(3) + ')');
      g.addColorStop(0.24, 'rgba(' + hStar.color + ',' + (0.56 * alpha).toFixed(3) + ')');
      g.addColorStop(1, 'rgba(' + hStar.color + ',0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, glowR, 0, Math.PI * 2);
      ctx.fill();

      var gh = ctx.createLinearGradient(x - arm, y, x + arm, y);
      gh.addColorStop(0, 'rgba(' + hStar.color + ',0)');
      gh.addColorStop(0.5, 'rgba(255,255,255,' + (0.94 * alpha).toFixed(3) + ')');
      gh.addColorStop(1, 'rgba(' + hStar.color + ',0)');
      ctx.strokeStyle = gh;
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(x - arm, y);
      ctx.lineTo(x + arm, y);
      ctx.stroke();

      var gv = ctx.createLinearGradient(x, y - arm, x, y + arm);
      gv.addColorStop(0, 'rgba(' + hStar.color + ',0)');
      gv.addColorStop(0.5, 'rgba(255,255,255,' + (0.94 * alpha).toFixed(3) + ')');
      gv.addColorStop(1, 'rgba(' + hStar.color + ',0)');
      ctx.strokeStyle = gv;
      ctx.beginPath();
      ctx.moveTo(x, y - arm);
      ctx.lineTo(x, y + arm);
      ctx.stroke();
    }

    function resize() {
      var nw = window.innerWidth;
      var nh = window.innerHeight;
      if (nw === w && nh === h) return;
      w = nw; h = nh;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dustLayer.width = Math.floor(w * dpr);
      dustLayer.height = Math.floor(h * dpr);
      dustCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildSky();
    }

    resize();
    window.addEventListener('resize', resize);

    var lastFrame = 0;
    function draw(now) {
      requestAnimationFrame(draw);
      if (document.hidden || document.documentElement.getAttribute('data-ct-aurora') === '0' || w < 2 || h < 2) return;
      var dtMs = lastFrame ? (now - lastFrame) : 16.67;
      var minMs = window.innerWidth < 768 ? 42 : 14;
      if (dtMs < minMs) return;
      var dt = Math.min(dtMs / 42, 2.5);
      lastFrame = now;

      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(dustLayer, 0, 0, w, h);

      for (var i = 0; i < twinklers.length; i++) {
        var s = twinklers[i];
        if (!reducedMotion) s.phase += s.speed * dt;
        var wave = Math.sin(s.phase) * 0.5 + 0.5;
        var a = s.minA + (wave * wave) * (s.maxA - s.minA);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + s.color + ',' + a.toFixed(3) + ')';
        ctx.fill();
      }

      for (var k = 0; k < heroes.length; k++) {
        var hs = heroes[k];
        if (!reducedMotion) hs.phase += hs.speed * dt;
        var hw = Math.sin(hs.phase) * 0.5 + 0.5;
        var ha = 0.60 + 0.40 * (hw * hw);
        drawHeroStar(hs, ha);
      }

      if (!reducedMotion) {
        if (meteors.length < 2 && Math.random() < 0.012) {
          var fromLeft = Math.random() < 0.5;
          var isGold = Math.random() < 0.45;
          var spd = 5.5 + Math.random() * 5.5;
          var ang = (fromLeft ? 0.25 : Math.PI - 0.25) + (Math.random() - 0.5) * 0.35;
          meteors.push({
            x: (fromLeft ? (0.04 + Math.random() * 0.35) : (0.60 + Math.random() * 0.36)) * w,
            y: (0.04 + Math.random() * 0.36) * h,
            vx: Math.cos(ang) * spd,
            vy: Math.abs(Math.sin(ang)) * spd + 1.1,
            tail: 7 + Math.random() * 6,
            col: isGold ? '255,228,162' : '164,248,255',
            life: 0,
            maxLife: 20 + Math.floor(Math.random() * 18)
          });
        }
        for (var m = meteors.length - 1; m >= 0; m--) {
          var mt = meteors[m];
          mt.life += dt;
          mt.x += mt.vx * dt;
          mt.y += mt.vy * dt;
          var p = Math.sin((mt.life / mt.maxLife) * Math.PI);
          var mg = ctx.createLinearGradient(mt.x, mt.y, mt.x - mt.vx * mt.tail, mt.y - mt.vy * mt.tail);
          mg.addColorStop(0, 'rgba(255,255,255,' + (0.9 * p).toFixed(3) + ')');
          mg.addColorStop(0.3, 'rgba(' + mt.col + ',' + (0.65 * p).toFixed(3) + ')');
          mg.addColorStop(1, 'rgba(' + mt.col + ',0)');
          ctx.strokeStyle = mg;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(mt.x, mt.y);
          ctx.lineTo(mt.x - mt.vx * mt.tail, mt.y - mt.vy * mt.tail);
          ctx.stroke();
          if (mt.life >= mt.maxLife) meteors.splice(m, 1);
        }
      }
    }
    requestAnimationFrame(draw);
  }


  function initFullscreenExitButton() {
    if (document.getElementById('ctFsExitBtn') || !document.body) return;
    var btn = document.createElement('button');
    btn.id = 'ctFsExitBtn';
    btn.type = 'button';
    btn.textContent = '✕ Quitter';
    btn.setAttribute('aria-label', 'Quitter le plein écran');
    btn.addEventListener('click', function () {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(function () {});
      } else if (document.webkitFullscreenElement && document.webkitExitFullscreen) {
        document.webkitExitFullscreen();
      }
      try {
        document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', code: 'Escape', keyCode: 27, which: 27, bubbles: true }));
      } catch (e) {}
      var candidates = document.querySelectorAll('button, a');
      for (var i = 0; i < candidates.length; i++) {
        var c = candidates[i];
        if (c.id === 'ctFsExitBtn') continue;
        var txt = (c.textContent || '').trim();
        var idc = ((c.id || '') + ' ' + (typeof c.className === 'string' ? c.className : '')).toLowerCase();
        if (/quitter|exit|plein\s*écran|fullscreen/i.test(txt) || /fullscreen/.test(idc)) {
          if (document.documentElement.getAttribute('data-ct-fs') === '1') {
            c.click();
            break;
          }
        }
      }
      document.body.classList.remove('fullscreen-mode', 'zen-mode', 'is-fullscreen');
      document.documentElement.classList.remove('fullscreen-mode', 'zen-mode', 'is-fullscreen');
      setTimeout(syncFullscreenClarity, 70);
    });
    document.body.appendChild(btn);
  }

  function syncFullscreenClarity() {
    var fsEl = document.fullscreenElement || document.webkitFullscreenElement || null;
    var isFs = !!fsEl ||
      /fullscreen|zen-mode|immersive/i.test(document.body.className + ' ' + document.documentElement.className);

    if (!isFs) {
      var backLinks = document.querySelectorAll('a, button');
      var backHidden = false;
      var hasFsToolbar = false;
      for (var i = 0; i < backLinks.length; i++) {
        var el = backLinks[i];
        var txt = (el.textContent || '').trim();
        if (/retour aux 114/i.test(txt)) {
          var st = window.getComputedStyle(el);
          if (st.display === 'none' || el.offsetParent === null) backHidden = true;
        }
        if (/^A[−-]$/i.test(txt)) {
          var r = el.getBoundingClientRect();
          if (r.width > 0 && r.top >= 0 && r.top <= 45) hasFsToolbar = true;
        }
      }
      if (backHidden && hasFsToolbar) isFs = true;
    }

    document.documentElement.setAttribute('data-ct-fs', isFs ? '1' : '0');

    var targetHost = (fsEl && fsEl !== document.documentElement) ? fsEl : document.body;
    var exitBtn = document.getElementById('ctFsExitBtn');
    if (exitBtn && exitBtn.parentNode !== targetHost) targetHost.appendChild(exitBtn);
    var fsDock = document.getElementById('ctFsDock');
    if (fsDock && fsDock.parentNode !== targetHost) targetHost.appendChild(fsDock);

    if (!isFs) return;

    var nodes = document.querySelectorAll('body > div, body > section, body > header, [id*="fullscreen" i], [class*="fullscreen" i]');
    for (var j = 0; j < nodes.length; j++) {
      var n = nodes[j];
      if (n.id === 'ctAuroraCanvas' || n.id === 'ctGlobalStarsCanvas' || n.id === 'ctFsExitBtn' || n.id === 'ctFsDock' || n.classList.contains('tafsir-box')) continue;
      if (n.tagName === 'BUTTON' || n.tagName === 'A') continue;
      var cs = window.getComputedStyle(n);
      var rect = n.getBoundingClientRect();
      if (rect.top <= 6 && rect.height >= 26 && rect.height <= 80 && rect.width >= window.innerWidth * 0.75) {
        n.setAttribute('data-ct-fs-topbar', '1');
      }
      if (rect.height >= window.innerHeight * 0.7 && rect.width >= window.innerWidth * 0.8 && (cs.backdropFilter !== 'none' || cs.webkitBackdropFilter !== 'none' || cs.borderTopWidth !== '0px')) {
        n.setAttribute('data-ct-fs-bg', '1');
      }
    }
  }

  function unifyTafsirTitles() {
    var boxes = document.querySelectorAll('.tafsir-box, [class*="tafsir" i]');
    for (var i = 0; i < boxes.length; i++) {
      var headers = boxes[i].querySelectorAll('h2, h3, h4, div, span');
      for (var j = 0; j < headers.length; j++) {
        var el = headers[j];
        if (el.children.length > 1) continue;
        var raw = (el.textContent || '').trim();
        if (/^(✦\s*)?tafsir\s*&\s*explication/i.test(raw)) {
          if (raw.charAt(0) === '✦') el.textContent = raw.replace(/^✦\s*/, '');
          el.setAttribute('data-ct-tafsir-title', '1');
        }
      }
    }
  }

  function makeCenterColumnGlass() {
    var stage = document.getElementById('verseStage');
    if (!stage) return;
    var p = stage.parentElement;
    var depth = 0;
    while (p && p !== document.body && depth < 3) {
      if (document.documentElement.getAttribute('data-ct-aurora') === '1') {
        p.style.setProperty('background', 'transparent', 'important');
        p.style.setProperty('box-shadow', 'none', 'important');
      } else {
        p.style.removeProperty('background');
        p.style.removeProperty('box-shadow');
      }
      p = p.parentElement;
      depth++;
    }
  }

  function killVerseProgressBar() {
    var stage = document.getElementById('verseStage');
    if (!stage) return;
    var stageRect = stage.getBoundingClientRect();
    var els = stage.querySelectorAll('div, span');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.id && /^ctTop|^ctBot|^ctFs|^wbw|^arabicVerse|^verseStage/.test(el.id)) continue;
      var idCls = ((el.id || '') + ' ' + (typeof el.className === 'string' ? el.className : '')).toLowerCase();
      if (/progress|seek|bar-fill|timeline/.test(idCls)) {
        el.setAttribute('data-ct-killbar', '1');
        el.style.setProperty('display', 'none', 'important');
        continue;
      }
      if (el.children.length <= 1 && !(el.textContent || '').trim()) {
        var r = el.getBoundingClientRect();
        if (r.height > 0 && r.height <= 8 && Math.abs(r.top - stageRect.top) <= 6) {
          el.setAttribute('data-ct-killbar', '1');
          el.style.setProperty('display', 'none', 'important');
        }
      }
    }
  }

  function initStageStars() {
    var stage = document.getElementById('verseStage');
    if (!stage) return;
    var oldSc = document.getElementById('ctStageStarsCanvas');
    if (oldSc) oldSc.remove();

    var canvas = document.createElement('canvas');
    canvas.id = 'ctStageStarsCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    stage.insertBefore(canvas, stage.firstChild);

    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var stars = [];
    var shooting = null;
    var w = 0, h = 0;
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function buildStars() {
      var isMob = window.innerWidth < 640;
      var count = isMob
        ? Math.max(26, Math.min(54, Math.floor((w * h) / 4400)))
        : Math.max(55, Math.min(125, Math.floor((w * h) / 3100)));
      stars = [];
      for (var i = 0; i < count; i++) {
        var tier = Math.random();
        var p = Math.random();
        var color = p < 0.28 ? '255, 224, 152' : (p < 0.48 ? '168, 248, 232' : '238, 245, 255');
        var r = (tier < 0.72 ? (Math.random() * 0.6 + 0.3) : (Math.random() * 0.7 + 0.8)) * (isMob ? 0.82 : 1.0);
        stars.push({
          x: Math.random() * w,
          y: Math.random() * h,
          r: r,
          sparkle: !isMob && tier >= 0.94,
          vx: (Math.random() - 0.5) * 0.08,
          vy: -(Math.random() * 0.10 + 0.02),
          phase: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.036 + 0.012,
          minA: Math.random() * 0.14 + 0.14,
          maxA: isMob ? 0.48 : (Math.random() * 0.32 + 0.62),
          color: color
        });
      }
    }

    function resize() {
      var rect = stage.getBoundingClientRect();
      var nw = Math.max(1, Math.floor(rect.width));
      var nh = Math.max(1, Math.floor(rect.height));
      if (nw === w && nh === h) return;
      w = nw; h = nh;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildStars();
    }

    resize();
    if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize).observe(stage);
    else window.addEventListener('resize', resize);

    var lastFrame = 0;
    function draw(now) {
      requestAnimationFrame(draw);
      if (document.hidden || document.documentElement.getAttribute('data-ct-aurora') === '0' || w < 2 || h < 2) return;
      var dtMs = lastFrame ? (now - lastFrame) : 16.67;
      var minMs = window.innerWidth < 768 ? 42 : 14;
      if (dtMs < minMs) return;
      var dt = Math.min(dtMs / 42, 2.5);
      lastFrame = now;

      ctx.clearRect(0, 0, w, h);

      for (var i = 0; i < stars.length; i++) {
        var s = stars[i];
        if (!reducedMotion) {
          s.phase += s.speed * dt;
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          if (s.y < -8) { s.y = h + 8; s.x = Math.random() * w; }
          if (s.x < -8) s.x = w + 8;
          if (s.x > w + 8) s.x = -8;
        }
        var wave = Math.sin(s.phase) * 0.5 + 0.5;
        var alpha = s.minA + (wave * wave) * (s.maxA - s.minA);
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(' + s.color + ',' + alpha.toFixed(3) + ')';
        ctx.fill();

        if (s.sparkle && alpha > 0.50) {
          var arm = s.r * 4.5;
          ctx.strokeStyle = 'rgba(' + s.color + ',' + (alpha * 0.55).toFixed(3) + ')';
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.moveTo(s.x - arm, s.y);
          ctx.lineTo(s.x + arm, s.y);
          ctx.moveTo(s.x, s.y - arm);
          ctx.lineTo(s.x, s.y + arm);
          ctx.stroke();
        }
      }

      if (!reducedMotion) {
        if (!shooting && Math.random() < 0.0055) {
          shooting = {
            x: Math.random() * w * 0.8 + w * 0.1,
            y: Math.random() * h * 0.4,
            vx: (Math.random() < 0.5 ? -1 : 1) * (3.5 + Math.random() * 2.1),
            vy: 1.2 + Math.random() * 1.1,
            life: 0,
            maxLife: 22 + Math.floor(Math.random() * 12)
          };
        }
        if (shooting) {
          shooting.life += dt;
          shooting.x += shooting.vx * dt;
          shooting.y += shooting.vy * dt;
          var p = 1 - (shooting.life / shooting.maxLife);
          var grad = ctx.createLinearGradient(shooting.x, shooting.y, shooting.x - shooting.vx * 9, shooting.y - shooting.vy * 9);
          grad.addColorStop(0, 'rgba(252, 232, 180, ' + (0.80 * p).toFixed(3) + ')');
          grad.addColorStop(1, 'rgba(154, 240, 224, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.moveTo(shooting.x, shooting.y);
          ctx.lineTo(shooting.x - shooting.vx * 9, shooting.y - shooting.vy * 9);
          ctx.stroke();
          if (shooting.life >= shooting.maxLife) shooting = null;
        }
      }
    }
    requestAnimationFrame(draw);
  }

  function initNavigationControls() {
    var stage = document.getElementById('verseStage');
    var tafsirBox = document.querySelector('.tafsir-box');
    var prevOrig = document.getElementById('prevVerseLink');
    var nextOrig = document.getElementById('nextVerseLink');
    var playOrig = document.getElementById('playSyncBtn');
    var replayOrig = document.getElementById('replaySyncBtn');
    var audio = document.getElementById('ayahAudio');
    if (!stage || !stage.parentNode || !prevOrig || !nextOrig || !playOrig || !replayOrig) return;

    // 1. Barre haute (hors plein ecran)
    var existingTop = document.getElementById('ctTopControls');
    if (existingTop) existingTop.remove();

    var bar = document.createElement('div');
    bar.id = 'ctTopControls';
    bar.className = 'ct-top-controls';

    var prevTop = document.createElement('a');
    prevTop.id = 'ctTopPrev';
    prevTop.className = 'ct-nav-btn';
    prevTop.innerHTML = '<span class="ct-nav-ico" aria-hidden="true">‹</span><span class="ct-nav-lbl"></span>';

    var mid = document.createElement('div');
    mid.className = 'ct-top-mid';

    var playTop = document.createElement('button');
    playTop.type = 'button';
    playTop.id = 'ctTopPlay';
    playTop.className = 'ct-play-btn';

    var replayTop = document.createElement('button');
    replayTop.type = 'button';
    replayTop.id = 'ctTopReplay';
    replayTop.className = 'ct-replay-btn';
    replayTop.textContent = '↺';

    var nextTop = document.createElement('a');
    nextTop.id = 'ctTopNext';
    nextTop.className = 'ct-nav-btn';
    nextTop.innerHTML = '<span class="ct-nav-lbl"></span><span class="ct-nav-ico" aria-hidden="true">›</span>';

    mid.appendChild(playTop);
    mid.appendChild(replayTop);
    bar.appendChild(prevTop);
    bar.appendChild(mid);
    bar.appendChild(nextTop);

    stage.parentNode.insertBefore(bar, stage);

    // 2. Barre bas du Tafsir
    var existingBot = document.getElementById('ctBottomTafsirNav');
    if (existingBot) existingBot.remove();

    var prevBot = null, nextBot = null;
    if (tafsirBox) {
      var botBar = document.createElement('div');
      botBar.id = 'ctBottomTafsirNav';

      prevBot = document.createElement('a');
      prevBot.id = 'ctBotPrev';
      prevBot.className = 'ct-nav-btn';
      prevBot.innerHTML = '<span class="ct-nav-ico" aria-hidden="true">‹</span><span class="ct-nav-lbl"></span>';

      nextBot = document.createElement('a');
      nextBot.id = 'ctBotNext';
      nextBot.className = 'ct-nav-btn';
      nextBot.innerHTML = '<span class="ct-nav-lbl"></span><span class="ct-nav-ico" aria-hidden="true">›</span>';

      botBar.appendChild(prevBot);
      botBar.appendChild(nextBot);
      tafsirBox.appendChild(botBar);

      prevBot.addEventListener('click', function (e) { e.preventDefault(); prevOrig.click(); });
      nextBot.addEventListener('click', function (e) { e.preventDefault(); nextOrig.click(); });
    }

    // 3. Dock flottant Plein Ecran (Precedent / Ecouter / Rejouer / Suivant)
    var existingDock = document.getElementById('ctFsDock');
    if (existingDock) existingDock.remove();

    var fsDock = document.createElement('div');
    fsDock.id = 'ctFsDock';

    var prevFs = document.createElement('a');
    prevFs.id = 'ctFsPrev';
    prevFs.className = 'ct-nav-btn';
    prevFs.innerHTML = '<span class="ct-nav-ico" aria-hidden="true">‹</span><span class="ct-nav-lbl"></span>';

    var playFs = document.createElement('button');
    playFs.type = 'button';
    playFs.id = 'ctFsPlay';
    playFs.className = 'ct-play-btn';

    var replayFs = document.createElement('button');
    replayFs.type = 'button';
    replayFs.id = 'ctFsReplay';
    replayFs.className = 'ct-replay-btn';
    replayFs.textContent = '↺';

    var nextFs = document.createElement('a');
    nextFs.id = 'ctFsNext';
    nextFs.className = 'ct-nav-btn';
    nextFs.innerHTML = '<span class="ct-nav-lbl"></span><span class="ct-nav-ico" aria-hidden="true">›</span>';

    fsDock.appendChild(prevFs);
    fsDock.appendChild(playFs);
    fsDock.appendChild(replayFs);
    fsDock.appendChild(nextFs);
    document.body.appendChild(fsDock);

    function applyNavSync(target, orig, fallback) {
      if (!target) return;
      var lbl = cleanNavLabel(orig.textContent) || fallback;
      var lblEl = target.querySelector('.ct-nav-lbl');
      if (lblEl && lblEl.textContent !== lbl) {
        lblEl.textContent = lbl;
        target.setAttribute('aria-label', lbl);
      }
      var href = orig.getAttribute('href') || '#';
      if (target.getAttribute('href') !== href) target.setAttribute('href', href);
      var isHidden = orig.style.display === 'none' || orig.style.visibility === 'hidden';
      target.style.visibility = isHidden ? 'hidden' : 'visible';
      target.style.pointerEvents = isHidden ? 'none' : '';
    }

    function syncAll() {
      applyNavSync(prevTop, prevOrig, 'Précédent');
      applyNavSync(nextTop, nextOrig, 'Suivant');
      applyNavSync(prevBot, prevOrig, 'Précédent');
      applyNavSync(nextBot, nextOrig, 'Suivant');
      applyNavSync(prevFs, prevOrig, 'Précédent');
      applyNavSync(nextFs, nextOrig, 'Suivant');

      var pTxt = playOrig.textContent || '';
      var shortP = shortenPlayLabel(pTxt);
      if (playTop.textContent !== shortP) playTop.textContent = shortP;
      if (playFs.textContent !== shortP) playFs.textContent = shortP;

      var isPlaying = (audio && !audio.paused && !audio.ended) || stage.classList.contains('playing') || /pause|stop|إيقاف|pausa/i.test(pTxt);
      playTop.classList.toggle('is-playing', isPlaying);
      playTop.setAttribute('data-playing', isPlaying ? '1' : '0');
      playFs.classList.toggle('is-playing', isPlaying);
      playFs.setAttribute('data-playing', isPlaying ? '1' : '0');

      var rTxt = (replayOrig.textContent || 'Rejouer').replace(/↺/g, '').trim();
      if (replayTop.getAttribute('title') !== rTxt) {
        replayTop.setAttribute('title', rTxt);
        replayTop.setAttribute('aria-label', rTxt);
        replayFs.setAttribute('title', rTxt);
        replayFs.setAttribute('aria-label', rTxt);
      }
    }

    prevTop.addEventListener('click', function (e) { e.preventDefault(); prevOrig.click(); });
    nextTop.addEventListener('click', function (e) { e.preventDefault(); nextOrig.click(); });
    playTop.addEventListener('click', function () { playOrig.click(); setTimeout(syncAll, 25); });
    replayTop.addEventListener('click', function () { replayOrig.click(); setTimeout(syncAll, 25); });

    prevFs.addEventListener('click', function (e) { e.preventDefault(); prevOrig.click(); });
    nextFs.addEventListener('click', function (e) { e.preventDefault(); nextOrig.click(); });
    playFs.addEventListener('click', function () { playOrig.click(); setTimeout(syncAll, 25); });
    replayFs.addEventListener('click', function () { replayOrig.click(); setTimeout(syncAll, 25); });

    // Fleches clavier gauche/droite en plein ecran
    if (!window.__ctFsKeysBound) {
      window.__ctFsKeysBound = true;
      document.addEventListener('keydown', function (e) {
        if (document.documentElement.getAttribute('data-ct-fs') !== '1') return;
        if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
        if (e.key === 'ArrowLeft') { e.preventDefault(); prevOrig.click(); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); nextOrig.click(); }
      });
    }

    if (audio) {
      audio.addEventListener('play', syncAll);
      audio.addEventListener('pause', syncAll);
      audio.addEventListener('ended', syncAll);
    }

    syncAll();

    var obsOrig = new MutationObserver(syncAll);
    [prevOrig, nextOrig, playOrig, replayOrig].forEach(function (el) {
      obsOrig.observe(el, { childList: true, characterData: true, subtree: true, attributes: true, attributeFilter: ['class', 'style', 'href'] });
    });
    new MutationObserver(syncAll).observe(stage, { attributes: true, attributeFilter: ['class'] });
  }

  function removeTafsirHideBtn() {
    var nodes = document.querySelectorAll('button, a, span, div, [role="button"]');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.id && /^ctTop|^ctBot|^ctFs|^verseStage|^wbw|^mainExplanation|^tafsirSectionTag|^ctAurora|^ctStage|^ctGlobal/.test(el.id)) continue;
      if (el.children && el.children.length > 2) continue;
      var raw = (el.textContent || '').trim();
      if (!raw || raw.length > 26) continue;
      var cleaned = raw.replace(/[^a-zA-ZÀ-ÿ\u0600-\u06FF\u0400-\u04FF]/g, '');
      if (/^(masquer|afficher|hide|show|إخفاء|إظهار|ocultar|mostrar|ausblenden|nascondi|sembunyikan|скрыть)$/i.test(cleaned)) {
        el.setAttribute('data-ct-hidden', '1');
        if (el.style.display !== 'none') {
          el.style.setProperty('display', 'none', 'important');
        }
      }
    }
    var mExpl = document.getElementById('mainExplanationEl');
    if (mExpl && document.documentElement.getAttribute('data-ct-hide-tafsir') !== '1') mExpl.style.removeProperty('display');
  }

  function fixAlaWordGloss() {
    var box = document.getElementById('wbwStageContainer');
    if (!box) return;
    var cards = box.children;
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      var norm = normalizeAr(c.textContent || '');
      if (norm.indexOf('الا') !== -1 && /Attention/i.test(c.textContent || '')) {
        var leaves = c.querySelectorAll('*');
        for (var j = 0; j < leaves.length; j++) {
          if (leaves[j].children.length === 0 && /^Attention\s*!?$/i.test((leaves[j].textContent || '').trim())) {
            leaves[j].textContent = 'Certes';
          }
        }
      }
    }
  }

  function initSync60Fps() {
    var audio = document.getElementById('ayahAudio');
    if (!audio || audio.__ct60fps) return;
    audio.__ct60fps = true;
    var rafId = null;
    var lastTime = -1;

    function tick() {
      if (audio.paused || audio.ended) { rafId = null; return; }
      if (audio.currentTime !== lastTime) {
        lastTime = audio.currentTime;
        audio.dispatchEvent(new Event('timeupdate'));
      }
      rafId = requestAnimationFrame(tick);
    }

    audio.addEventListener('play', function () {
      if (!rafId) rafId = requestAnimationFrame(tick);
    });
    audio.addEventListener('pause', function () {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    });
    audio.addEventListener('ended', function () {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    });
  }

  function refreshAllStates() {
    syncAuroraThemeFlag();
    syncFullscreenClarity();
    makeCenterColumnGlass();
    killVerseProgressBar();
    unifyTafsirTitles();
    removeTafsirHideBtn();
    fixAlaWordGloss();
  }

  function boot() {
    initFullscreenExitButton();
    initProceduralAurora();
    initCinematicGlobalStars();
    initStageStars();
    initNavigationControls();
    initSync60Fps();
    refreshAllStates();

    document.addEventListener('fullscreenchange', function () { setTimeout(refreshAllStates, 50); });
    document.addEventListener('webkitfullscreenchange', function () { setTimeout(refreshAllStates, 50); });
    document.addEventListener('click', function () { setTimeout(refreshAllStates, 50); });
    document.addEventListener('touchend', function () { setTimeout(refreshAllStates, 80); }, { passive: true });

    var timer = null;
    new MutationObserver(function () {
      if (timer) return;
      timer = setTimeout(function () {
        timer = null;
        refreshAllStates();
      }, 80);
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
  setTimeout(refreshAllStates, 250);
  setTimeout(refreshAllStates, 700);
})();
/* END_CT_UX_SYNC_PATCH_V1 */



/* CT_AUDIO_PRELOAD_V36 */
(function () {
  if (window.__ctAudioPreloadV36) return;
  window.__ctAudioPreloadV36 = true;

  var cache = {};
  var preloadOrder = [];

  function pad3(n) {
    var s = String(n);
    while (s.length < 3) s = '0' + s;
    return s;
  }

  function parseNextSurahAyah() {
    var nextLink = document.getElementById('nextVerseLink');
    if (!nextLink) return null;
    var href = nextLink.getAttribute('href') || '';
    var m = href.match(/(\d{1,3})[-_:/](\d{1,3})/);
    if (m) return { s: parseInt(m[1], 10), a: parseInt(m[2], 10) };
    return null;
  }

  function computeNextUrls(src) {
    if (!src || typeof src !== 'string') return [];
    var urls = [];
    // Format EveryAyah SSSAAA.mp3 (ex: 002003.mp3)
    var m6 = src.match(/^(.*?)(\d{3})(\d{3})(\.(?:mp3|ogg|m4a|opus))(\?.*)?$/i);
    if (m6) {
      var prefix = m6[1], s = parseInt(m6[2], 10), a = parseInt(m6[3], 10), ext = m6[4], qs = m6[5] || '';
      var nextRef = parseNextSurahAyah();
      if (nextRef && (nextRef.s !== s || nextRef.a !== a)) {
        urls.push(prefix + pad3(nextRef.s) + pad3(nextRef.a) + ext + qs);
        urls.push(prefix + pad3(nextRef.s) + pad3(nextRef.a + 1) + ext + qs);
      } else {
        urls.push(prefix + pad3(s) + pad3(a + 1) + ext + qs);
        urls.push(prefix + pad3(s) + pad3(a + 2) + ext + qs);
      }
      return urls;
    }
    // Format numero global NNN.mp3 (ex: .../128/ar.alafasy/10.mp3)
    var mNum = src.match(/^(.*\/)(\d+)(\.(?:mp3|ogg|m4a|opus))(\?.*)?$/i);
    if (mNum) {
      var base = mNum[1], num = parseInt(mNum[2], 10), ext2 = mNum[3], qs2 = mNum[4] || '';
      if (num > 0 && num < 6236) {
        urls.push(base + (num + 1) + ext2 + qs2);
        if (num + 2 <= 6236) urls.push(base + (num + 2) + ext2 + qs2);
      }
      return urls;
    }
    return urls;
  }

  function preloadUrl(url) {
    if (!url || cache[url]) return;
    try {
      var a = new Audio();
      a.preload = 'auto';
      a.muted = true;
      a.src = url;
      a.load();
      cache[url] = a;
      preloadOrder.push(url);
      // Limite a 6 fichiers en memoire pour garder une conso legere sur mobile
      if (preloadOrder.length > 6) {
        var oldest = preloadOrder.shift();
        if (cache[oldest]) {
          try { cache[oldest].src = ''; } catch (e) {}
          delete cache[oldest];
        }
      }
    } catch (e) {}
  }

  function triggerPreload() {
    var audio = document.getElementById('ayahAudio');
    if (!audio) return;
    var src = audio.currentSrc || audio.getAttribute('src') || audio.src || '';
    var nextUrls = computeNextUrls(src);
    for (var i = 0; i < nextUrls.length; i++) {
      preloadUrl(nextUrls[i]);
    }
  }

  function bindAudioPreload() {
    var audio = document.getElementById('ayahAudio');
    if (!audio || audio.__ctPreloadBound) return;
    audio.__ctPreloadBound = true;
    audio.addEventListener('play', triggerPreload);
    audio.addEventListener('loadedmetadata', triggerPreload);
    audio.addEventListener('canplay', triggerPreload);
    triggerPreload();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindAudioPreload);
  } else {
    bindAudioPreload();
  }
  setTimeout(bindAudioPreload, 400);
  new MutationObserver(bindAudioPreload).observe(document.documentElement, { childList: true, subtree: true });
})();
/* END_CT_AUDIO_PRELOAD_V36 */



/* CT_FS_STUDIO_V26 */
(function () {
  if (window.__ctFsStudioV41) return;
  window.__ctFsStudioV41 = true;

  var hideTafsir = false;
  var idleTimer = null;
  var uiInteractLock = false;
  var lastSelectedLang = null;

  var SURAH_COUNTS = [7,286,200,176,120,165,206,75,129,109,123,111,43,52,99,128,111,110,98,135,112,78,118,64,77,227,93,88,69,60,34,30,73,54,45,83,182,88,75,85,54,53,89,59,37,35,38,29,18,45,60,49,62,55,78,96,29,22,24,13,14,11,11,18,12,12,30,52,52,44,28,28,20,56,40,31,50,40,46,42,29,19,36,25,22,17,19,26,30,20,15,21,11,8,8,19,5,8,8,11,11,8,3,9,5,4,7,3,6,3,5,4,5,6];

  var LANGS = [
    { code: 'fr', label: 'FR', aliases: ['fr', 'francais', 'français', 'french'] },
    { code: 'en', label: 'EN', aliases: ['en', 'english', 'anglais'] },
    { code: 'es', label: 'ES', aliases: ['es', 'espanol', 'español', 'spanish'] },
    { code: 'ar', label: 'AR', aliases: ['ar', 'arabic', 'arabe', 'العربية'] },
    { code: 'de', label: 'DE', aliases: ['de', 'deutsch', 'german', 'allemand'] },
    { code: 'it', label: 'IT', aliases: ['it', 'italiano', 'italian', 'italien'] },
    { code: 'id', label: 'ID', aliases: ['id', 'indonesia', 'indonesian', 'bahasa'] },
    { code: 'ru', label: 'RU', aliases: ['ru', 'russian', 'russe', 'русский'] }
  ];

  var TAFSIR_LABELS = {
    fr: { hide: 'Masquer Tafsir', show: 'Afficher Tafsir' },
    en: { hide: 'Hide Tafsir', show: 'Show Tafsir' },
    es: { hide: 'Ocultar Tafsir', show: 'Mostrar Tafsir' },
    ar: { hide: 'إخفاء التفسير', show: 'إظهار التفسير' },
    de: { hide: 'Tafsir ausblenden', show: 'Tafsir anzeigen' },
    it: { hide: 'Nascondi Tafsir', show: 'Mostra Tafsir' },
    id: { hide: 'Sembunyikan Tafsir', show: 'Tampilkan Tafsir' },
    ru: { hide: 'Скрыть тафсир', show: 'Показать тафсир' }
  };

  function isFullscreenActive() {
    return document.body.classList.contains('wbw-fullscreen-mode') ||
      document.documentElement.classList.contains('wbw-fullscreen-html') ||
      document.documentElement.getAttribute('data-ct-fs') === '1' ||
      !!(document.fullscreenElement || document.webkitFullscreenElement);
  }

  function isUiControl(el) {
    if (!el || el.nodeType !== 1) return false;
    if (el.id === 'ctFsDock' || el.id === 'ctFsExitBtn' || el.id === 'ctFsTafsirToggle' || el.id === 'ctFsLangSelect' || el.id === 'ctFsJumpBtn' || el.id === 'ctFsJumpPanel' || el.id === 'ctTopControls' || el.id === 'ctNightToggleBtn') return true;
    if (el.getAttribute('data-ct-fs-topbar') === '1') return true;
    if (el.closest && (el.closest('#ctFsDock') || el.closest('#ctFsJumpPanel') || el.closest('[data-ct-fs-topbar="1"]'))) return true;
    return false;
  }

  function findNativeLangControl(code) {
    var low = code.toLowerCase();
    var langObj = LANGS.filter(function (l) { return l.code === low; })[0];
    var aliases = langObj ? langObj.aliases : [low];

    // 1. Cherche d'abord dans tous les boutons/liens (y compris ceux avec drapeaux ou attributs data-lang/onclick)
    var els = document.querySelectorAll('button, a, [role="button"], [data-lang], [data-language], [onclick]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.id === 'ctFsLangSelect' || (el.closest && (el.closest('#ctFsDock') || el.closest('#ctFsJumpPanel')))) continue;

      var dl = (el.getAttribute('data-lang') || el.getAttribute('data-language') || '').toLowerCase().trim();
      if (dl === low) return { type: 'btn', el: el };

      var oc = (el.getAttribute('onclick') || '').toLowerCase();
      if (oc && /lang/.test(oc) && (oc.indexOf("'" + low + "'") !== -1 || oc.indexOf('"' + low + '"') !== -1)) {
        return { type: 'btn', el: el };
      }

      var rawTxt = (el.textContent || '').trim().toLowerCase();
      var words = rawTxt.replace(/[^a-z\u00c0-\u024f\u0400-\u04ff\u0600-\u06ff]+/g, ' ').trim().split(/\s+/);
      if (el.children.length <= 2 && words.length <= 3) {
        for (var w = 0; w < words.length; w++) {
          if (aliases.indexOf(words[w]) !== -1) return { type: 'btn', el: el };
        }
      }
    }

    // 2. Cherche dans les <select> natifs de la page
    var sels = document.querySelectorAll('select');
    for (var j = 0; j < sels.length; j++) {
      var s = sels[j];
      if (s.id === 'ctFsLangSelect' || (s.closest && s.closest('#ctFsJumpPanel'))) continue;
      for (var k = 0; k < s.options.length; k++) {
        var ov = (s.options[k].value || '').toLowerCase().trim();
        var ot = (s.options[k].textContent || '').toLowerCase();
        if (ov === low || (ov.length === 2 && aliases.indexOf(ov) !== -1)) {
          return { type: 'select', el: s, value: s.options[k].value };
        }
        for (var a = 0; a < aliases.length; a++) {
          if (aliases[a].length > 2 && ot.indexOf(aliases[a]) !== -1) {
            return { type: 'select', el: s, value: s.options[k].value };
          }
        }
      }
    }
    return null;
  }

  function detectActiveLang() {
    var codes = ['fr', 'en', 'es', 'ar', 'de', 'it', 'id', 'ru'];
    var els = document.querySelectorAll('button, a, [role="button"], [data-lang], [data-language]');
    for (var i = 0; i < els.length; i++) {
      var el = els[i];
      if (el.id === 'ctFsLangSelect' || (el.closest && (el.closest('#ctFsDock') || el.closest('#ctFsJumpPanel')))) continue;
      var cls = (typeof el.className === 'string' ? el.className : '').toLowerCase();
      var isAct = /active|selected|current/.test(cls) || el.getAttribute('aria-pressed') === 'true';
      if (!isAct) continue;
      var dl = (el.getAttribute('data-lang') || el.getAttribute('data-language') || '').toLowerCase().trim();
      if (codes.indexOf(dl) !== -1) return dl;
      var words = (el.textContent || '').toLowerCase().replace(/[^a-z]+/g, ' ').trim().split(/\s+/);
      for (var w = 0; w < words.length; w++) {
        if (codes.indexOf(words[w]) !== -1) return words[w];
      }
    }
    var sels = document.querySelectorAll('select');
    for (var j = 0; j < sels.length; j++) {
      if (sels[j].id === 'ctFsLangSelect' || (sels[j].closest && sels[j].closest('#ctFsJumpPanel'))) continue;
      var val = (sels[j].value || '').toLowerCase().trim();
      if (codes.indexOf(val) !== -1) return val;
    }
    var htmlLang = (document.documentElement.lang || '').slice(0, 2).toLowerCase();
    if (codes.indexOf(htmlLang) !== -1) return htmlLang;
    if (lastSelectedLang && codes.indexOf(lastSelectedLang) !== -1) return lastSelectedLang;
    return 'fr';
  }

  function updateTafsirButtonLabel() {
    var btn = document.getElementById('ctFsTafsirToggle');
    if (!btn) return;
    var lang = detectActiveLang();
    var dict = TAFSIR_LABELS[lang] || TAFSIR_LABELS.fr;
    btn.textContent = hideTafsir ? dict.show : dict.hide;
    btn.setAttribute('aria-pressed', hideTafsir ? 'true' : 'false');
  }

  function syncLangSelectValue() {
    var sel = document.getElementById('ctFsLangSelect');
    if (!sel || uiInteractLock) return;
    var active = detectActiveLang();
    if (sel.value !== active) sel.value = active;
    updateTafsirButtonLabel();
  }

  function switchSiteLanguage(code) {
    lastSelectedLang = code;
    var triggered = false;
    var ctrl = findNativeLangControl(code);
    if (ctrl) {
      if (ctrl.type === 'btn') {
        ctrl.el.click();
        triggered = true;
      } else if (ctrl.type === 'select') {
        ctrl.el.value = ctrl.value;
        ctrl.el.dispatchEvent(new Event('change', { bubbles: true }));
        triggered = true;
      }
    }
    if (!triggered) {
      var fns = ['setLanguage', 'changeLanguage', 'setLang', 'changerLangue', 'switchLang', 'applyLang'];
      for (var i = 0; i < fns.length; i++) {
        if (typeof window[fns[i]] === 'function') {
          try { window[fns[i]](code); triggered = true; break; } catch (e) {}
        }
      }
    }
    setTimeout(function () {
      if (hideTafsir) applyStudioMode();
      syncLangSelectValue();
    }, 150);
  }

  // === SELECTEUR SOURATE / VERSET PLEIN ECRAN ===
  function findNativeSurahAndAyahSelects() {
    var surahSel = null;
    var ayahSel = null;
    var sels = document.querySelectorAll('select');
    for (var i = 0; i < sels.length; i++) {
      var s = sels[i];
      if (s.id === 'ctFsLangSelect' || (s.closest && s.closest('#ctFsJumpPanel'))) continue;
      var idCls = ((s.id || '') + ' ' + (typeof s.className === 'string' ? s.className : '')).toLowerCase();
      if (!surahSel && (s.options.length === 114 || /surah|sourate/.test(idCls))) {
        surahSel = s;
      } else if (!ayahSel && (/ayah|verset|verse/.test(idCls) || (s.options.length >= 3 && s.options.length <= 286 && /^\s*(?:verset\s*)?1\b/i.test(s.options[0].textContent || '')))) {
        ayahSel = s;
      }
    }
    return { surahSel: surahSel, ayahSel: ayahSel };
  }

  function getCurrentSurahAyah() {
    var s = 1, a = 1;
    var mTitle = (document.title || '').match(/\((\d{1,3}):(\d{1,3})\)/);
    if (mTitle) {
      s = parseInt(mTitle[1], 10);
      a = parseInt(mTitle[2], 10);
    } else {
      var mUrl = (window.location.href || '').match(/(\d{1,3})[-_:/](\d{1,3})/);
      if (mUrl) { s = parseInt(mUrl[1], 10); a = parseInt(mUrl[2], 10); }
    }
    var nativeSels = findNativeSurahAndAyahSelects();
    if (nativeSels.surahSel && nativeSels.surahSel.value) {
      var ms = String(nativeSels.surahSel.value).match(/\d+/);
      if (ms) s = parseInt(ms[0], 10);
    }
    if (nativeSels.ayahSel && nativeSels.ayahSel.value) {
      var ma = String(nativeSels.ayahSel.value).match(/\d+/);
      if (ma) a = parseInt(ma[0], 10);
    }
    if (s < 1 || s > 114) s = 1;
    if (a < 1) a = 1;
    return { s: s, a: a };
  }

  function populateJumpPanel() {
    var surahPick = document.getElementById('ctFsSurahPick');
    var ayahPick = document.getElementById('ctFsAyahPick');
    if (!surahPick || !ayahPick) return;

    var cur = getCurrentSurahAyah();
    var nativeSels = findNativeSurahAndAyahSelects();

    surahPick.innerHTML = '';
    if (nativeSels.surahSel && nativeSels.surahSel.options.length > 0) {
      for (var i = 0; i < nativeSels.surahSel.options.length; i++) {
        var o = nativeSels.surahSel.options[i];
        var opt = document.createElement('option');
        opt.value = o.value;
        opt.textContent = o.textContent;
        if (o.selected) opt.selected = true;
        surahPick.appendChild(opt);
      }
    } else {
      for (var s = 1; s <= 114; s++) {
        var opt2 = document.createElement('option');
        opt2.value = String(s);
        opt2.textContent = 'Sourate ' + s;
        if (s === cur.s) opt2.selected = true;
        surahPick.appendChild(opt2);
      }
    }

    fillAyahOptionsForSurah(surahPick.value, cur.a);
  }

  function fillAyahOptionsForSurah(surahVal, selectedAyah) {
    var ayahPick = document.getElementById('ctFsAyahPick');
    if (!ayahPick) return;
    var m = String(surahVal || '1').match(/\d+/);
    var sNum = m ? parseInt(m[0], 10) : 1;
    if (sNum < 1 || sNum > 114) sNum = 1;
    var maxA = SURAH_COUNTS[sNum - 1] || 7;
    var targetA = Math.min(Math.max(1, parseInt(selectedAyah, 10) || 1), maxA);

    ayahPick.innerHTML = '';
    for (var a = 1; a <= maxA; a++) {
      var opt = document.createElement('option');
      opt.value = String(a);
      opt.textContent = 'Verset ' + a;
      if (a === targetA) opt.selected = true;
      ayahPick.appendChild(opt);
    }
  }

  function navigateFromJumpPanel() {
    var surahPick = document.getElementById('ctFsSurahPick');
    var ayahPick = document.getElementById('ctFsAyahPick');
    var panel = document.getElementById('ctFsJumpPanel');
    var btn = document.getElementById('ctFsJumpBtn');
    if (!surahPick || !ayahPick) return;

    var cur = getCurrentSurahAyah();
    var mS = String(surahPick.value).match(/\d+/);
    var newS = mS ? parseInt(mS[0], 10) : cur.s;
    var newA = parseInt(ayahPick.value, 10) || 1;
    var nativeSels = findNativeSurahAndAyahSelects();

    if (panel) panel.classList.remove('open');
    if (btn) btn.setAttribute('aria-expanded', 'false');
    uiInteractLock = false;
    resetIdleTimer();

    // Cas 1 : meme sourate -> changement instantane sans quitter le plein ecran
    if (newS === cur.s) {
      if (nativeSels.ayahSel) {
        nativeSels.ayahSel.value = String(newA);
        nativeSels.ayahSel.dispatchEvent(new Event('change', { bubbles: true }));
        return;
      }
      if (typeof window.allerAuVersetDepuisRef === 'function') {
        window.allerAuVersetDepuisRef(newA);
        return;
      }
    }

    // Cas 2 : changement de sourate via select natif si present
    if (nativeSels.surahSel) {
      nativeSels.surahSel.value = surahPick.value;
      nativeSels.surahSel.dispatchEvent(new Event('change', { bubbles: true }));
      if (newA > 1) {
        setTimeout(function () {
          if (typeof window.allerAuVersetDepuisRef === 'function') {
            window.allerAuVersetDepuisRef(newA);
          }
        }, 250);
      }
      return;
    }

    // Cas 3 : fallback URL propre
    var href = window.location.href;
    if (/(\?|&)s=\d+/.test(href)) {
      var nextUrl = href.replace(/([?&]s=)\d+/, '$1' + newS);
      nextUrl = /([?&]v=)\d+/.test(nextUrl) ? nextUrl.replace(/([?&]v=)\d+/, '$1' + newA) : (nextUrl + '&v=' + newA);
      window.location.href = nextUrl;
    } else if (/\/\d{1,3}[-_]\d{1,3}/.test(href)) {
      window.location.href = href.replace(/(\/)\d{1,3}([-_])\d{1,3}/, '$1' + newS + '$2' + newA);
    } else if (/sourate-\d+/.test(href)) {
      window.location.href = href.replace(/sourate-\d+/, 'sourate-' + newS);
    }
  }

  function updateJumpButtonLabel() {
    var btn = document.getElementById('ctFsJumpBtn');
    if (!btn) return;
    var cur = getCurrentSurahAyah();
    btn.textContent = cur.s + ':' + cur.a + ' ▾';
  }

  function restoreStudioHidden() {
    var hidden = document.querySelectorAll('[data-ct-studio-hide="1"]');
    for (var i = 0; i < hidden.length; i++) {
      hidden[i].removeAttribute('data-ct-studio-hide');
      hidden[i].style.removeProperty('display');
    }
  }

  function applyStudioMode() {
    restoreStudioHidden();
    if (!hideTafsir || !isFullscreenActive()) return;

    var directTargets = document.querySelectorAll('#wbwInlineTafsirV1, wbw-tafsir-card, .tafsir-box, #mainExplanationEl');
    for (var i = 0; i < directTargets.length; i++) {
      directTargets[i].setAttribute('data-ct-studio-hide', '1');
      directTargets[i].style.setProperty('display', 'none', 'important');
    }

    var wbw = document.getElementById('wbwStageContainer');
    var arEl = document.getElementById('arabicVerseEl');
    var stage = document.getElementById('verseStage');
    var nodes = document.querySelectorAll('div, p, span, button');
    for (var j = 0; j < nodes.length; j++) {
      var n = nodes[j];
      if (isUiControl(n) || n === stage || n === wbw || n === arEl) continue;
      if ((wbw && n.contains(wbw)) || (arEl && n.contains(arEl)) || (stage && n.contains(stage))) continue;
      if (n.children.length > 3) continue;
      var txt = (n.textContent || '').trim();
      if (!txt || txt.length > 260) continue;

      if (/sens de lecture|cliquer pour inverser|reading direction|click to invert|dirección de lectura|leserichtung|direzione di lettura|arah baca|направление чтения|espace\s*:\s*lecture|echap\s*:\s*quitter|space\s*:\s*play|esc\s*:\s*exit/i.test(txt)) {
        n.setAttribute('data-ct-studio-hide', '1');
        n.style.setProperty('display', 'none', 'important');
      }
    }
  }

  function applyTafsirToggleState() {
    document.documentElement.setAttribute('data-ct-hide-tafsir', hideTafsir ? '1' : '0');
    updateTafsirButtonLabel();
    if (!hideTafsir) {
      document.documentElement.setAttribute('data-ct-idle', '0');
    }
    applyStudioMode();
  }

  function ensureJumpPanel() {
    if (document.getElementById('ctFsJumpPanel')) return;
    var panel = document.createElement('div');
    panel.id = 'ctFsJumpPanel';

    var sPick = document.createElement('select');
    sPick.id = 'ctFsSurahPick';
    sPick.setAttribute('aria-label', 'Sourate');
    sPick.addEventListener('change', function () {
      fillAyahOptionsForSurah(sPick.value, 1);
    });

    var aPick = document.createElement('select');
    aPick.id = 'ctFsAyahPick';
    aPick.setAttribute('aria-label', 'Verset');

    var goBtn = document.createElement('button');
    goBtn.type = 'button';
    goBtn.id = 'ctFsJumpGo';
    goBtn.textContent = 'Aller';
    goBtn.addEventListener('click', navigateFromJumpPanel);

    panel.appendChild(sPick);
    panel.appendChild(aPick);
    panel.appendChild(goBtn);
    document.body.appendChild(panel);
  }

  function injectDockExtras() {
    var dock = document.getElementById('ctFsDock');
    if (!dock) return;
    ensureJumpPanel();

    if (!document.getElementById('ctFsJumpBtn')) {
      var jBtn = document.createElement('button');
      jBtn.type = 'button';
      jBtn.id = 'ctFsJumpBtn';
      jBtn.title = 'Choisir Sourate & Verset';
      jBtn.setAttribute('aria-expanded', 'false');
      jBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var panel = document.getElementById('ctFsJumpPanel');
        if (!panel) return;
        var willOpen = !panel.classList.contains('open');
        if (willOpen) {
          populateJumpPanel();
          panel.classList.add('open');
          jBtn.setAttribute('aria-expanded', 'true');
          uiInteractLock = true;
          document.documentElement.setAttribute('data-ct-idle', '0');
          if (idleTimer) clearTimeout(idleTimer);
        } else {
          panel.classList.remove('open');
          jBtn.setAttribute('aria-expanded', 'false');
          uiInteractLock = false;
          resetIdleTimer();
        }
      });
      dock.appendChild(jBtn);
    }
    updateJumpButtonLabel();

    if (!document.getElementById('ctFsTafsirToggle')) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'ctFsTafsirToggle';
      btn.title = 'Tafsir (T)';
      btn.addEventListener('click', function () {
        hideTafsir = !hideTafsir;
        applyTafsirToggleState();
        resetIdleTimer();
      });
      dock.appendChild(btn);
      applyTafsirToggleState();
    }

    if (!document.getElementById('ctFsLangSelect')) {
      var sel = document.createElement('select');
      sel.id = 'ctFsLangSelect';
      sel.title = 'Language / Langue';
      sel.setAttribute('aria-label', 'Langue');
      for (var i = 0; i < LANGS.length; i++) {
        var opt = document.createElement('option');
        opt.value = LANGS[i].code;
        opt.textContent = LANGS[i].label;
        sel.appendChild(opt);
      }
      sel.value = detectActiveLang();
      sel.addEventListener('focus', function () {
        uiInteractLock = true;
        document.documentElement.setAttribute('data-ct-idle', '0');
        if (idleTimer) clearTimeout(idleTimer);
      });
      sel.addEventListener('blur', function () {
        uiInteractLock = false;
        resetIdleTimer();
      });
      sel.addEventListener('change', function () {
        uiInteractLock = false;
        switchSiteLanguage(sel.value);
        resetIdleTimer();
      });
      dock.appendChild(sel);
    }
    syncLangSelectValue();
  }

  function resetIdleTimer() {
    document.documentElement.setAttribute('data-ct-idle', '0');
    if (idleTimer) clearTimeout(idleTimer);
    if (hideTafsir && isFullscreenActive() && !uiInteractLock) {
      idleTimer = setTimeout(function () {
        if (!uiInteractLock) {
          document.documentElement.setAttribute('data-ct-idle', '1');
        }
      }, 3000);
    }
  }

  function bootV41() {
    injectDockExtras();
    applyStudioMode();

    document.addEventListener('mousemove', resetIdleTimer, { passive: true });
    document.addEventListener('touchstart', resetIdleTimer, { passive: true });
    document.addEventListener('fullscreenchange', function () {
      setTimeout(function () {
        var panel = document.getElementById('ctFsJumpPanel');
        if (!isFullscreenActive()) {
          restoreStudioHidden();
          if (panel) panel.classList.remove('open');
          uiInteractLock = false;
        } else if (hideTafsir) {
          applyStudioMode();
        }
        syncLangSelectValue();
        updateJumpButtonLabel();
      }, 80);
    });
    document.addEventListener('click', function (e) {
      var panel = document.getElementById('ctFsJumpPanel');
      var jBtn = document.getElementById('ctFsJumpBtn');
      if (panel && panel.classList.contains('open') && !panel.contains(e.target) && e.target !== jBtn) {
        panel.classList.remove('open');
        if (jBtn) jBtn.setAttribute('aria-expanded', 'false');
        uiInteractLock = false;
        resetIdleTimer();
      }
      setTimeout(function () {
        injectDockExtras();
        if (hideTafsir) applyStudioMode();
      }, 80);
    });
    document.addEventListener('keydown', function (e) {
      resetIdleTimer();
      if (!isFullscreenActive()) return;
      if (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName)) return;
      if (e.key === 't' || e.key === 'T') {
        e.preventDefault();
        hideTafsir = !hideTafsir;
        applyTafsirToggleState();
        resetIdleTimer();
      }
    });

    var obsTimer = null;
    new MutationObserver(function () {
      if (obsTimer) return;
      obsTimer = setTimeout(function () {
        obsTimer = null;
        injectDockExtras();
        if (hideTafsir) applyStudioMode();
      }, 120);
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV41);
  } else {
    bootV41();
  }
  setTimeout(bootV41, 300);
})();
/* END_CT_FS_STUDIO_V26 */

/* CT_GLASS_GOLD_TOOLBAR_V37 */
(function () {
  if (window.__ctGlassToolbarV51) return;
  window.__ctGlassToolbarV51 = true;

  var SKIP_IDS = {
    ctTopControls: 1, ctTopPrev: 1, ctTopPlay: 1, ctTopReplay: 1, ctTopNext: 1,
    ctFsDock: 1, ctFsExitBtn: 1, ctFsTafsirToggle: 1, ctFsLangSelect: 1, ctFsJumpBtn: 1,
    ctNightToggleBtn: 1, playSyncBtn: 1, replaySyncBtn: 1, prevVerseLink: 1, nextVerseLink: 1
  };
  var trackedIdSet = {};
  var trackedLangIdSet = {};
  var trackedBadgeInnerIdSet = {};

  function isBlueishCss(val) {
    if (!val || val === 'transparent' || val === 'rgba(0, 0, 0, 0)') return false;
    var m = val.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!m) return false;
    var r = parseInt(m[1], 10), g = parseInt(m[2], 10), b = parseInt(m[3], 10);
    return b >= 115 && b > r + 30;
  }

  function isLangPill(el) {
    if (!el) return false;
    if (el.hasAttribute('data-lang') || el.hasAttribute('data-language')) return true;
    var txt = (el.textContent || '').replace(/[^a-zA-Z]+/g, ' ').trim().toUpperCase();
    return /^([A-Z]{2}\s+)?(FR|EN|ES|AR|DE|IT|ID|RU)$/.test(txt);
  }

  function syncDynamicIdOverrideStyle() {
    var ctrlIds = Object.keys(trackedIdSet);
    var langIds = Object.keys(trackedLangIdSet);
    var badgeInnerIds = Object.keys(trackedBadgeInnerIdSet);
    if (!ctrlIds.length && !langIds.length && !badgeInnerIds.length) return;

    var st = document.getElementById('ctV49IdOverrideStyle');
    if (!st) {
      st = document.createElement('style');
      st.id = 'ctV49IdOverrideStyle';
      document.body.appendChild(st);
    }

    var rules = [];
    if (ctrlIds.length) {
      var baseSels = ctrlIds.map(function (id) { return 'html:not([data-ct-fs="1"]) body:not(.wbw-fullscreen-mode) #' + id + '[data-ct-glass-ctrl="1"]'; });
      var hoverSels = ctrlIds.map(function (id) { return 'html:not([data-ct-fs="1"]) body:not(.wbw-fullscreen-mode) #' + id + '[data-ct-glass-ctrl="1"]:hover'; });
      var activeSels = ctrlIds.map(function (id) {
        return 'html:not([data-ct-fs="1"]) body:not(.wbw-fullscreen-mode) #' + id + '[data-ct-glass-ctrl="1"][data-ct-glass-active="1"], ' +
          'html:not([data-ct-fs="1"]) body:not(.wbw-fullscreen-mode) #' + id + '[data-ct-glass-ctrl="1"].active, ' +
          'html:not([data-ct-fs="1"]) body:not(.wbw-fullscreen-mode) #' + id + '[data-ct-glass-ctrl="1"][aria-pressed="true"]';
      });
      rules.push(baseSels.join(', ') + ' { background: rgba(20, 25, 38, 0.82) !important; background-color: rgba(20, 25, 38, 0.82) !important; background-image: none !important; border: 1px solid rgba(255, 255, 255, 0.12) !important; color: rgba(238, 242, 251, 0.94) !important; border-radius: 999px !important; box-shadow: 0 3px 10px rgba(0, 0, 0, 0.26) !important; }');
      rules.push(hoverSels.join(', ') + ' { background: rgba(235, 202, 130, 0.16) !important; background-color: rgba(235, 202, 130, 0.16) !important; border-color: rgba(242, 212, 145, 0.52) !important; color: #ffffff !important; box-shadow: 0 4px 14px rgba(235, 202, 130, 0.18) !important; }');
      rules.push(activeSels.join(', ') + ' { background: linear-gradient(180deg, rgba(235, 196, 108, 0.26) 0%, rgba(186, 138, 48, 0.18) 100%) !important; background-color: rgba(212, 170, 82, 0.22) !important; border-color: rgba(245, 214, 142, 0.68) !important; color: #fff6dc !important; box-shadow: 0 0 14px rgba(235, 196, 108, 0.22), inset 0 1px 0 rgba(255, 248, 224, 0.24) !important; }');
    }
    if (langIds.length) {
      var lBase = langIds.map(function (id) { return 'html:not([data-ct-fs="1"]) body:not(.wbw-fullscreen-mode) #' + id + '[data-ct-lang-pill="1"]'; });
      var lAct = langIds.map(function (id) { return 'html:not([data-ct-fs="1"]) body:not(.wbw-fullscreen-mode) #' + id + '[data-ct-lang-pill="1"][data-ct-lang-active="1"]'; });
      rules.push(lBase.join(', ') + ' { background: rgba(20, 25, 38, 0.78) !important; background-color: rgba(20, 25, 38, 0.78) !important; background-image: none !important; border: 1px solid rgba(255, 255, 255, 0.12) !important; color: rgba(230, 236, 248, 0.88) !important; border-radius: 999px !important; }');
      rules.push(lAct.join(', ') + ' { background: linear-gradient(180deg, rgba(235, 196, 108, 0.30) 0%, rgba(186, 138, 48, 0.22) 100%) !important; background-color: rgba(212, 170, 82, 0.26) !important; border-color: rgba(245, 214, 142, 0.76) !important; color: #fff6dc !important; }');
    }
    if (badgeInnerIds.length) {
      var bIn = badgeInnerIds.map(function (id) { return 'html:not([data-ct-fs="1"]) body:not(.wbw-fullscreen-mode) #' + id; });
      rules.push(bIn.join(', ') + ' { background: transparent !important; background-color: transparent !important; background-image: none !important; border: none !important; box-shadow: none !important; padding: 0 !important; color: #fff6dc !important; }');
    }

    var cssText = rules.join('\n');
    if (st.textContent !== cssText) st.textContent = cssText;
  }

  function styleGoldSwitches(rootCard) {
    if (!rootCard) return;
    var inputs = rootCard.querySelectorAll('input[type="checkbox"]');
    for (var i = 0; i < inputs.length; i++) {
      var cb = inputs[i];
      var isChecked = !!cb.checked;
      var wrap = cb.closest ? cb.closest('label') : cb.parentElement;
      if (wrap && wrap !== rootCard) {
        wrap.setAttribute('data-ct-gold-switch-wrap', '1');
      }
      var cbRect = cb.getBoundingClientRect();
      if (cbRect.width >= 28 && cbRect.height >= 14) {
        cb.setAttribute(isChecked ? 'data-ct-gold-switch' : 'data-ct-gold-switch-off', '1');
        cb.removeAttribute(isChecked ? 'data-ct-gold-switch-off' : 'data-ct-gold-switch');
      }
      var candidates = [];
      var sib = cb.nextElementSibling;
      while (sib) { candidates.push(sib); sib = sib.nextElementSibling; }
      if (cb.parentElement && cb.parentElement !== rootCard && cb.parentElement !== wrap) {
        candidates.push(cb.parentElement);
      }
      for (var c = 0; c < candidates.length; c++) {
        var cand = candidates[c];
        var r = cand.getBoundingClientRect();
        var cs = window.getComputedStyle(cand);
        var hasBlue = isBlueishCss(cs.backgroundColor) || isBlueishCss(cs.backgroundImage) || isBlueishCss(cs.borderColor);
        var looksLikeTrack = (r.width >= 26 && r.width <= 76 && r.height >= 14 && r.height <= 38) || (hasBlue && r.width <= 90);
        if (looksLikeTrack) {
          cand.setAttribute(isChecked ? 'data-ct-gold-switch' : 'data-ct-gold-switch-off', '1');
          cand.removeAttribute(isChecked ? 'data-ct-gold-switch-off' : 'data-ct-gold-switch');
          if (cand.style) {
            cand.style.removeProperty('background');
            cand.style.removeProperty('background-color');
            cand.style.removeProperty('border-color');
          }
          var inner = cand.querySelectorAll('span, div');
          for (var m = 0; m < inner.length; m++) {
            var ir = inner[m].getBoundingClientRect();
            if (ir.width >= 8 && ir.width <= 28 && Math.abs(ir.width - ir.height) <= 5) {
              inner[m].setAttribute(isChecked ? 'data-ct-gold-knob' : 'data-ct-gold-knob-off', '1');
              inner[m].removeAttribute(isChecked ? 'data-ct-gold-knob-off' : 'data-ct-gold-knob');
            }
          }
          break;
        }
      }
    }
  }

  function styleNormalToolbar() {
    if (document.body.classList.contains('wbw-fullscreen-mode') || document.documentElement.getAttribute('data-ct-fs') === '1') return;

    var stage = document.getElementById('verseStage');
    var topBar = document.getElementById('ctTopControls');
    if (!stage) return;

    var stageTop = (topBar || stage).getBoundingClientRect().top + window.scrollY;
    var ctrls = document.querySelectorAll('button, select, a[role="button"], #wbwFullscreenBtnV1, span, div');
    var matchedCtrls = [];
    var langPills = [];
    var knownCurrentLang = (typeof window.__getCtTrueLang === 'function') ? window.__getCtTrueLang() : '';

    for (var i = 0; i < ctrls.length; i++) {
      var el = ctrls[i];
      if (!el || SKIP_IDS[el.id]) continue;
      if (el.closest && (el.closest('#ctTopControls') || el.closest('#ctFsDock') || el.closest('#ctFsJumpPanel') || el.closest('#verseStage') || el.closest('.tafsir-box') || el.closest('#ctBottomTafsirNav'))) continue;
      if (el.getAttribute('data-ct-hidden') === '1') continue;

      var rect = el.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) continue;
      var absTop = rect.top + window.scrollY;
      if (absTop > stageTop + 14) continue;

      var cs = window.getComputedStyle(el);
      if (cs.position === 'fixed') continue;

      // 1. Harmonise les 8 boutons de langue en haut (1 seule langue active en or)
      if ((el.tagName === 'BUTTON' || el.tagName === 'A') && isLangPill(el)) {
        el.setAttribute('data-ct-lang-pill', '1');
        langPills.push(el);
        if (el.id && /^[a-zA-Z0-9_-]+$/.test(el.id)) trackedLangIdSet[el.id] = 1;
        if (el.style) {
          el.style.removeProperty('background');
          el.style.removeProperty('background-color');
          el.style.removeProperty('border');
          el.style.removeProperty('border-color');
        }
        var lCls = (typeof el.className === 'string' ? el.className : '').toLowerCase();
        var lAttr = (el.getAttribute('data-lang') || el.getAttribute('data-language') || '').toLowerCase().trim();
        var lWords = (el.textContent || '').replace(/[^a-zA-Z]+/g, ' ').trim().toLowerCase().split(/\s+/);
        var lCode = lAttr || lWords[lWords.length - 1] || '';
        var isLangAct = knownCurrentLang
          ? (lCode === knownCurrentLang)
          : (/\b(active|is-active|selected|current)\b/.test(lCls) || el.getAttribute('aria-pressed') === 'true');
        if (isLangAct) el.setAttribute('data-ct-lang-active', '1');
        else el.removeAttribute('data-ct-lang-active');
        continue;
      }

      // 2. Harmonise la barre d'outils & le badge 2:3 (sans double cadre interne)
      var tag = el.tagName;
      var txtTrim = (el.textContent || '').trim();
      var isVerseBadge = (tag === 'SPAN' || tag === 'DIV') && /^\d{1,3}\s*:\s*\d{1,3}$/.test(txtTrim);
      if (isVerseBadge && el.parentElement && el.parentElement.closest('[data-ct-verse-badge="1"]')) {
        el.removeAttribute('data-ct-glass-ctrl');
        el.removeAttribute('data-ct-glass-active');
        if (el.id && /^[a-zA-Z0-9_-]+$/.test(el.id)) trackedBadgeInnerIdSet[el.id] = 1;
        if (el.style) {
          el.style.removeProperty('background');
          el.style.removeProperty('background-color');
          el.style.removeProperty('border');
          el.style.removeProperty('border-color');
          el.style.removeProperty('color');
        }
        continue;
      }

      var isInteractive = tag === 'BUTTON' || tag === 'SELECT' || el.id === 'wbwFullscreenBtnV1' || (tag === 'A' && el.getAttribute('role') === 'button');
      if (!isInteractive && !isVerseBadge) continue;

      el.setAttribute('data-ct-glass-ctrl', '1');
      if (isVerseBadge) {
        el.setAttribute('data-ct-verse-badge', '1');
        var bChildren = el.querySelectorAll('*');
        for (var bc = 0; bc < bChildren.length; bc++) {
          var ch = bChildren[bc];
          ch.removeAttribute('data-ct-glass-ctrl');
          ch.removeAttribute('data-ct-glass-active');
          if (ch.id && /^[a-zA-Z0-9_-]+$/.test(ch.id)) trackedBadgeInnerIdSet[ch.id] = 1;
          if (ch.style) {
            ch.style.removeProperty('background');
            ch.style.removeProperty('background-color');
            ch.style.removeProperty('border');
            ch.style.removeProperty('border-color');
            ch.style.removeProperty('color');
          }
        }
      }

      if (el.id && /^[a-zA-Z0-9_-]+$/.test(el.id)) trackedIdSet[el.id] = 1;
      if (isInteractive) matchedCtrls.push(el);

      if (el.style && (el.style.background || el.style.backgroundColor || el.style.borderColor || el.style.border)) {
        el.style.removeProperty('background');
        el.style.removeProperty('background-color');
        el.style.removeProperty('border');
        el.style.removeProperty('border-color');
      }

      var cls = (typeof el.className === 'string' ? el.className : '').toLowerCase();
      var isActive = isVerseBadge ||
        /\b(active|is-active|selected|enabled|is-on|on)\b/.test(cls) ||
        el.getAttribute('aria-pressed') === 'true';

      if (isActive && tag !== 'SELECT' && el.id !== 'wbwFullscreenBtnV1') {
        el.setAttribute('data-ct-glass-active', '1');
      } else {
        el.removeAttribute('data-ct-glass-active');
      }
    }

    if (langPills.length >= 4 && langPills[0].parentElement) {
      var lParent = langPills[0].parentElement;
      if (lParent && lParent !== document.body && lParent.getBoundingClientRect().height < 80) {
        lParent.setAttribute('data-ct-lang-row', '1');
      }
    }

    var outerCard = null;
    for (var j = 0; j < matchedCtrls.length; j++) {
      var p = matchedCtrls[j].parentElement;
      var chain = [];
      for (var d = 0; d < 4 && p && p !== document.body; d++) {
        if (p.contains(stage)) break;
        chain.push(p);
        p = p.parentElement;
      }
      for (var c = chain.length - 1; c >= 0; c--) {
        var cand = chain[c];
        var ccs = window.getComputedStyle(cand);
        var hasBox = (ccs.borderRadius && ccs.borderRadius !== '0px') ||
          (ccs.borderStyle && ccs.borderStyle !== 'none') ||
          (ccs.backgroundColor && ccs.backgroundColor !== 'rgba(0, 0, 0, 0)' && ccs.backgroundColor !== 'transparent');
        if (hasBox && cand.getBoundingClientRect().width >= 480) {
          outerCard = cand;
          cand.setAttribute('data-ct-toolbar-card', '1');
          cand.removeAttribute('data-ct-inner-group');
          break;
        }
      }
    }

    for (var k = 0; k < matchedCtrls.length; k++) {
      var par = matchedCtrls[k].parentElement;
      if (par && par !== outerCard && par !== document.body && !par.contains(stage)) {
        var parRect = par.getBoundingClientRect();
        if (parRect.width < (outerCard ? outerCard.getBoundingClientRect().width - 20 : 600)) {
          par.removeAttribute('data-ct-toolbar-card');
          par.setAttribute('data-ct-inner-group', '1');
        }
      }
    }

    if (outerCard) styleGoldSwitches(outerCard);
    syncDynamicIdOverrideStyle();
  }

  function bootV51() {
    styleNormalToolbar();
    document.addEventListener('click', function () { setTimeout(styleNormalToolbar, 50); });
    document.addEventListener('change', function () { setTimeout(styleNormalToolbar, 50); });
    document.addEventListener('fullscreenchange', function () { setTimeout(styleNormalToolbar, 100); });
    var t = null;
    new MutationObserver(function () {
      if (t) return;
      t = setTimeout(function () { t = null; styleNormalToolbar(); }, 100);
    }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'aria-pressed', 'style', 'checked'] });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootV51);
  } else {
    bootV51();
  }
  setTimeout(bootV51, 300);
})();
/* END_CT_GLASS_GOLD_TOOLBAR_V37 */


/* CT_SYNC_TOOLBAR_V57 */
window.__ctSyncToolbarLabelsV57 = function () {
  var lg = (typeof window.__getCtTrueLang === 'function') ? window.__getCtTrueLang() : 'fr';
  var dict = {
    fr: { wbw: '📖 Mot à mot', brown: '🌊 Bruit Brun', fs: '⛶ Plein écran', taj: '🎨 Tajwid' },
    en: { wbw: '📖 Word by Word', brown: '🌊 Brown Noise', fs: '⛶ Fullscreen', taj: '🎨 Tajweed' },
    es: { wbw: '📖 Palabra por palabra', brown: '🌊 Ruido Marrón', fs: '⛶ Pantalla completa', taj: '🎨 Tajwid' },
    ar: { wbw: '📖 كلمة بكلمة', brown: '🌊 ضوضاء بنية', fs: '⛶ ملء الشاشة', taj: '🎨 التجويد' },
    de: { wbw: '📖 Wort für Wort', brown: '🌊 Braunes Rauschen', fs: '⛶ Vollbild', taj: '🎨 Tadschwid' },
    it: { wbw: '📖 Parola per parola', brown: '🌊 Rumore Marrone', fs: '⛶ Schermo intero', taj: '🎨 Tajwid' },
    id: { wbw: '📖 Kata demi Kata', brown: '🌊 Derau Cokelat', fs: '⛶ Layar penuh', taj: '🎨 Tajwid' },
    ru: { wbw: '📖 Пословный перевод', brown: '🌊 Коричневый шум', fs: '⛶ Полный экран', taj: '🎨 Таджвид' }
  };
  var t = dict[lg] || dict.fr;

  var btnWbw = document.getElementById('btnToggleWbw') || document.getElementById('wbwToggleBtn');
  if (btnWbw) {
    btnWbw.textContent = t.wbw;
    btnWbw.style.display = (lg === 'ar') ? 'none' : '';
  }

  var btnFs = document.getElementById('wbwFullscreenBtnV1');
  if (btnFs) btnFs.textContent = t.fs;

  var btns = document.querySelectorAll('button, .btn');
  for (var i = 0; i < btns.length; i++) {
    var txt = (btns[i].textContent || '').trim();
    if (/^(🌊|Bruit Brun|Brown Noise|Ruido Marr|Braunes Rauschen|Rumore Marrone|Derau Cokelat|Коричневый шум|ضوضاء بنية)/i.test(txt)) {
      btns[i].textContent = t.brown;
    } else if (/^🎨/.test(txt) && btns[i].id !== 'wbwFsTajwidV1') {
      btns[i].textContent = t.taj;
    }
  }

  // Met a jour immediatement l'etat visuel actif des 4 boutons DE/IT/ID/RU
  var extMap = { btnLangDeV77: 'de', btnLangItV77: 'it', btnLangIdV77: 'id', btnLangRuV77: 'ru' };
  Object.keys(extMap).forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.classList.toggle('active-ext-v77', extMap[id] === lg);
  });
};
document.addEventListener('DOMContentLoaded', function () {
  setTimeout(window.__ctSyncToolbarLabelsV57, 120);
  setTimeout(window.__ctSyncToolbarLabelsV57, 500);
});
/* END_CT_SYNC_TOOLBAR_V57 */


/* CT_FIX_TAJWID_LEGEND_V58 */
(function () {
  var qMap = {
    it: 'Qalqalah (Rimbalzo)',
    ru: 'Калькаля (Эхо)',
    de: 'Qalqalah (Echo)',
    id: 'Qalqalah (Pantulan)'
  };
  function fixTajwidLegendV58() {
    var lg = (typeof window.__getCtTrueLang === 'function') ? window.__getCtTrueLang() : 'fr';
    var target = qMap[lg];
    if (!target || !document.body) return;
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var node;
    while ((node = walker.nextNode())) {
      var v = (node.nodeValue || '').trim();
      if (/^(Alzarsi|Вставать|Aufstehen|Bangun)$/i.test(v)) {
        node.nodeValue = node.nodeValue.replace(v, target);
      }
    }
  }
  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(fixTajwidLegendV58, 250);
    setTimeout(fixTajwidLegendV58, 900);
  });
  document.addEventListener('click', function () {
    setTimeout(fixTajwidLegendV58, 120);
    setTimeout(fixTajwidLegendV58, 450);
    setTimeout(fixTajwidLegendV58, 1100);
  }, true);
})();
/* END_CT_FIX_TAJWID_LEGEND_V58 */


/* CT_FIX_LANG_AND_TAFSIR_V59 */
(function () {
  var DICT_V59 = {
    fr: { wbw: '📖 Mot à mot', brown: '🌊 Bruit Brun', fs: '⛶ Plein écran', taj: '🎨 Tajwid' },
    en: { wbw: '📖 Word by Word', brown: '🌊 Brown Noise', fs: '⛶ Fullscreen', taj: '🎨 Tajweed' },
    es: { wbw: '📖 Palabra por palabra', brown: '🌊 Ruido Marrón', fs: '⛶ Pantalla completa', taj: '🎨 Tajwid' },
    ar: { wbw: '📖 كلمة بكلمة', brown: '🌊 ضوضاء بنية', fs: '⛶ ملء الشاشة', taj: '🎨 التجويد' },
    de: { wbw: '📖 Wort für Wort', brown: '🌊 Braunes Rauschen', fs: '⛶ Vollbild', taj: '🎨 Tadschwid' },
    it: { wbw: '📖 Parola per parola', brown: '🌊 Rumore Marrone', fs: '⛶ Schermo intero', taj: '🎨 Tajwid' },
    id: { wbw: '📖 Kata demi Kata', brown: '🌊 Derau Cokelat', fs: '⛶ Layar penuh', taj: '🎨 Tajwid' },
    ru: { wbw: '📖 Пословный перевод', brown: '🌊 Коричневый шум', fs: '⛶ Полный экран', taj: '🎨 Таджвид' }
  };

  var EXT_IDS = { de: 'btnLangDeV77', it: 'btnLangItV77', id: 'btnLangIdV77', ru: 'btnLangRuV77' };

  function injectTafsirCssV59() {
    if (document.getElementById('ctTafsirSizeV59')) return;
    var st = document.createElement('style');
    st.id = 'ctTafsirSizeV59';
    st.textContent =
      '.tafsir-box #mainExplanationEl.ct-tafsir-long-v59 {' +
      '  font-size: 0.98rem !important;' +
      '  line-height: 1.72 !important;' +
      '  font-weight: 400 !important;' +
      '  color: #ebe6dc !important;' +
      '  background: transparent !important;' +
      '  padding: 4px 2px !important;' +
      '}';
    (document.head || document.documentElement).appendChild(st);
  }

  function getActiveLangV59() {
    try {
      var ext = (localStorage.getItem('corantafsir_lang_ext_v77') || '').toLowerCase();
      if (/^(de|it|id|ru)$/.test(ext)) return ext;
    } catch (e) {}
    if (typeof window.__getCtTrueLang === 'function') {
      var tl = (window.__getCtTrueLang() || '').toLowerCase();
      if (DICT_V59[tl]) return tl;
    }
    var dl = (document.documentElement.lang || 'fr').toLowerCase().slice(0, 2);
    return DICT_V59[dl] ? dl : 'fr';
  }

  function syncAllV59() {
    injectTafsirCssV59();
    var lg = getActiveLangV59();
    var t = DICT_V59[lg] || DICT_V59.fr;
    var isExt = /^(de|it|id|ru)$/.test(lg);

    // 1. Corriger la surbrillance dorée du bouton de langue actif
    var refExt = document.getElementById('btnLangDeV77');
    if (refExt && refExt.parentElement) {
      var siblings = refExt.parentElement.children;
      for (var i = 0; i < siblings.length; i++) {
        var b = siblings[i];
        if (!b || b.nodeType !== 1) continue;
        if (isExt) {
          var isTarget = (b.id === EXT_IDS[lg]);
          b.classList.toggle('active', isTarget);
          b.classList.toggle('active-ext-v77', isTarget);
          if (isTarget) {
            b.setAttribute('data-ct-lang-active', '1');
            b.setAttribute('aria-pressed', 'true');
          } else {
            b.removeAttribute('data-ct-lang-active');
            b.setAttribute('aria-pressed', 'false');
          }
        } else if (b.id && /^btnLang(De|It|Id|Ru)V77$/.test(b.id)) {
          b.classList.remove('active', 'active-ext-v77');
          b.removeAttribute('data-ct-lang-active');
          b.setAttribute('aria-pressed', 'false');
        }
      }
    }

    // 2. Forcer la bonne langue sur Mot à mot, Bruit Brun, Plein écran et Tajwid
    var btnWbw = document.getElementById('btnToggleWbw') || document.getElementById('wbwToggleBtn');
    if (btnWbw && btnWbw.textContent !== t.wbw) {
      btnWbw.textContent = t.wbw;
      btnWbw.style.display = (lg === 'ar') ? 'none' : '';
    }

    var btnFs = document.getElementById('wbwFullscreenBtnV1');
    if (btnFs && btnFs.textContent !== t.fs) btnFs.textContent = t.fs;

    var btns = document.querySelectorAll('button, .btn');
    for (var j = 0; j < btns.length; j++) {
      var txt = (btns[j].textContent || '').trim();
      if (/^(🌊|Bruit Brun|Brown Noise|Ruido Marr|Braunes Rauschen|Rumore Marrone|Derau Cokelat|Коричневый шум|ضوضاء بنية)/i.test(txt)) {
        if (btns[j].textContent !== t.brown) btns[j].textContent = t.brown;
      } else if (/^🎨/.test(txt) && btns[j].id !== 'wbwFsTajwidV1') {
        if (btns[j].textContent !== t.taj) btns[j].textContent = t.taj;
      }
    }

    // 3. Réduire la taille du Tafsir quand c'est un long paragraphe (IT / ID / RU)
    var mainEl = document.getElementById('mainExplanationEl');
    if (mainEl) {
      var len = (mainEl.textContent || '').trim().length;
      mainEl.classList.toggle('ct-tafsir-long-v59', len > 110);
    }
  }

  window.__ctSyncAllV59 = syncAllV59;

  document.addEventListener('DOMContentLoaded', function () {
    syncAllV59();
    setTimeout(syncAllV59, 250);
    setTimeout(syncAllV59, 800);
    setTimeout(syncAllV59, 1800);
  });

  document.addEventListener('click', function () {
    setTimeout(syncAllV59, 60);
    setTimeout(syncAllV59, 300);
    setTimeout(syncAllV59, 900);
  }, true);

  // Surveille les mises à jour asynchrones du Tafsir (API QuranEnc)
  setInterval(syncAllV59, 1200);
})();
/* END_CT_FIX_LANG_AND_TAFSIR_V59 */






/* CT_TAFSIR_FULL_V63 */
(function () {
  function syncFullTafsirV63() {
    ['ctTafsirMoreBtnV60', 'ctTafsirMoreBtnV62', 'ctTafsirClampCssV60', 'ctTafsirCleanCssV62'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.remove();
    });

    if (!document.getElementById('ctTafsirFullCssV63')) {
      var st = document.createElement('style');
      st.id = 'ctTafsirFullCssV63';
      st.textContent = '#mainExplanationEl.ct-tafsir-hidden-v63 { display: none !important; }';
      (document.head || document.documentElement).appendChild(st);
    }

    var mainEl = document.getElementById('mainExplanationEl');
    if (!mainEl) return;

    mainEl.classList.remove('ct-tafsir-clamp-v62', 'ct-tafsir-expanded-v62', 'ct-tafsir-expanded-v60');
    var clean = (mainEl.textContent || '').replace(/^[\s\d.:•✦📜\-–—]+/, '').trim();
    var isRedundant = clean.length > 0 && clean.length <= 220 &&
      /^(contexte historique|historical context|contexto hist[oó]rico|historischer hintergrund|contesto storico|konteks sejarah|исторический контекст|السياق التاريخي)/i.test(clean);
    mainEl.classList.toggle('ct-tafsir-hidden-v63', isRedundant);
  }

  document.addEventListener('DOMContentLoaded', function () {
    syncFullTafsirV63();
    setTimeout(syncFullTafsirV63, 400);
  });
  document.addEventListener('click', function () {
    setTimeout(syncFullTafsirV63, 120);
    setTimeout(syncFullTafsirV63, 500);
  }, true);
  setInterval(syncFullTafsirV63, 1500);
})();
/* END_CT_TAFSIR_FULL_V63 */

/* CLEAN_TAFSIR_BIG_TITLE */
(function(){
  function norm(s){
    return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,'').toLowerCase();
  }
  function cleanTafsirTitle(){
    var el = document.getElementById('mainExplanationEl');
    if (!el) return;
    el.style.display = '';
    var html = el.innerHTML.trim();
    if (!html) { el.style.display = 'none'; return; }

    // 1. Retire uniquement le gros titre en gras s'il est suivi d'un vrai Tafsir
    var leadRe = /^<(strong|b|h[1-4])\b[^>]*>[\s\S]*?<\/\1>\s*(?:<br\s*\/?>\s*)+/i;
    if (leadRe.test(html)) {
      var rest = html.replace(leadRe, '').trim();
      if (rest) { el.innerHTML = rest; html = rest; }
    }

    // 2. Masque le bloc s'il ne reste qu'un titre court (doublon, titre avec ":", ou carte Asbab/Hadith presente)
    var txt = (el.textContent || '').trim();
    var extra = document.getElementById('extraNotesContainer');
    var hasExtra = !!(extra && extra.textContent && extra.textContent.trim().length > 10);
    var isShortSingleBlock = txt.length < 220 && !/<br\s*\/?>/i.test(html);
    var endsWithColon = /[:：]\s*$/.test(txt);

    var frEl = document.querySelector('.translation, .verse-translation, #translationEl, #verseTranslation');
    var isDup = !!(frEl && norm(txt) && norm(frEl.textContent).includes(norm(txt)));

    if (!txt || (isShortSingleBlock && (hasExtra || endsWithColon || isDup))) {
      el.style.display = 'none';
    }
  }
  function initClean(){
    cleanTafsirTitle();
    var box = document.querySelector('.tafsir-box');
    if (box && typeof MutationObserver !== 'undefined') {
      var obs = new MutationObserver(function(){
        obs.disconnect();
        cleanTafsirTitle();
        obs.observe(box, { childList: true, subtree: true });
      });
      obs.observe(box, { childList: true, subtree: true });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initClean);
  else initClean();
})();

/* === IPHONE_4K_FULLSCREEN_V8 === */
(function () {
  if (window.self !== window.top) return;

  var STYLE_ID = 'ctIphoneCinemaFsStyleV8';
  var TAFSIR_KEY = 'ct_mfs_show_tafsir_v8';
  var idleTimer = null;
  var isAutoClick = false;
  var lastVerseSig = '';

  var CSS = [
    '@media (max-width: 768px) {',
    '  html.wbw-fullscreen-html #ctNightToggleBtn,',
    '  body.wbw-fullscreen-mode #ctNightToggleBtn,',
    '  html[data-ct-fs="1"] #ctNightToggleBtn,',
    '  html.wbw-fullscreen-html #ctFsExitBtn,',
    '  body.wbw-fullscreen-mode #ctFsExitBtn,',
    '  html[data-ct-fs="1"] #ctFsExitBtn,',
    '  body.wbw-fullscreen-mode #wbwFsBadgeV1,',
    '  body.wbw-fullscreen-mode .wbw-fs-badge,',
    '  body.wbw-fullscreen-mode #wbwFsHintV3,',
    '  body.wbw-fullscreen-mode .sync-progress-track,',
    '  body.wbw-fullscreen-mode .sync-progress-bar,',
    '  body.wbw-fullscreen-mode .stage-blue-nav,',
    '  body.wbw-fullscreen-mode [data-ct-mfs-hide="1"],',
    '  body.wbw-fullscreen-mode.ct-mfs-hide-tafsir .tafsir-box {',
    '    display: none !important;',
    '    opacity: 0 !important;',
    '    pointer-events: none !important;',
    '  }',

    '  /* Empeche les fondus au noir complets sur le body pendant le changement de verset */',
    '  html.wbw-fullscreen-html,',
    '  body.wbw-fullscreen-mode {',
    '    background: #010308 !important;',
    '    opacity: 1 !important;',
    '    overflow: hidden !important;',
    '    height: 100dvh !important;',
    '  }',
    '  body.wbw-fullscreen-mode #ctAuroraCanvas,',
    '  html[data-ct-fs="1"] #ctAuroraCanvas {',
    '    display: block !important;',
    '    opacity: 0.94 !important;',
    '    filter: none !important;',
    '    pointer-events: none !important;',
    '  }',
    '  body.wbw-fullscreen-mode #ctGlobalStarsCanvas,',
    '  html[data-ct-fs="1"] #ctGlobalStarsCanvas {',
    '    display: block !important;',
    '    opacity: 1 !important;',
    '    filter: none !important;',
    '    pointer-events: none !important;',
    '  }',

    '  /* Transitions cinema Auto-Hide */',
    '  html body.wbw-fullscreen-mode #wbwFsTopBarV1,',
    '  html body.wbw-fullscreen-mode #ctFsDock,',
    '  html[data-ct-fs="1"] body #ctFsDock {',
    '    transition: opacity 0.55s cubic-bezier(0.22, 1, 0.36, 1), transform 0.55s cubic-bezier(0.22, 1, 0.36, 1) !important;',
    '    will-change: opacity, transform !important;',
    '  }',
    '  html body.wbw-fullscreen-mode.ct-mfs-ui-idle #wbwFsTopBarV1 {',
    '    opacity: 0 !important;',
    '    transform: translateY(-14px) !important;',
    '    pointer-events: none !important;',
    '  }',
    '  html body.wbw-fullscreen-mode.ct-mfs-ui-idle #ctFsDock,',
    '  html[data-ct-fs="1"] body.wbw-fullscreen-mode.ct-mfs-ui-idle #ctFsDock {',
    '    opacity: 0 !important;',
    '    transform: translateY(14px) !important;',
    '    pointer-events: none !important;',
    '  }',

    '  /* Barre haute verre leger */',
    '  html body.wbw-fullscreen-mode #wbwFsTopBarV1 {',
    '    position: fixed !important;',
    '    top: calc(env(safe-area-inset-top) + 10px) !important;',
    '    left: 10px !important;',
    '    right: 10px !important;',
    '    bottom: auto !important;',
    '    margin: 0 auto !important;',
    '    max-width: 440px !important;',
    '    z-index: 100050 !important;',
    '    display: flex !important;',
    '    flex-wrap: nowrap !important;',
    '    align-items: center !important;',
    '    justify-content: space-between !important;',
    '    gap: 5px !important;',
    '    padding: 4px 6px !important;',
    '    border-radius: 999px !important;',
    '    background: rgba(4, 10, 22, 0.38) !important;',
    '    backdrop-filter: blur(20px) saturate(160%) !important;',
    '    -webkit-backdrop-filter: blur(20px) saturate(160%) !important;',
    '    border: 1px solid rgba(255, 255, 255, 0.09) !important;',
    '    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.38) !important;',
    '  }',
    '  html body.wbw-fullscreen-mode #wbwFsTopBarV1 .wbw-fs-scroll {',
    '    flex: 1 1 auto !important;',
    '    min-width: 0 !important;',
    '    max-width: none !important;',
    '    display: flex !important;',
    '    flex-wrap: nowrap !important;',
    '    align-items: center !important;',
    '    overflow-x: auto !important;',
    '    -webkit-overflow-scrolling: touch !important;',
    '    scrollbar-width: none !important;',
    '    gap: 5px !important;',
    '    padding-right: 10px !important;',
    '  }',
    '  html body.wbw-fullscreen-mode #wbwFsTopBarV1 .wbw-fs-scroll::-webkit-scrollbar { display: none !important; }',
    '  html body.wbw-fullscreen-mode #wbwFsTopBarV1 > .wbw-fs-group:last-child {',
    '    flex: 0 0 auto !important;',
    '    flex-wrap: nowrap !important;',
    '    gap: 5px !important;',
    '  }',
    '  html body.wbw-fullscreen-mode .wbw-fs-pill {',
    '    height: 28px !important;',
    '    padding: 0 10px !important;',
    '    font-size: 0.69rem !important;',
    '    font-weight: 700 !important;',
    '    line-height: 1 !important;',
    '    display: inline-flex !important;',
    '    align-items: center !important;',
    '    justify-content: center !important;',
    '    white-space: nowrap !important;',
    '    flex-shrink: 0 !important;',
    '    border-radius: 999px !important;',
    '    background: rgba(12, 22, 40, 0.56) !important;',
    '    color: rgba(241, 245, 249, 0.92) !important;',
    '    border: 1px solid rgba(56, 189, 248, 0.24) !important;',
    '    box-shadow: none !important;',
    '  }',
    '  html body.wbw-fullscreen-mode .wbw-fs-pill.active {',
    '    background: linear-gradient(135deg, #38bdf8, #0ea5e9) !important;',
    '    color: #021019 !important;',
    '    border-color: #7dd3fc !important;',
    '    box-shadow: 0 0 14px rgba(56, 189, 248, 0.38) !important;',
    '  }',
    '  html body.wbw-fullscreen-mode .wbw-fs-exit {',
    '    height: 28px !important;',
    '    min-width: 28px !important;',
    '    padding: 0 10px !important;',
    '    font-size: 0.69rem !important;',
    '    font-weight: 700 !important;',
    '    line-height: 1 !important;',
    '    display: inline-flex !important;',
    '    align-items: center !important;',
    '    justify-content: center !important;',
    '    white-space: nowrap !important;',
    '    flex-shrink: 0 !important;',
    '    border-radius: 999px !important;',
    '    background: rgba(255, 255, 255, 0.09) !important;',
    '    border: 1px solid rgba(255, 255, 255, 0.14) !important;',
    '    color: rgba(248, 250, 252, 0.94) !important;',
    '  }',

    '  /* Dock lecteur en bas : calibre pour que tous les boutons (dont EN) rentrent sans coupure */',
    '  html body.wbw-fullscreen-mode #ctFsDock,',
    '  html[data-ct-fs="1"] body #ctFsDock {',
    '    position: fixed !important;',
    '    top: auto !important;',
    '    bottom: calc(env(safe-area-inset-bottom) + 12px) !important;',
    '    left: 8px !important;',
    '    right: 8px !important;',
    '    margin: 0 auto !important;',
    '    width: auto !important;',
    '    max-width: 440px !important;',
    '    transform: none !important;',
    '    z-index: 100050 !important;',
    '    display: flex !important;',
    '    flex-wrap: nowrap !important;',
    '    align-items: center !important;',
    '    justify-content: space-between !important;',
    '    overflow-x: auto !important;',
    '    -webkit-overflow-scrolling: touch !important;',
    '    scrollbar-width: none !important;',
    '    gap: 3px !important;',
    '    padding: 4px 5px !important;',
    '    border-radius: 999px !important;',
    '    background: rgba(4, 10, 22, 0.42) !important;',
    '    backdrop-filter: blur(20px) saturate(160%) !important;',
    '    -webkit-backdrop-filter: blur(20px) saturate(160%) !important;',
    '    border: 1px solid rgba(255, 255, 255, 0.1) !important;',
    '    box-shadow: 0 10px 28px rgba(0, 0, 0, 0.42) !important;',
    '  }',
    '  html body.wbw-fullscreen-mode #ctFsDock::-webkit-scrollbar,',
    '  html[data-ct-fs="1"] body #ctFsDock::-webkit-scrollbar { display: none !important; }',
    '  html body.wbw-fullscreen-mode #ctFsDock > *,',
    '  html[data-ct-fs="1"] body #ctFsDock > * {',
    '    flex-shrink: 0 !important;',
    '    white-space: nowrap !important;',
    '    margin: 0 !important;',
    '  }',
    '  html body.wbw-fullscreen-mode #ctFsDock .ct-nav-btn,',
    '  html[data-ct-fs="1"] body #ctFsDock .ct-nav-btn,',
    '  html body.wbw-fullscreen-mode #ctFsDock .ct-replay-btn,',
    '  html[data-ct-fs="1"] body #ctFsDock .ct-replay-btn {',
    '    min-width: 26px !important;',
    '    width: 26px !important;',
    '    height: 26px !important;',
    '    padding: 0 !important;',
    '    border-radius: 999px !important;',
    '    background: rgba(255, 255, 255, 0.08) !important;',
    '    border: 1px solid rgba(255, 255, 255, 0.1) !important;',
    '  }',
    '  html body.wbw-fullscreen-mode #ctFsDock .ct-nav-lbl,',
    '  html[data-ct-fs="1"] body #ctFsDock .ct-nav-lbl { display: none !important; }',
    '  html body.wbw-fullscreen-mode #ctFsDock .ct-play-btn,',
    '  html[data-ct-fs="1"] body #ctFsDock .ct-play-btn {',
    '    height: 28px !important;',
    '    min-width: 0 !important;',
    '    padding: 0 10px !important;',
    '    border-radius: 999px !important;',
    '    font-size: 0.7rem !important;',
    '    font-weight: 700 !important;',
    '    box-shadow: 0 4px 14px rgba(234, 179, 8, 0.34) !important;',
    '  }',
    '  html body.wbw-fullscreen-mode #ctFsDock button:not(.ct-play-btn):not(.ct-replay-btn):not(.ct-nav-btn),',
    '  html body.wbw-fullscreen-mode #ctFsDock select {',
    '    height: 26px !important;',
    '    min-width: 0 !important;',
    '    padding: 0 7px !important;',
    '    font-size: 0.64rem !important;',
    '    font-weight: 600 !important;',
    '    border-radius: 999px !important;',
    '    background: rgba(255, 255, 255, 0.07) !important;',
    '    border: 1px solid rgba(255, 255, 255, 0.1) !important;',
    '    color: rgba(241, 245, 249, 0.92) !important;',
    '  }',

    '  /* Scene centrale cinema : profondeur PC et equilibre haut/bas */',
    '  html body.wbw-fullscreen-mode .verse-stage,',
    '  html body.wbw-fullscreen-mode #verseStage {',
    '    position: fixed !important;',
    '    inset: 0 !important;',
    '    width: 100vw !important;',
    '    height: 100dvh !important;',
    '    max-width: none !important;',
    '    margin: 0 !important;',
    '    padding: calc(env(safe-area-inset-top) + 64px) 22px calc(env(safe-area-inset-bottom) + 74px) 22px !important;',
    '    display: flex !important;',
    '    flex-direction: column !important;',
    '    justify-content: safe center !important;',
    '    align-items: center !important;',
    '    gap: 18px !important;',
    '    overflow-y: auto !important;',
    '    -webkit-overflow-scrolling: touch !important;',
    '    background: transparent !important;',
    '    border: none !important;',
    '    border-radius: 0 !important;',
    '    box-shadow: none !important;',
    '    backdrop-filter: none !important;',
    '    -webkit-backdrop-filter: none !important;',
    '    isolation: isolate !important;',
    '  }',
    '  html body.wbw-fullscreen-mode #verseStage::before {',
    '    content: "" !important;',
    '    position: fixed !important;',
    '    inset: 0 !important;',
    '    z-index: -1 !important;',
    '    pointer-events: none !important;',
    '    background:',
    '      radial-gradient(ellipse 92% 38% at 50% 48%, rgba(1, 5, 12, 0.36) 0%, rgba(1, 5, 12, 0) 76%),',
    '      radial-gradient(circle at 82% 82%, rgba(36, 128, 175, 0.18) 0%, rgba(130, 52, 118, 0.09) 42%, transparent 72%),',
    '      radial-gradient(circle at 18% 76%, rgba(14, 138, 126, 0.15) 0%, transparent 62%) !important;',
    '  }',

    '  /* Calligraphie arabe genereuse et nette comme sur PC */',
    '  html body.wbw-fullscreen-mode #arabicVerseEl {',
    '    font-size: clamp(2.3rem, 9.2vw, 3.25rem) !important;',
    '    line-height: 2.15 !important;',
    '    text-align: center !important;',
    '    width: 100% !important;',
    '    filter: drop-shadow(0 2px 18px rgba(0, 0, 0, 0.88)) !important;',
    '    -webkit-font-smoothing: antialiased !important;',
    '    text-rendering: optimizeLegibility !important;',
    '  }',
    '  html body.wbw-fullscreen-mode #wbwStageContainer {',
    '    width: 100% !important;',
    '    max-width: 96% !important;',
    '    justify-content: center !important;',
    '    row-gap: 24px !important;',
    '    column-gap: 14px !important;',
    '    padding: 6px 0 !important;',
    '  }',
    '  html body.wbw-fullscreen-mode .wbw-ar,',
    '  html body.wbw-fullscreen-mode .wbw-ar-v110,',
    '  html body.wbw-fullscreen-mode .wbw-arabic {',
    '    font-size: clamp(1.95rem, 7.8vw, 2.6rem) !important;',
    '    line-height: 1.75 !important;',
    '    margin-bottom: 4px !important;',
    '    filter: drop-shadow(0 2px 12px rgba(0, 0, 0, 0.88)) !important;',
    '    -webkit-font-smoothing: antialiased !important;',
    '  }',
    '  html body.wbw-fullscreen-mode .wbw-tr,',
    '  html body.wbw-fullscreen-mode .wbw-tr-v110,',
    '  html body.wbw-fullscreen-mode .wbw-trans {',
    '    font-size: clamp(0.75rem, 3.1vw, 0.9rem) !important;',
    '    line-height: 1.3 !important;',
    '    color: rgba(241, 245, 249, 0.92) !important;',
    '    text-shadow: 0 1px 10px rgba(0, 0, 0, 0.98) !important;',
    '  }',

    '  /* Traduction centree et equilibree sans mot orphelin */',
    '  html body.wbw-fullscreen-mode #frenchVerseEl,',
    '  html body.wbw-fullscreen-mode #frenchVerseEl *,',
    '  html body.wbw-fullscreen-mode .verse-translation,',
    '  html body.wbw-fullscreen-mode .verse-translation * {',
    '    text-align: center !important;',
    '    text-wrap: balance !important;',
    '  }',
    '  html body.wbw-fullscreen-mode #frenchVerseEl {',
    '    font-size: clamp(0.95rem, 3.9vw, 1.12rem) !important;',
    '    line-height: 1.65 !important;',
    '    width: 100% !important;',
    '    max-width: 88% !important;',
    '    margin: 2px auto 0 !important;',
    '    padding: 4px 6px !important;',
    '    color: rgba(248, 250, 252, 0.95) !important;',
    '    background: transparent !important;',
    '    backdrop-filter: none !important;',
    '    -webkit-backdrop-filter: none !important;',
    '    border: none !important;',
    '    box-shadow: none !important;',
    '    text-shadow: 0 2px 14px rgba(0, 0, 0, 0.98), 0 0 26px rgba(0, 0, 0, 0.9) !important;',
    '  }',
    '  html body.wbw-fullscreen-mode .tafsir-box {',
    '    width: 100% !important;',
    '    margin-top: 12px !important;',
    '    background: rgba(6, 11, 20, 0.74) !important;',
    '    backdrop-filter: blur(20px) !important;',
    '    -webkit-backdrop-filter: blur(20px) !important;',
    '    border: 1px solid rgba(56, 189, 248, 0.22) !important;',
    '    border-radius: 18px !important;',
    '  }',
    '}'
  ].join('\n');

  function isMobileFs() {
    return window.innerWidth <= 768 && document.body && document.body.classList.contains('wbw-fullscreen-mode');
  }
  function wantShowTafsir() {
    try { return sessionStorage.getItem(TAFSIR_KEY) === '1'; } catch (e) { return false; }
  }
  function setWantShowTafsir(val) {
    try { sessionStorage.setItem(TAFSIR_KEY, val ? '1' : '0'); } catch (e) {}
  }
  function findDockTafsirBtn() {
    var dock = document.getElementById('ctFsDock');
    if (!dock) return null;
    var btns = dock.querySelectorAll('button');
    for (var i = 0; i < btns.length; i++) {
      var txt = (btns[i].textContent || '').toLowerCase();
      if (txt.indexOf('tafsir') !== -1 || txt.indexOf('تفسير') !== -1) return btns[i];
    }
    return null;
  }
  function scheduleUiHide(ms) {
    clearTimeout(idleTimer);
    if (!isMobileFs()) return;
    idleTimer = setTimeout(function () {
      if (!isMobileFs()) return;
      var ae = document.activeElement;
      if (ae && (ae.tagName === 'SELECT' || ae.tagName === 'INPUT')) return;
      if (wantShowTafsir()) return;
      document.body.classList.add('ct-mfs-ui-idle');
    }, ms || 3200);
  }
  function wakeUi(ms) {
    if (!document.body) return;
    document.body.classList.remove('ct-mfs-ui-idle');
    scheduleUiHide(ms || 3500);
  }

  document.addEventListener('click', function (e) {
    if (!isMobileFs()) return;
    var t = e.target;
    if (!t || !t.closest) return;
    var dockBtn = t.closest('#ctFsDock button');
    if (dockBtn) {
      if (!isAutoClick) {
        var txt = (dockBtn.textContent || '').toLowerCase();
        if (txt.indexOf('tafsir') !== -1 || txt.indexOf('تفسير') !== -1) {
          var nextShow = !wantShowTafsir();
          setWantShowTafsir(nextShow);
          document.body.classList.toggle('ct-mfs-hide-tafsir', !nextShow);
        }
      }
      wakeUi(3800);
      return;
    }
    if (t.closest('#wbwFsTopBarV1') || t.closest('#ctFsDock') || t.closest('.tafsir-box') || t.closest('button, a, select, input')) {
      wakeUi(3800);
      return;
    }
    if (document.body.classList.contains('ct-mfs-ui-idle')) wakeUi(3500);
    else { clearTimeout(idleTimer); document.body.classList.add('ct-mfs-ui-idle'); }
  }, true);

  document.addEventListener('touchstart', function (e) {
    if (!isMobileFs()) return;
    if (e.target && e.target.closest && (e.target.closest('#wbwFsTopBarV1') || e.target.closest('#ctFsDock'))) wakeUi(3800);
  }, { passive: true });

  function syncMobileCinema() {
    var parent = document.body || document.head || document.documentElement;
    if (!parent) return;
    var st = document.getElementById(STYLE_ID);
    if (!st) {
      st = document.createElement('style');
      st.id = STYLE_ID;
      st.textContent = CSS;
      parent.appendChild(st);
    } else if (parent.lastElementChild !== st) {
      parent.appendChild(st);
    }

    if (!isMobileFs()) {
      document.body.classList.remove('ct-mfs-ui-idle', 'ct-mfs-hide-tafsir');
      clearTimeout(idleTimer);
      lastVerseSig = '';
      return;
    }

    var showTaf = wantShowTafsir();
    document.body.classList.toggle('ct-mfs-hide-tafsir', !showTaf);
    if (!showTaf) {
      var tBtn = findDockTafsirBtn();
      if (tBtn && /hide|masqu|ocult|ausblend|nascond|sembuny|скрыт|إخفاء/.test((tBtn.textContent || '').toLowerCase())) {
        isAutoClick = true;
        try { tBtn.click(); } catch (err) {}
        setTimeout(function () { isAutoClick = false; }, 60);
      }
    }

    var frEl = document.getElementById('frenchVerseEl');
    if (frEl) {
      frEl.style.setProperty('text-align', 'center', 'important');
      frEl.style.setProperty('text-wrap', 'balance', 'important');
    }

    var arEl = document.getElementById('arabicVerseEl');
    var curSig = location.pathname + location.search + '|' + (arEl ? arEl.textContent.slice(0, 20) : '');
    if (lastVerseSig !== curSig) {
      lastVerseSig = curSig;
      if (!document.body.classList.contains('ct-mfs-ui-idle')) scheduleUiHide(3200);
    }

    var stage = document.getElementById('verseStage');
    if (stage) {
      var nodes = stage.querySelectorAll('div, p, span, small, button');
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        if (n.getAttribute('data-ct-mfs-hide') === '1') continue;
        var txt = (n.textContent || '').trim().toLowerCase();
        if (!txt || txt.length > 200 || /[\u0600-\u06FF]/.test(txt)) continue;
        if (txt.indexOf('sens de lecture') !== -1 || txt.indexOf('reading order') !== -1 || txt.indexOf('cliquer pour inverser') !== -1 || txt.indexOf('click to reverse') !== -1) {
          n.setAttribute('data-ct-mfs-hide', '1');
        }
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', syncMobileCinema);
  else syncMobileCinema();
  setInterval(syncMobileCinema, 350);
})();

;(function(){if(window.__ctAdsConvInstalled)return;window.__ctAdsConvInstalled=true;window.dataLayer=window.dataLayer||[];if(typeof window.gtag!=='function'){window.gtag=function(){window.dataLayer.push(arguments);};}if(!document.querySelector('script[src*=AW-18634855302]')){var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id=AW-18634855302';(document.head||document.documentElement).appendChild(s);}window.gtag('js',new Date());window.gtag('config','AW-18634855302');var sent=false,origPlay=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(!sent&&!this.muted){sent=true;window.gtag('event','conversion',{'send_to':'AW-18634855302/B9tGCJD3uMwdEIan5bVF'});}return origPlay.apply(this,arguments);};})();