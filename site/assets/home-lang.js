(function codeClientV77() {
  var LANGUES_EXT_SUPPORTEES = { de: 27, it: 153, id: 33, ru: 45 };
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
      controlePositionHtml = '<select class="khatm-reciter-select" data-khatm-sel="pos" aria-label="Sourate de départ">' + optsHtml + '</select>';
    }

    var texteStatutFin = estTermine
      ? ('6236 / 6236 (100%) • ' + t.termine)
      : (versetsValides + ' / 6236 (' + pct + '%) • ~' + joursRestants + ' ' + t.jours);
    var _arSurahsV510 = ['','الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال','التوبة','يونس','هود','يوسف','الرعد','إبراهيم','الحجر','النحل','الإسراء','الكهف','مريم','طه','الأنبياء','الحج','المؤمنون','النور','الفرقان','الشعراء','النمل','القصص','العنكبوت','الروم','لقمان','السجدة','الأحزاب','سبأ','فاطر','يس','الصافات','ص','الزمر','غافر','فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف','محمد','الفتح','الحجرات','ق','الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد','المجادلة','الحشر','الممتحنة','الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم','الملك','القلم','الحاقة','المعارج','نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات','النبأ','النازعات','عبس','التكوير','الانفطار','المطففين','الانشقاق','البروج','الطارق','الأعلى','الغاشية','الفجر','البلد','الشمس','الليل','الضحى','الشرح','التين','العلق','القدر','البينة','الزلزلة','العاديات','القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر','الكافرون','النصر','المسد','الإخلاص','الفلق','الناس'];
    var _stripEmo = function(s){
      return String(s || '')
        .replace(/➔|->|→/g, '–')
        .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, '')
        .replace(/[\u2600-\u27BF\u2B00-\u2BFF\uFE0F]/g, '')
        .replace(/^[:\s\-–]+/, '')
        .trim();
    };
    var _cleanOrder = function(s){
      return _stripEmo(s)
        .replace(/^(Ordre|Order|Orden|Reihenfolge|Ordine|Urutan|Порядок)\s*[:：]\s*/i, '')
        .trim();
    };
    var _tLocales = {
      fr: { ordRev: 'Révélation', ordAsc: 'Croissant (1–114)', ordDesc: 'Décroissant (114–1)', jours: 'j. restants', termine: 'Khatm terminé !', objJour: 'Objectif du jour :', reprendre: 'Reprendre', validerEtape: 'Valider étape', reset: 'Réinitialiser' },
      en: { ordRev: 'Revelation', ordAsc: 'Ascending (1–114)', ordDesc: 'Descending (114–1)', jours: 'd. left', termine: 'Khatm Completed!', objJour: 'Daily goal:', reprendre: 'Resume', validerEtape: 'Validate step', reset: 'Reset' },
      es: { ordRev: 'Revelación', ordAsc: 'Ascendente (1–114)', ordDesc: 'Descendente (114–1)', jours: 'd. restantes', termine: '¡Khatm completado!', objJour: 'Objetivo del día :', reprendre: 'Reanudar', validerEtape: 'Validar etapa', reset: 'Reiniciar' },
      ar: { ordRev: 'ترتيب النزول', ordAsc: 'تصاعدي (1–114)', ordDesc: 'تنازلي (114–1)', jours: 'يوم متبقٍ', termine: 'تمّت الختمة!', objJour: 'هدف اليوم:', reprendre: 'متابعة القراءة', validerEtape: 'تأكيد الورد', reset: 'إعادة الضبط' },
      id: { ordRev: 'Urutan Turun', ordAsc: 'Menaik (1–114)', ordDesc: 'Menurun (114–1)', jours: 'hari lagi', termine: 'Khatam Selesai!', objJour: 'Target hari ini:', reprendre: 'Lanjutkan', validerEtape: 'Selesai hari ini', reset: 'Atur ulang' },
      de: { ordRev: 'Offenbarung', ordAsc: 'Aufsteigend (1–114)', ordDesc: 'Absteigend (114–1)', jours: 'T. übrig', termine: 'Khatm beendet!', objJour: 'Tagesziel:', reprendre: 'Fortsetzen', validerEtape: 'Schritt bestätigen', reset: 'Zurücksetzen' },
      it: { ordRev: 'Rivelazione', ordAsc: 'Crescente (1–114)', ordDesc: 'Decrescente (114–1)', jours: 'g. rimasti', termine: 'Khatm completato!', objJour: 'Obiettivo del giorno:', reprendre: 'Riprendi', validerEtape: 'Convalida tappa', reset: 'Reimposta' },
      ru: { ordRev: 'Ниспослание', ordAsc: 'По возрастанию (1–114)', ordDesc: 'По убыванию (114–1)', jours: 'дн. осталось', termine: 'Хатм завершён!', objJour: 'Цель дня:', reprendre: 'Продолжить', validerEtape: 'Засчитать этап', reset: 'Сброс' }
    };
    var _langKey = String(lang || 'fr').toLowerCase().slice(0, 2);
    var _loc = _tLocales[_langKey] || _tLocales.fr;
    var _pickT = function(key){
      if (_loc && _loc[key]) return _loc[key];
      return t && t[key] ? t[key] : '';
    };
    var _cleanOpts = function(hOpt){
      var res = String(hOpt || '')
        .replace(/➔|->/g, '–')
        .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, '')
        .replace(/[\u2600-\u27BF\u2B00-\u2BFF\uFE0F]/g, '')
        .replace(/>\s+/g, '>');
      if (_langKey === 'es') {
        res = res.replace(/\b1\s+Mois\b/g, '1 Mes').replace(/\b(\d+)\s+Mois\b/g, '$1 Meses').replace(/v\.?\/j\b/g, 'v./d');
      } else if (_langKey === 'id') {
        res = res.replace(/\b(\d+)\s+Mois\b/g, '$1 Bulan').replace(/v\.?\/j\b/g, 'ayat/hari');
      } else if (_langKey === 'de') {
        res = res.replace(/\b1\s+Mois\b/g, '1 Monat').replace(/\b(\d+)\s+Mois\b/g, '$1 Monate').replace(/v\.?\/j\b/g, 'V./Tag');
      } else if (_langKey === 'it') {
        res = res.replace(/\b1\s+Mois\b/g, '1 Mese').replace(/\b(\d+)\s+Mois\b/g, '$1 Mesi').replace(/v\.?\/j\b/g, 'v./g');
      } else if (_langKey === 'ru') {
        res = res.replace(/\b(\d+)\s+Mois\b/g, '$1 мес.').replace(/v\.?\/j\b/g, 'аят./д');
      } else if (_langKey === 'ar') {
        res = res
          .replace(/\b1\s+Mois\b/g, '1 شهر')
          .replace(/\b2\s+Mois\b/g, 'شهران')
          .replace(/\b(1[12])\s+Mois\b/g, '$1 شهراً')
          .replace(/\b(\d+)\s+Mois\b/g, '$1 أشهر')
          .replace(/v\.?\/j\b/g, 'آية/يوم')
          .replace(/>(\d{1,3})\.\s*[^<(]+?(\s*\([^)]+\))?</g, function(mAll, numStr, paren){
            var idx = parseInt(numStr, 10);
            var arN = _arSurahsV510[idx];
            return arN ? ('>' + idx + '. سورة ' + arN + (paren || '') + '<') : mAll;
          });
      }
      return res;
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
      fr: ['Mois', 'Mois'], en: ['Month', 'Months'], es: ['Mes', 'Meses'], ar: ['شهر', 'أشهر'],
      de: ['Monat', 'Monate'], it: ['Mese', 'Mesi'], id: ['Bulan', 'Bulan'], ru: ['Мес.', 'Мес.']
    };
    var _mPair = _monthMap[_langKey] || _monthMap.fr;
    var _planLbl = (_langKey === 'ar' ? _monthLabelAr(m) : (m + ' ' + (m === 1 ? _mPair[0] : _mPair[1]))) + ' · ' + _ordLbl;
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
    var _kickerTxt = _kickerMap[_langKey] || _kickerMap.fr;
    var _customTxt = _customMap[_langKey] || _customMap.fr;
    var _resumeClean = _stripEmo(_pickT('reprendre')).replace(/[:\s]+$/, '');
    var _validerClean = _stripEmo(_pickT('validerEtape'));
    var _objJourTxt = _pickT('objJour');
    var _joursTxt = _pickT('jours');
    var _termineTxt = _pickT('termine');
    var _resetTxt = _stripEmo(_pickT('reset')) || '↺';
    var _arrowChar = _langKey === 'ar' ? '←' : '→';
    var _cardDir = _langKey === 'ar' ? 'rtl' : 'ltr';
    var _surahActDisp = (_langKey === 'ar' && _arSurahsV510[posInfo.s]) ? ('سورة ' + _arSurahsV510[posInfo.s]) : nomSourateAct;
    var _surahCibleDisp = (_langKey === 'ar' && _arSurahsV510[cibleInfo.s]) ? ('سورة ' + _arSurahsV510[cibleInfo.s]) : nomSourateCible;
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
              '<span class="kv5-surah">' + _surahActDisp + '</span>' +
              '<span class="kv5-badge" dir="ltr">' + posInfo.s + ':' + posInfo.v + '</span>' +
            '</div>' +
            '<div class="kv5-goal">' + _objJourTxt + ' <strong>' + _surahCibleDisp + ' (<span dir="ltr">' + cibleInfo.s + ':' + cibleInfo.v + '</span>)</strong></div>' +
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
                '<select class="khatm-reciter-select" data-khatm-sel="months" aria-label="Durée du plan de lecture">' + _cleanOpts(construireOptionsMoisKhatmV2(lang, m)) + '</select>' +
                '<select class="khatm-reciter-select" data-khatm-sel="order" aria-label="Ordre de lecture des sourates">' +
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
  "de": {
    "1": "Al-Fatihah (Die Eröffnende)",
    "2": "Al-Baqarah (Die Kuh)",
    "3": "Al 'Imran (Die Sippe 'Imrans)",
    "4": "An-Nisa' (Die Frauen)",
    "5": "Al-Ma'idah (Der Tisch)",
    "6": "Al-An'am (Das Vieh)",
    "7": "Al-A'raf (Die Höhen)",
    "8": "Al-Anfal (Die Beute)",
    "9": "At-Tawbah (Die Reue)",
    "10": "Yunus (Jonas)",
    "11": "Hud",
    "12": "Yusuf (Josef)",
    "13": "Ar-Ra'd (Der Donner)",
    "14": "Ibrahim (Abraham)",
    "15": "Al-Hijr",
    "16": "An-Nahl (Die Biene)",
    "17": "Al-Isra' (Die Nachtreise)",
    "18": "Al-Kahf (Die Höhle)",
    "19": "Maryam (Maria)",
    "20": "Ta-Ha",
    "21": "Al-Anbiya' (Die Propheten)",
    "22": "Al-Hajj (Die Pilgerfahrt)",
    "23": "Al-Mu'minun (Die Gläubigen)",
    "24": "An-Nur (Das Licht)",
    "25": "Al-Furqan (Die Unterscheidung)",
    "26": "Ash-Shu'ara' (Die Dichter)",
    "27": "An-Naml (Die Ameisen)",
    "28": "Al-Qasas (Die Geschichten)",
    "29": "Al-'Ankabut (Die Spinne)",
    "30": "Ar-Rum (Die Römer)",
    "31": "Luqman",
    "32": "As-Sajdah (Die Niederwerfung)",
    "33": "Al-Ahzab (Die Gruppierungen)",
    "34": "Saba'",
    "35": "Fatir (Der Schöpfer)",
    "36": "Ya-Sin",
    "37": "As-Saffat (Die Gereihten)",
    "38": "Sad",
    "39": "Az-Zumar (Die Scharen)",
    "40": "Ghafir (Der Vergebende)",
    "41": "Fussilat (Ausführlich dargelegt)",
    "42": "Ash-Shura (Die Beratung)",
    "43": "Az-Zukhruf (Der Prunk)",
    "44": "Ad-Dukhan (Der Rauch)",
    "45": "Al-Jathiyah (Das Knien)",
    "46": "Al-Ahqaf (Die Dünen)",
    "47": "Muhammad",
    "48": "Al-Fath (Der Sieg)",
    "49": "Al-Hujurat (Die Gemächer)",
    "50": "Qaf",
    "51": "Adh-Dhariyat (Die Aufwirbelnden)",
    "52": "At-Tur (Der Berg)",
    "53": "An-Najm (Der Stern)",
    "54": "Al-Qamar (Der Mond)",
    "55": "Ar-Rahman (Der Allerbarmer)",
    "56": "Al-Waqi'ah (Das Ereignis)",
    "57": "Al-Hadid (Das Eisen)",
    "58": "Al-Mujadilah (Die Streitende)",
    "59": "Al-Hashr (Die Versammlung)",
    "60": "Al-Mumtahanah (Die Geprüfte)",
    "61": "As-Saff (Die Reihe)",
    "62": "Al-Jumu'ah (Der Freitag)",
    "63": "Al-Munafiqun (Die Heuchler)",
    "64": "At-Taghabun (Die Übervorteilung)",
    "65": "At-Talaq (Die Scheidung)",
    "66": "At-Tahrim (Das Verbot)",
    "67": "Al-Mulk (Die Herrschaft)",
    "68": "Al-Qalam (Das Schreibrohr)",
    "69": "Al-Haqqah (Die Fällige)",
    "70": "Al-Ma'arij (Die Aufstiegswege)",
    "71": "Nuh (Noah)",
    "72": "Al-Jinn (Die Dschinn)",
    "73": "Al-Muzzammil (Der Eingehüllte)",
    "74": "Al-Muddaththir (Der Bedeckte)",
    "75": "Al-Qiyamah (Die Auferstehung)",
    "76": "Al-Insan (Der Mensch)",
    "77": "Al-Mursalat (Die Gesandten)",
    "78": "An-Naba' (Die Kunde)",
    "79": "An-Nazi'at (Die Entreißenden)",
    "80": "'Abasa (Er runzelte die Stirn)",
    "81": "At-Takwir (Das Umschlingen)",
    "82": "Al-Infitar (Das Zerbrechen)",
    "83": "Al-Mutaffifin (Die Betrüger)",
    "84": "Al-Inshiqaq (Das Zerreißen)",
    "85": "Al-Buruj (Die Türme)",
    "86": "At-Tariq (Der Nachtstern)",
    "87": "Al-A'la (Der Höchste)",
    "88": "Al-Ghashiyah (Die Überdeckende)",
    "89": "Al-Fajr (Die Morgenröte)",
    "90": "Al-Balad (Die Stadt)",
    "91": "Ash-Shams (Die Sonne)",
    "92": "Al-Layl (Die Nacht)",
    "93": "Ad-Duha (Der Vormittag)",
    "94": "Ash-Sharh (Das Weiten)",
    "95": "At-Tin (Die Feige)",
    "96": "Al-'Alaq (Das Anhängsel)",
    "97": "Al-Qadr (Die Bestimmung)",
    "98": "Al-Bayyinah (Der klare Beweis)",
    "99": "Az-Zalzalah (Das Beben)",
    "100": "Al-'Adiyat (Die Rennenden)",
    "101": "Al-Qari'ah (Die Pochende)",
    "102": "At-Takathur (Die Vermehrung)",
    "103": "Al-'Asr (Die Zeit)",
    "104": "Al-Humazah (Der Stichler)",
    "105": "Al-Fil (Der Elefant)",
    "106": "Quraysh (Quraisch)",
    "107": "Al-Ma'un (Die Hilfeleistung)",
    "108": "Al-Kawthar (Die Fülle)",
    "109": "Al-Kafirun (Die Ungläubigen)",
    "110": "An-Nasr (Die Hilfe)",
    "111": "Al-Masad (Die Palmfasern)",
    "112": "Al-Ikhlas (Die Reinheit)",
    "113": "Al-Falaq (Das Morgenrot)",
    "114": "An-Nas (Die Menschen)"
  },
  "it": {
    "1": "Al-Fatihah (L'Aprente)",
    "2": "Al-Baqarah (La Giovenca)",
    "3": "Ali 'Imran (La Famiglia di Imran)",
    "4": "An-Nisa (Le Donne)",
    "5": "Al-Ma'idah (La Tavola Imbandita)",
    "6": "Al-An'am (Il bestiame)",
    "7": "Al-A'raf (Al-Arтf)",
    "8": "Al-Anfal (Il Bottino)",
    "9": "At-Tawbah (Il Pentimento o la Disapprovazione)",
    "10": "Yunus (Giona)",
    "11": "Hud (Hud)",
    "12": "Yusuf (Giuseppe)",
    "13": "Ar-Ra'd (Il Tuono)",
    "14": "Ibrahim (Abramo)",
    "15": "Al-Hijr",
    "16": "An-Nahl (Le Api)",
    "17": "Al-Isra (Il Viaggio Notturno)",
    "18": "Al-Kahf (La Caverna)",
    "19": "Maryam (Maria)",
    "20": "Taha (Ta-Ha)",
    "21": "Al-Anbya (I Profeti)",
    "22": "Al-Hajj (Il Pellegrinaggio)",
    "23": "Al-Mu'minun (I Credenti)",
    "24": "An-Nur (La Luce)",
    "25": "Al-Furqan (Il Discrimine)",
    "26": "Ash-Shu'ara (I Poeti)",
    "27": "An-Naml (Le Formiche)",
    "28": "Al-Qasas (Il Racconto)",
    "29": "Al-'Ankabut (Il Ragno)",
    "30": "Ar-Rum (I Romani)",
    "31": "Luqman (Luqman)",
    "32": "As-Sajdah (La Prosternazione)",
    "33": "Al-Ahzab (I Coalizzati)",
    "34": "Saba (Sabт)",
    "35": "Fatir (Colui Che dà origine)",
    "36": "Ya-Sin (Ya Sin)",
    "37": "As-Saffat (I Ranghi)",
    "38": "Sad (Sad)",
    "39": "Az-Zumar (I Gruppi)",
    "40": "Ghafir (Il Perdonatore)",
    "41": "Fussilat (Esposti chiaramente)",
    "42": "Ash-Shuraa (La Consultazione)",
    "43": "Az-Zukhruf (Gli Ornamenti d'Oro)",
    "44": "Ad-Dukhan (Il Fumo)",
    "45": "Al-Jathiyah (La Genuflessa)",
    "46": "Al-Ahqaf (Al-Ahqрf)",
    "47": "Muhammad",
    "48": "Al-Fath (La Vittoria)",
    "49": "Al-Hujurat (Le Stanze Intime)",
    "50": "Qaf (Qaf)",
    "51": "Adh-Dhariyat (Quelle che spargono)",
    "52": "At-Tur (Il Monte)",
    "53": "An-Najm (La Stella)",
    "54": "Al-Qamar (La Luna)",
    "55": "Ar-Rahman (Il Compassionevole)",
    "56": "Al-Waqi'ah (L'Evento)",
    "57": "Al-Hadid (Il Ferro)",
    "58": "Al-Mujadila (La Disputante)",
    "59": "Al-Hashr (L'Esodo)",
    "60": "Al-Mumtahanah (L'Esaminata)",
    "61": "As-Saf (I Ranghi Serrati)",
    "62": "Al-Jumu'ah (Il Venerdì)",
    "63": "Al-Munafiqun (Gli Ipocriti)",
    "64": "At-Taghabun (Il Reciproco Inganno)",
    "65": "At-Talaq (Il Divorzio)",
    "66": "At-Tahrim (L'Interdizione)",
    "67": "Al-Mulk (La Sovranità)",
    "68": "Al-Qalam (Il Calamo)",
    "69": "Al-Haqqah (L'Inevitabile)",
    "70": "Al-Ma'arij (Le Vie dell'Ascesa)",
    "71": "Nuh (Noè)",
    "72": "Al-Jinn (I Dèmoni)",
    "73": "Al-Muzzammil (L'avvolto)",
    "74": "Al-Muddaththir (L'Avvolto nel Mantello)",
    "75": "Al-Qiyamah (La Resurrezione)",
    "76": "Al-Insan (L'Uomo)",
    "77": "Al-Mursalat (Le Inviate)",
    "78": "An-Naba (L'Annuncio)",
    "79": "An-Nazi'at (Le Strappanti Violente)",
    "80": "'Abasa (Si Accigliò)",
    "81": "At-Takwir (L'Oscuramento)",
    "82": "Al-Infitar (Lo Squarciarsi)",
    "83": "Al-Mutaffifin (I Frodatori)",
    "84": "Al-Inshiqaq (La Fenditura)",
    "85": "Al-Buruj (Le Costellazioni)",
    "86": "At-Tariq (L'Astro Notturno)",
    "87": "Al-A'la (L'Altissimo)",
    "88": "Al-Ghashiyah (L'Avvolgente)",
    "89": "Al-Fajr (L'Alba)",
    "90": "Al-Balad (La Contrada)",
    "91": "Ash-Shams (Il Sole)",
    "92": "Al-Layl (La Notte)",
    "93": "Ad-Duhaa (La Luce del Mattino)",
    "94": "Ash-Sharh (L'Apertura)",
    "95": "At-Tin (Il Fico)",
    "96": "Al-'Alaq (L'Aderenza)",
    "97": "Al-Qadr (Il Destino)",
    "98": "Al-Bayyinah (La prova)",
    "99": "Az-Zalzalah (Il Terremoto)",
    "100": "Al-'Adiyat (Le Scalpitanti)",
    "101": "Al-Qari'ah (La Percotente)",
    "102": "At-Takathur (Il Rivaleggiare)",
    "103": "Al-'Asr (Il Tempo)",
    "104": "Al-Humazah (Il Diffamatore)",
    "105": "Al-Fil (L'Elefante)",
    "106": "Quraysh (I Coreisciti)",
    "107": "Al-Ma'un (L'Utensile)",
    "108": "Al-Kawthar (L'Abbondanza)",
    "109": "Al-Kafirun (Miscredenti)",
    "110": "An-Nasr (L'Ausilio)",
    "111": "Al-Masad (Le Fibre di Palma)",
    "112": "Al-Ikhlas (Il Puro Monoteismo)",
    "113": "Al-Falaq (L'Alba Nascente)",
    "114": "An-Nas (Gli Uomini)"
  },
  "id": {
    "1": "Al-Fatihah (Pembukaan)",
    "2": "Al-Baqarah (Sapi Betina)",
    "3": "Ali 'Imran (Keluarga Imran)",
    "4": "An-Nisa (Wanita)",
    "5": "Al-Ma'idah (Jamuan (Hidangan Makanan))",
    "6": "Al-An'am (Binatang Ternak)",
    "7": "Al-A'raf (Tempat-tempat Tinggi)",
    "8": "Al-Anfal (Rampasan Perang)",
    "9": "At-Tawbah (Pengampunan)",
    "10": "Yunus",
    "11": "Hud",
    "12": "Yusuf",
    "13": "Ar-Ra'd (Guruh (Petir))",
    "14": "Ibrahim",
    "15": "Al-Hijr (Bukit)",
    "16": "An-Nahl (Lebah Madu)",
    "17": "Al-Isra (Perjalanan Malam)",
    "18": "Al-Kahf (Para Penghuni Gua)",
    "19": "Maryam",
    "20": "Taha (Tha-Ha)",
    "21": "Al-Anbya (Para Nabi)",
    "22": "Al-Hajj (Haji)",
    "23": "Al-Mu'minun (Orang-orang Mukmin)",
    "24": "An-Nur (Cahaya)",
    "25": "Al-Furqan (Pembeda)",
    "26": "Ash-Shu'ara (Penyair)",
    "27": "An-Naml (Semut)",
    "28": "Al-Qasas (Kisah-kisah)",
    "29": "Al-'Ankabut (Laba-laba)",
    "30": "Ar-Rum (Bangsa Romawi)",
    "31": "Luqman",
    "32": "As-Sajdah (Sujud)",
    "33": "Al-Ahzab (Golongan yang Bersekutu)",
    "34": "Saba (Saba\\')",
    "35": "Fatir (Pencipta)",
    "36": "Ya-Sin (Yas Sin)",
    "37": "As-Saffat (Barisan-barisan)",
    "38": "Sad (Shad)",
    "39": "Az-Zumar (Para Rombongan)",
    "40": "Ghafir (Sang Maha Pengampun)",
    "41": "Fussilat (Yang Dijelaskan)",
    "42": "Ash-Shuraa (Musyawarah)",
    "43": "Az-Zukhruf (Perhiasan)",
    "44": "Ad-Dukhan (Kabut)",
    "45": "Al-Jathiyah (Yang Bertekuk Lutut)",
    "46": "Al-Ahqaf (Bukit-bukit Pasir)",
    "47": "Muhammad",
    "48": "Al-Fath (Kemenangan)",
    "49": "Al-Hujurat (Kamar-kamar)",
    "50": "Qaf",
    "51": "Adh-Dhariyat (Angin yang Menerbangkan)",
    "52": "At-Tur (Bukit)",
    "53": "An-Najm (Bintang)",
    "54": "Al-Qamar (Bulan)",
    "55": "Ar-Rahman (Yang Maha Pemurah)",
    "56": "Al-Waqi'ah (Hari Kiamat)",
    "57": "Al-Hadid (Besi)",
    "58": "Al-Mujadila (Wanita yang Menggugat)",
    "59": "Al-Hashr (Pengusiran)",
    "60": "Al-Mumtahanah (Wanita yang Diuji)",
    "61": "As-Saf (Barisan)",
    "62": "Al-Jumu'ah (Hari Jum\\'at)",
    "63": "Al-Munafiqun (Kaum Munafik)",
    "64": "At-Taghabun (Hari Dinampakkan Kesalahan)",
    "65": "At-Talaq (Perceraian)",
    "66": "At-Tahrim (Mengharamkan)",
    "67": "Al-Mulk (Kerajaan)",
    "68": "Al-Qalam (Pena)",
    "69": "Al-Haqqah (Kenyataan (Hari Kiamat))",
    "70": "Al-Ma'arij (Tempat yang Naik)",
    "71": "Nuh",
    "72": "Al-Jinn (Jin)",
    "73": "Al-Muzzammil (Orang yang Berselimut)",
    "74": "Al-Muddaththir (Orang yang Berkemul)",
    "75": "Al-Qiyamah (Hari Berbangkit)",
    "76": "Al-Insan (Manusia)",
    "77": "Al-Mursalat (Malaikat-malaikat yang Diutus)",
    "78": "An-Naba (Berita Besar)",
    "79": "An-Nazi'at (Malaikat yang Mencabut)",
    "80": "'Abasa (Ia Bermuka Masam)",
    "81": "At-Takwir (Menggulung)",
    "82": "Al-Infitar (Terbelah)",
    "83": "Al-Mutaffifin (Orang-orang Curang)",
    "84": "Al-Inshiqaq (Terbelah)",
    "85": "Al-Buruj (Gugusan Bintang)",
    "86": "At-Tariq (Yang Datang di Malam Hari)",
    "87": "Al-A'la (Yang Paling Tinggi)",
    "88": "Al-Ghashiyah (Hari Pembalasan)",
    "89": "Al-Fajr (Fajar)",
    "90": "Al-Balad (Negeri)",
    "91": "Ash-Shams (Matahari)",
    "92": "Al-Layl (Malam)",
    "93": "Ad-Duhaa (Waktu Dhuha)",
    "94": "Ash-Sharh (Melapangkan)",
    "95": "At-Tin (Buah Tin)",
    "96": "Al-'Alaq (Segumpal Darah)",
    "97": "Al-Qadr (Kemuliaan)",
    "98": "Al-Bayyinah (Pembuktian)",
    "99": "Az-Zalzalah (Kegoncangan)",
    "100": "Al-'Adiyat (Berlari Kencang)",
    "101": "Al-Qari'ah (Hari Kiamat)",
    "102": "At-Takathur (Bermegah-megahan)",
    "103": "Al-'Asr (Waktu Sore)",
    "104": "Al-Humazah (Pengumpat)",
    "105": "Al-Fil (Gajah)",
    "106": "Quraysh (Suku Quraisy)",
    "107": "Al-Ma'un (Barang yang Berguna)",
    "108": "Al-Kawthar (Nikmat Berlimpah)",
    "109": "Al-Kafirun (Orang-orang Kafir)",
    "110": "An-Nasr (Pertolongan)",
    "111": "Al-Masad (Gejolak Api (Sabut))",
    "112": "Al-Ikhlas (Ikhlash)",
    "113": "Al-Falaq (Waktu Shubuh)",
    "114": "An-Nas (Umat Manusia)"
  },
  "ru": {
    "1": "Al-Fatihah (Открывающая Коран)",
    "2": "Al-Baqarah (Корова)",
    "3": "Ali 'Imran (Семейство Имрана)",
    "4": "An-Nisa (Женщины)",
    "5": "Al-Ma'idah (Трапеза)",
    "6": "Al-An'am (Скот)",
    "7": "Al-A'raf (Ограды)",
    "8": "Al-Anfal (Трофеи)",
    "9": "At-Tawbah (Покаяние)",
    "10": "Yunus (Йунус)",
    "11": "Hud (Худ)",
    "12": "Yusuf (Йусуф)",
    "13": "Ar-Ra'd (Гром)",
    "14": "Ibrahim (Ибрахим)",
    "15": "Al-Hijr (Хиджр)",
    "16": "An-Nahl (Пчелы)",
    "17": "Al-Isra (Ночной перенос)",
    "18": "Al-Kahf (Пещера)",
    "19": "Maryam (Марьям)",
    "20": "Taha (Та Ха)",
    "21": "Al-Anbya (Пророки)",
    "22": "Al-Hajj (Паломничество)",
    "23": "Al-Mu'minun (Верующие)",
    "24": "An-Nur (Свет)",
    "25": "Al-Furqan (аль-Фуркан)",
    "26": "Ash-Shu'ara (Поэты)",
    "27": "An-Naml (Муравьи)",
    "28": "Al-Qasas (Рассказ)",
    "29": "Al-'Ankabut (Паук)",
    "30": "Ar-Rum (Римляне)",
    "31": "Luqman (Лукман)",
    "32": "As-Sajdah (Земной поклон)",
    "33": "Al-Ahzab (Союзники)",
    "34": "Saba (Сава)",
    "35": "Fatir (Творец)",
    "36": "Ya-Sin (Йа Син)",
    "37": "As-Saffat (Выстроившиеся в ряды)",
    "38": "Sad (Сод)",
    "39": "Az-Zumar (Толпы)",
    "40": "Ghafir (Прощающий)",
    "41": "Fussilat (Разъяснены)",
    "42": "Ash-Shuraa (Совет)",
    "43": "Az-Zukhruf (Украшения)",
    "44": "Ad-Dukhan (Дым)",
    "45": "Al-Jathiyah (Коленопреклоненные)",
    "46": "Al-Ahqaf (Барханы)",
    "47": "Muhammad (Мухаммад)",
    "48": "Al-Fath (Победа)",
    "49": "Al-Hujurat (Комнаты)",
    "50": "Qaf (Каф)",
    "51": "Adh-Dhariyat (Рассеивающие прах)",
    "52": "At-Tur (Гора)",
    "53": "An-Najm (Звезда)",
    "54": "Al-Qamar (Месяц)",
    "55": "Ar-Rahman (Милостивый)",
    "56": "Al-Waqi'ah (Событие)",
    "57": "Al-Hadid (Железо)",
    "58": "Al-Mujadila (Препирающаяся)",
    "59": "Al-Hashr (Сбор)",
    "60": "Al-Mumtahanah (Испытуемая)",
    "61": "As-Saf (Ряды)",
    "62": "Al-Jumu'ah (Собрание)",
    "63": "Al-Munafiqun (Лицемеры)",
    "64": "At-Taghabun (Взаимное обделение)",
    "65": "At-Talaq (Развод)",
    "66": "At-Tahrim (Запрещение)",
    "67": "Al-Mulk (Власть)",
    "68": "Al-Qalam (Письменная трость)",
    "69": "Al-Haqqah (Неминуемое)",
    "70": "Al-Ma'arij (Ступени)",
    "71": "Nuh (Нух)",
    "72": "Al-Jinn (Джинны)",
    "73": "Al-Muzzammil (Закутавшийся)",
    "74": "Al-Muddaththir (Завернувшийся)",
    "75": "Al-Qiyamah (Воскресение)",
    "76": "Al-Insan (Человек)",
    "77": "Al-Mursalat (Посылаемые)",
    "78": "An-Naba (Весть)",
    "79": "An-Nazi'at (Исторгающие)",
    "80": "'Abasa (Нахмурился)",
    "81": "At-Takwir (Скручивание)",
    "82": "Al-Infitar (Раскалывание)",
    "83": "Al-Mutaffifin (Обвешивающие)",
    "84": "Al-Inshiqaq (Разверзнется)",
    "85": "Al-Buruj (Созвездия Зодиака)",
    "86": "At-Tariq (Ночной путник)",
    "87": "Al-A'la (Всевышний)",
    "88": "Al-Ghashiyah (Покрывающее)",
    "89": "Al-Fajr (Заря)",
    "90": "Al-Balad (Город)",
    "91": "Ash-Shams (Солнце)",
    "92": "Al-Layl (Ночь)",
    "93": "Ad-Duhaa (Утро)",
    "94": "Ash-Sharh (Раскрытие)",
    "95": "At-Tin (Смоковница)",
    "96": "Al-'Alaq (Сгусток крови)",
    "97": "Al-Qadr (Предопределение)",
    "98": "Al-Bayyinah (Ясное знамение)",
    "99": "Az-Zalzalah (Сотрясение)",
    "100": "Al-'Adiyat (Скачущие)",
    "101": "Al-Qari'ah (Великое бедствие)",
    "102": "At-Takathur (Страсть к приумножению)",
    "103": "Al-'Asr (Предвечернее время)",
    "104": "Al-Humazah (Хулитель)",
    "105": "Al-Fil (Слон)",
    "106": "Quraysh (Курейшиты)",
    "107": "Al-Ma'un (Мелочь)",
    "108": "Al-Kawthar (Изобилие)",
    "109": "Al-Kafirun (Неверующие)",
    "110": "An-Nasr (Помощь)",
    "111": "Al-Masad (Пальмовые волокна)",
    "112": "Al-Ikhlas (Очищение веры)",
    "113": "Al-Falaq (Рассвет)",
    "114": "An-Nas (Люди)"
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

    var arEstActif = btnSaAr && btnSaAr.classList.contains("active");
    if (arEstActif && btnFr) {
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
      "2. ordre croissant (1 → 114)": "2. Aufsteigend (1 → 114)",
      "3. ordre décroissant (114 → 1)": "3. Absteigend (114 → 1)",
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
      "2. ordre croissant (1 → 114)": "2. Ordine crescente (1 → 114)",
      "3. ordre décroissant (114 → 1)": "3. Ordine decrescente (114 → 1)",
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
      "2. ordre croissant (1 → 114)": "2. Urutan naik (1 → 114)",
      "3. ordre décroissant (114 → 1)": "3. Urutan turun (114 → 1)",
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
      "2. ordre croissant (1 → 114)": "2. По возрастанию (1 → 114)",
      "3. ordre décroissant (114 → 1)": "3. По убыванию (114 → 1)",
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
      if (pEl.closest(".wbw-card-unit") || pEl.id === "wbwSensLectureBanner" || pEl.closest(".notranslate") || pEl.closest("#khatmPlannerWidgetV77")) continue;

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
    if (!obtenirCleVerset()) return;
    var tousBtns = document.querySelectorAll("button, .btn, span[role='button']");
    var btnSuivi = null;
    var btnTajwid = null;
    for (var i = 0; i < tousBtns.length; i++) {
      var b = tousBtns[i];
      var t = (b.textContent || "").trim();
      if (t.indexOf("Suivi") !== -1 || t.indexOf("Follow") !== -1 || t.indexOf("Seguimiento") !== -1 || t.indexOf("Verfolgung") !== -1 || t.indexOf("Seguito") !== -1 || t.indexOf("Ikuti") !== -1 || t.indexOf("Слежение") !== -1 || t.indexOf("تتبع") !== -1) {
        btnSuivi = b;
      } else if (t.indexOf("Tajw") !== -1 || t.indexOf("تجويد") !== -1) {
        btnTajwid = b;
      }
    }

    var mapLabelsSuivi = { de: "✨ Verfolgung", it: "✨ Seguito", id: "✨ Ikuti Bacaan", ru: "✨ Слежение" };
    var labelSuivi = mapLabelsSuivi[langExtActive] || "✨ Suivi";

    if (btnSuivi) {
      btnSuivi.style.setProperty("display", "inline-flex", "important");
      btnSuivi.style.setProperty("visibility", "visible", "important");
      btnSuivi.style.setProperty("opacity", "1", "important");
      if (btnSuivi.id === "btnSuiviUniverselV77" && btnSuivi.textContent !== labelSuivi) {
        btnSuivi.textContent = labelSuivi;
      }
      if (suiviEstActif) {
        btnSuivi.style.setProperty("background", "linear-gradient(135deg, #0ea5e9, #38bdf8)", "important");
        btnSuivi.style.setProperty("color", "#ffffff", "important");
      } else {
        btnSuivi.style.removeProperty("background");
      }
    } else if (btnTajwid && btnTajwid.parentElement && !document.getElementById("btnSuiviUniverselV77")) {
      var nv = document.createElement("button");
      nv.id = "btnSuiviUniverselV77";
      nv.type = "button";
      nv.className = btnTajwid.className;
      nv.textContent = labelSuivi;
      nv.style.setProperty("background", "linear-gradient(135deg, #0ea5e9, #38bdf8)", "important");
      nv.style.setProperty("color", "#ffffff", "important");
      nv.style.setProperty("margin-left", "6px", "important");
      btnTajwid.parentElement.insertBefore(nv, btnTajwid.nextSibling);
    }
  }

  var astresDejaVerrouilles = false;
  function reparerSoleilEtLuneEnOrbite() {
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

    var tous = document.querySelectorAll("p, div, span, small, footer");
    for (var i = 0; i < tous.length; i++) {
      var el = tous[i];
      if (el.children.length > 0) continue;
      var txt = (el.textContent || "").trim();
      if (!txt) continue;

      if (
        txt.indexOf("Traduction originale de Muhammad Hamidullah") !== -1 ||
        txt.indexOf("Translation by Saheeh International") !== -1 ||
        txt.indexOf("Traducción de Abdel Ghani Melara") !== -1 ||
        txt.indexOf("Traducción de Sheikh Isa García") !== -1 ||
        txt.indexOf("Deutsche Übersetzung von Frank Bubenheim") !== -1 ||
        txt.indexOf("Traduzione italiana di Hamza Roberto Piccardo") !== -1 ||
        txt.indexOf("Terjemahan Kementerian Agama RI") !== -1 ||
        txt.indexOf("Смысловой перевод Эльмира Кулиева") !== -1 ||
        txt.indexOf("النص القرآني بالرسم العثماني") !== -1
      ) {
        if (el.textContent !== textesBas[lang]) {
          el.textContent = textesBas[lang];
          el.style.setProperty("direction", lang === "ar" ? "rtl" : "ltr", "important");
        }
      }

      if (
        txt.indexOf("Traduction Muhammad Hamidullah") !== -1 ||
        txt.indexOf("Saheeh International & Exegesis") !== -1 ||
        txt.indexOf("Traducción Abdel Ghani Melara") !== -1 ||
        txt.indexOf("Traducción Sheikh Isa García") !== -1 ||
        txt.indexOf("Übersetzung Bubenheim & Elyas") !== -1 ||
        txt.indexOf("Traduzione Hamza Roberto Piccardo") !== -1 ||
        txt.indexOf("Terjemahan Kemenag RI") !== -1 ||
        txt.indexOf("Перевод Э. Кулиева") !== -1 ||
        txt.indexOf("التفسير المختصر وتفسير ابن كثير") !== -1
      ) {
        var parts = txt.split("•");
        if (parts.length >= 2) {
          var lieu = parts[0].trim();
          var nv = lieu + " • " + textesHaut[lang];
          if (el.textContent !== nv) el.textContent = nv;
        }
      }
    }
  }

  var DICO_MULTILINGUE = {
    fr: {
      "الم": "Alif, Lam, Mim", "ن": "Nun", "ق": "Qaf", "ص": "Sad", "يس": "Ya-Sin", "طه": "Ta-Ha",
      "ذلك": "Ce (C'est)", "الكتاب": "le Livre", "لا": "ne...pas / point de", "ريب": "doute", "فيه": "en lui", "هدى": "un guide", "للمتقين": "pour les pieux",
      "ختم": "a scellé", "الله": "Allah", "على": "sur", "قلوبهم": "leurs cœurs", "وعلى": "et sur", "سمعهم": "leur ouïe", "وأبصارهم": "et sur leurs regards", "أبصارهم": "leurs regards", "غشاوة": "un voile", "غشوة": "un voile", "ولهم": "et pour eux", "عذاب": "un châtiment", "عظيم": "immense",
      "والقلم": "Par la plume", "يسطرون": "ils écrivent !", "ما": "Tu n'es pas", "أنت": "toi", "بنعمة": "par la grâce de", "ربك": "ton Seigneur", "بمجنون": "un possédé"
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
    var sauv = localStorage.getItem("cache_wbw_exact_v65") || localStorage.getItem("cache_wbw_exact_v64");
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
          try { localStorage.setItem("cache_wbw_exact_v65", JSON.stringify(cacheVersetMotsExact)); } catch (e) {}
          appliquerVraiMotAMotSurDOM();
          return;
        }

        var aTraduireIdx = [];
        var aTraduireTextes = [];
        for (var j = 0; j < motsQdc.length; j++) {
          var cert2 = chercherDansDicoCertifie(motsQdc[j].ar, lang);
          if (cert2) {
            motsQdc[j].tr = cert2;
          } else {
            var propreEn = motsQdc[j].en.replace(/[\(\)\[\]]/g, "").trim();
            aTraduireIdx.push(j);
            aTraduireTextes.push(propreEn || motsQdc[j].ar);
          }
        }

        if (aTraduireTextes.length === 0) {
          cacheVersetMotsExact[cleCache] = motsQdc;
          try { localStorage.setItem("cache_wbw_exact_v65", JSON.stringify(cacheVersetMotsExact)); } catch (e) {}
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
            try { localStorage.setItem("cache_wbw_exact_v65", JSON.stringify(cacheVersetMotsExact)); } catch (e) {}
            appliquerVraiMotAMotSurDOM();
          });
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

  function appliquerVraiMotAMotSurDOM() { setTimeout(function(){ if(window.__appliquerRubanColleWBW) window.__appliquerRubanColleWBW(); }, 0); 
    window.__obtenirCartesWBWOrig = obtenirCartesMotAMotVisibles; window.__obtenirCleVersetWBW = typeof obtenirCleVerset === "function" ? obtenirCleVerset : null; window.__rafraichirDomMotAMotOrig = typeof appliquerVraiMotAMotSurDOM === "function" ? appliquerVraiMotAMotSurDOM : null; var cartes = obtenirCartesMotAMotVisibles();
    var oldBanner = document.getElementById("wbwSensLectureBanner");
    if (cartes.length === 0) {
      if (oldBanner) oldBanner.style.display = "none";
      return;
    }

    var lang = obtenirLangueActive();
    var vk = obtenirCleVerset();
    var cleCache = vk + "_" + lang;

    if (!cacheVersetMotsExact[cleCache]) chargerVraiMotAMotVerset(vk, lang);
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

      if (tradFinale && !elTr.dataset.wbwTrOk && elTr.textContent !== tradFinale) elTr.textContent = tradFinale;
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
    var root = document.documentElement;
    var arRem = (2.15 * wbwScale).toFixed(2) + "rem";
    var trRem = (0.92 * Math.pow(wbwScale, 0.82)).toFixed(2) + "rem";
    var padV = Math.round(14 * Math.pow(wbwScale, 0.75)) + "px";
    var padH = Math.round(18 * Math.pow(wbwScale, 0.78)) + "px";
    var minW = Math.round(92 * wbwScale) + "px";
    root.style.setProperty("--wbw-ar-size", arRem);
    root.style.setProperty("--wbw-tr-size", trRem);
    root.style.setProperty("--wbw-pad-v", padV);
    root.style.setProperty("--wbw-pad-h", padH);
    root.style.setProperty("--wbw-min-w", minW);
  }

  var MAP_NOMS_VERS_QDC = {
    dosari: [174, 168], dossari: [174, 168], yasser: [174, 168],
    afasy: [7], alafasy: [7], mishary: [7],
    sudais: [3], soudais: [3],
    shuraim: [10, 4], shuraym: [10, 4],
    hussary: [6], husary: [6],
    abdulbaset: [2, 1], abdulbasit: [2, 1],
    minshawi: [9]
  };

  var cacheTimingVerset = {};
  var requetesEnCours = {};
  window.__lecteurAudioActuel = null;
  var rafId = null;
  var energiesMots = [];
  var bleusMots = [];
  var dernierVersetSuivi = "";

  function obtenirCleRecitateurSelectionne() {
    var selects = document.querySelectorAll("select");
    for (var i = 0; i < selects.length; i++) {
      var s = selects[i];
      if (s.classList.contains("khatm-reciter-select")) continue;
      if (s.options && s.selectedIndex >= 0) {
        var txt = ((s.value || "") + " " + (s.options[s.selectedIndex].textContent || "")).toLowerCase();
        if (txt.indexOf("verset") === -1 && txt.indexOf("verse") === -1 && txt.indexOf("aleya") === -1 && txt.indexOf("vers ") === -1 && txt.indexOf("ayat") === -1 && txt.indexOf("аят") === -1) {
          for (var k in MAP_NOMS_VERS_QDC) {
            if (txt.indexOf(k) !== -1) return k;
          }
        }
      }
    }
    return "dosari";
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
                var span = maxMs - minMs;
                cacheTimingVerset[cleRec + "_" + vt.verse_key] = valides.map(function (v) {
                  return { wordIndex: v.wordIndex, rStart: (v.t1 - minMs) / span, rEnd: (v.t2 - minMs) / span };
                });
              }
            }
          }
        }
      })
      .catch(function () {}).finally(function () { delete requetesEnCours[cleChap]; }); }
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

  function reinitialiserMotsEnBlancTamise() { window.__wbwResetDemande = true; window.__wbwEnergies = []; window.__wbwBleus = []; window.__wbwActiveFloat = -1; window.__wbwIdxEntier = -1; window.__wbwLectureActive = false; window.__wbwIdxEntier = -1; 
    energiesMots = [];
    bleusMots = [];
    var cibleObj = obtenirElementsMotsAAnimer();
    var items = cibleObj.items;
    var estCartes = cibleObj.type === "cartes";
    for (var i = 0; i < items.length; i++) {
      var el = items[i];
      el.style.setProperty("transform", "translate3d(0, 0px, 0) scale(1)", "important");
      el.style.setProperty("filter", "none", "important");
      if (estCartes) { if (window.__wbwBypassOrigCartes) continue;
        el.style.setProperty("opacity", "0.82", "important");
        el.style.setProperty("border-color", "rgba(255, 255, 255, 0.15)", "important");
        el.style.setProperty("box-shadow", "none", "important");
      } else {
        el.style.setProperty("opacity", "0.78", "important");
        el.style.setProperty("color", "rgba(255, 255, 255, 0.78)", "important");
        el.style.setProperty("text-shadow", "0 0 8px rgba(255, 255, 255, 0.14)", "important");
      }
    }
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
      if (self.currentTime < 0.25) {
        reinitialiserMotsEnBlancTamise();
      }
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

      for (var i = 0; i < items.length; i++) { items[i].classList.remove("active", "speaking", "current"); }

      if (activeIndexFloat === -1 && aud && aud.duration > 0.2 && aud.currentTime > 0.02) {
        var cleRec = obtenirCleRecitateurSelectionne();
        var vk = obtenirCleVerset();
        var t = aud.currentTime;
        var d = aud.duration;
        var debutVoix = Math.min(0.18, d * 0.04);
        var finVoix = Math.max(debutVoix + 0.25, d - Math.min(0.35, d * 0.07));
        var ratioVoix = Math.max(0, Math.min(0.999, (t - debutVoix) / (finVoix - debutVoix)));

        var segsNorm = cacheTimingVerset[cleRec + "_" + vk];
        if (segsNorm && segsNorm.length > 0) {
          for (var s = 0; s < segsNorm.length; s++) {
            var sg = segsNorm[s];
            if (ratioVoix >= sg.rStart && ratioVoix <= sg.rEnd) {
              var progInterne = sg.rEnd > sg.rStart ? (ratioVoix - sg.rStart) / (sg.rEnd - sg.rStart) : 0.5;
              activeIndexFloat = sg.wordIndex + progInterne * 0.35;
              break;
            }
          }
        }
        if (activeIndexFloat === -1) { if (segsNorm && segsNorm.length > 0) { if (ratioVoix <= segsNorm[0].rStart) { activeIndexFloat = 0; } else { for (var sGap = segsNorm.length - 1; sGap >= 0; sGap--) { if (ratioVoix >= segsNorm[sGap].rStart) { activeIndexFloat = segsNorm[sGap].wordIndex; break; } } if (activeIndexFloat === -1) activeIndexFloat = 0; } } else { activeIndexFloat = ratioVoix * items.length; } }
      } else if (aud && aud.ended) {
        activeIndexFloat = items.length;
      }

      var idxEntier = Math.floor(activeIndexFloat); var lectureEnCours = activeIndexFloat >= 0; window.__wbwLectureActive = Boolean(suiviEstActif && lectureEnCours); window.__wbwActiveFloat = activeIndexFloat; window.__wbwIdxEntier = idxEntier; window.__wbwEnergies = energiesMots; window.__wbwBleus = bleusMots; if (window.__appliquerRubanColleWBW) window.__appliquerRubanColleWBW(performance.now());

      for (var m = 0; m < items.length; m++) {
        var el = items[m];

        var cibleElevation = lectureEnCours && m === idxEntier ? 1.0 : 0.0;
        energiesMots[m] += (cibleElevation - energiesMots[m]) * 0.22;
        if (energiesMots[m] < 0.002) energiesMots[m] = 0;
        if (energiesMots[m] > 0.998) energiesMots[m] = 1;

        var cibleBleu = lectureEnCours && m <= idxEntier ? 1.0 : bleusMots[m];
        bleusMots[m] += (cibleBleu - bleusMots[m]) * 0.18;
        if (bleusMots[m] < 0.002) bleusMots[m] = 0;
        if (bleusMots[m] > 0.998) bleusMots[m] = 1;

        var e = courbeAfterEffects(energiesMots[m]);
        var b = courbeAfterEffects(bleusMots[m]);

        var yPx = (-7.5 * e).toFixed(2); var sc = (1.0 + 0.12 * e).toFixed(3); if (estCartes && window.__wbwBypassOrigCartes) continue; var __ak = (lectureEnCours ? "1:" : "0:") + e.toFixed(2) + ":" + b.toFixed(2); if (el.__lastAk === __ak) continue; el.__lastAk = __ak; if (estCartes) { if (window.__wbwBypassOrigCartes) continue;
          var opCarte = (0.82 + 0.18 * b).toFixed(2);
          el.style.setProperty("opacity", opCarte, "important");
          el.style.setProperty("transform", "translate3d(0, " + yPx + "px, 0) scale(" + (1.0 + 0.08 * e).toFixed(3) + ")", "important");
          if (b > 0.02) {
            el.style.setProperty("border-color", "rgba(56, 189, 248, " + (0.45 * b + 0.55 * e).toFixed(2) + ")", "important");
            el.style.setProperty("box-shadow", "0 " + (6 * b + 6 * e).toFixed(1) + "px " + (18 * b + 14 * e).toFixed(1) + "px rgba(56, 189, 248, " + (0.35 * b + 0.35 * e).toFixed(2) + "), inset 0 0 " + (12 * b).toFixed(1) + "px rgba(56, 189, 248, " + (0.18 * b).toFixed(2) + ")", "important");
          } else {
            el.style.setProperty("border-color", "rgba(255, 255, 255, 0.15)", "important");
            el.style.setProperty("box-shadow", "none", "important");
          }
        } else {
          el.style.setProperty("background", "transparent", "important");
          el.style.setProperty("border", "none", "important");
          el.style.setProperty("filter", "none", "important");
          el.style.setProperty("transform", "translate3d(0, " + yPx + "px, 0) scale(" + sc + ")", "important");

          if (b < 0.03) {
            el.style.setProperty("opacity", "0.78", "important");
            el.style.setProperty("color", "rgba(255, 255, 255, 0.78)", "important");
            el.style.setProperty("text-shadow", "0 0 8px rgba(255, 255, 255, 0.14)", "important");
          } else {
            var opMot = (0.78 + 0.22 * b).toFixed(2);
            el.style.setProperty("opacity", opMot, "important");
            el.style.setProperty("color", "#ffffff", "important");
            var alphaBleu1 = (0.88 * b + 0.12 * e).toFixed(2);
            var alphaBleu2 = (0.68 * b + 0.32 * e).toFixed(2);
            var rayon1 = (15 + 9 * e).toFixed(1);
            var rayon2 = (30 + 18 * e).toFixed(1);
            el.style.setProperty(
              "text-shadow",
              "0 0 10px rgba(255, 255, 255, 0.98), 0 0 " + rayon1 + "px rgba(56, 189, 248, " + alphaBleu1 + "), 0 0 " + rayon2 + "px rgba(14, 165, 233, " + alphaBleu2 + ")",
              "important"
            );
          }
        }
      }
    }

    var animEnCours = false;
    for (var z = 0; z < energiesMots.length; z++) {
      if (energiesMots[z] > 0.005 || (bleusMots[z] > 0.005 && bleusMots[z] < 0.995)) {
        animEnCours = true;
        break;
      }
    }

    if ((aud && !aud.paused) || animEnCours) {
      rafId = requestAnimationFrame(etapeSuiviAudioAfterEffects);
    } else {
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
      if (t === "A+" || t === "A +") {
        wbwScale = Math.min(2.5, +(wbwScale + 0.16).toFixed(2));
      } else if (t === "A-" || t === "A -" || t === "A−") {
        wbwScale = Math.max(0.68, +(wbwScale - 0.16).toFixed(2));
      } else if (t.indexOf("Rejouer") !== -1 || t.indexOf("Replay") !== -1 || t.indexOf("Repetir") !== -1 || t.indexOf("Wiederholen") !== -1 || t.indexOf("Riascolta") !== -1 || t.indexOf("Ulangi") !== -1 || t.indexOf("Повторить") !== -1) {
        reinitialiserMotsEnBlancTamise();
      } else if (t.indexOf("Suivi") !== -1 || t.indexOf("Follow") !== -1 || t.indexOf("Seguimiento") !== -1 || t.indexOf("Verfolgung") !== -1 || t.indexOf("Seguito") !== -1 || t.indexOf("Ikuti") !== -1 || t.indexOf("Слежение") !== -1 || t.indexOf("تتبع") !== -1) {
        suiviEstActif = !suiviEstActif;
        lancerBoucleSuivi();
      } else if (t.indexOf("Suivant") !== -1 || t.indexOf("Next") !== -1 || t.indexOf("Siguiente") !== -1 || t.indexOf("Weiter") !== -1 || t.indexOf("Successivo") !== -1 || t.indexOf("Berikutnya") !== -1 || t.indexOf("Далее") !== -1) {
        var vkNow = obtenirCleVerset();
        if (vkNow) {
          var pNow = vkNow.split(":");
          var sNow = Number(pNow[0]);
          var vNow = Number(pNow[1]);
          if (sNow && vNow && vNow >= NB_VERSETS_PAR_SOURATE[sNow]) {
            var sNext = obtenirSourateSuivanteSelonOrdre(etatKhatm.order, sNow);
            var langCurr = obtenirLangueActive();
            var sfxL = langCurr !== "fr" ? ("&lang=" + langCurr) : "";
            if (sNext) {
              etatKhatm.idxByOrder[etatKhatm.order] = convertirSourateVersetVersIndexGlobal(etatKhatm.order, sNext, 1);
              sauvegarderEtatKhatm();
              window.location.href = "sourate-" + sNext + "-verset-1?khatm_verse=1" + sfxL;
              return;
            }
          }
        }
      }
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