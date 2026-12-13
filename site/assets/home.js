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
})();;

const sourates = [{"id":1,"nom":"Al-Fatihah","nomFr":"L'ouverture","nomEn":"The Opener","nomEs":"La Apertura","nomAr":"الفاتحة","versets":7,"ordreRev":5,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":2,"nom":"Al-Baqarah","nomFr":"La vache","nomEn":"The Cow","nomEs":"La Vaca","nomAr":"البقرة","versets":286,"ordreRev":87,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":3,"nom":"Ali 'Imran","nomFr":"La famille d'Imran","nomEn":"Family of Imran","nomEs":"La Familia de Imrán","nomAr":"آل عمران","versets":200,"ordreRev":89,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":4,"nom":"An-Nisa","nomFr":"Les femmes","nomEn":"The Women","nomEs":"Las Mujeres","nomAr":"النساء","versets":176,"ordreRev":92,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":5,"nom":"Al-Ma'idah","nomFr":"La table servie","nomEn":"The Table Spread","nomEs":"La Mesa Servida","nomAr":"المائدة","versets":120,"ordreRev":112,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":6,"nom":"Al-An'am","nomFr":"Les bestiaux","nomEn":"The Cattle","nomEs":"Los Rebaños","nomAr":"الأنعام","versets":165,"ordreRev":55,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":7,"nom":"Al-A'raf","nomFr":"Al-A'raf","nomEn":"The Heights","nomEs":"Los Lugares Elevados","nomAr":"الأعراف","versets":206,"ordreRev":39,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":8,"nom":"Al-Anfal","nomFr":"Le butin","nomEn":"The Spoils of War","nomEs":"El Botín","nomAr":"الأنفال","versets":75,"ordreRev":88,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":9,"nom":"At-Tawbah","nomFr":"Le repentir","nomEn":"The Repentance","nomEs":"El Arrepentimiento","nomAr":"التوبة","versets":129,"ordreRev":113,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":10,"nom":"Yunus","nomFr":"Jonas","nomEn":"Jonah","nomEs":"Jonás","nomAr":"يونس","versets":109,"ordreRev":51,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":true,"miracleVerset":92},{"id":11,"nom":"Hud","nomFr":"Houd","nomEn":"Hud","nomEs":"Hud","nomAr":"هود","versets":123,"ordreRev":52,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":12,"nom":"Yusuf","nomFr":"Joseph","nomEn":"Joseph","nomEs":"José","nomAr":"يوسف","versets":111,"ordreRev":53,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":13,"nom":"Ar-Ra'd","nomFr":"Le tonnerre","nomEn":"The Thunder","nomEs":"El Trueno","nomAr":"الرعد","versets":43,"ordreRev":96,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":14,"nom":"Ibrahim","nomFr":"Abraham","nomEn":"Abraham","nomEs":"Abraham","nomAr":"ابراهيم","versets":52,"ordreRev":72,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":15,"nom":"Al-Hijr","nomFr":"Al-Hijr","nomEn":"The Rocky Tract","nomEs":"Al-Hiyr","nomAr":"الحجر","versets":99,"ordreRev":54,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":16,"nom":"An-Nahl","nomFr":"Les abeilles","nomEn":"The Bee","nomEs":"Las Abejas","nomAr":"النحل","versets":128,"ordreRev":70,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":17,"nom":"Al-Isra","nomFr":"Le voyage nocturne","nomEn":"The Night Journey","nomEs":"El Viaje Nocturno","nomAr":"الإسراء","versets":111,"ordreRev":50,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":18,"nom":"Al-Kahf","nomFr":"La caverne","nomEn":"The Cave","nomEs":"La Caverna","nomAr":"الكهف","versets":110,"ordreRev":69,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":19,"nom":"Maryam","nomFr":"Marie","nomEn":"Mary","nomEs":"María","nomAr":"مريم","versets":98,"ordreRev":44,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":20,"nom":"Taha","nomFr":"Ta-Ha","nomEn":"Ta-Ha","nomEs":"Ta-Ha","nomAr":"طه","versets":135,"ordreRev":45,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":21,"nom":"Al-Anbya","nomFr":"Les prophètes","nomEn":"The Prophets","nomEs":"Los Profetas","nomAr":"الأنبياء","versets":112,"ordreRev":73,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":22,"nom":"Al-Hajj","nomFr":"Le pèlerinage","nomEn":"The Pilgrimage","nomEs":"La Peregrinación","nomAr":"الحج","versets":78,"ordreRev":103,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":23,"nom":"Al-Mu'minun","nomFr":"Les croyants","nomEn":"The Believers","nomEs":"Los Creyentes","nomAr":"المؤمنون","versets":118,"ordreRev":74,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":true,"miracleVerset":14},{"id":24,"nom":"An-Nur","nomFr":"La lumière","nomEn":"The Light","nomEs":"La Luz","nomAr":"النور","versets":64,"ordreRev":102,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":25,"nom":"Al-Furqan","nomFr":"Le discernement","nomEn":"The Criterion","nomEs":"El Criterio","nomAr":"الفرقان","versets":77,"ordreRev":42,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":26,"nom":"Ash-Shu'ara","nomFr":"Les poètes","nomEn":"The Poets","nomEs":"Los Poetas","nomAr":"الشعراء","versets":227,"ordreRev":47,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":27,"nom":"An-Naml","nomFr":"Les fourmis","nomEn":"The Ant","nomEs":"Las Hormigas","nomAr":"النمل","versets":93,"ordreRev":48,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":28,"nom":"Al-Qasas","nomFr":"Le récit","nomEn":"The Stories","nomEs":"Los Relatos","nomAr":"القصص","versets":88,"ordreRev":49,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":29,"nom":"Al-'Ankabut","nomFr":"L'araignée","nomEn":"The Spider","nomEs":"La Araña","nomAr":"العنكبوت","versets":69,"ordreRev":85,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":30,"nom":"Ar-Rum","nomFr":"Les romains","nomEn":"The Romans","nomEs":"Los Romanos","nomAr":"الروم","versets":60,"ordreRev":84,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":true,"miracleVerset":1},{"id":31,"nom":"Luqman","nomFr":"Louqman","nomEn":"Luqman","nomEs":"Luqmán","nomAr":"لقمان","versets":34,"ordreRev":57,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":32,"nom":"As-Sajdah","nomFr":"La prosternation","nomEn":"The Prostration","nomEs":"La Postración","nomAr":"السجدة","versets":30,"ordreRev":75,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":33,"nom":"Al-Ahzab","nomFr":"Les coalisés","nomEn":"The Combined Forces","nomEs":"Los Coaligados","nomAr":"الأحزاب","versets":73,"ordreRev":90,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":34,"nom":"Saba","nomFr":"Saba'","nomEn":"Sheba","nomEs":"Saba","nomAr":"سبإ","versets":54,"ordreRev":58,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":35,"nom":"Fatir","nomFr":"Le Créateur","nomEn":"Originator","nomEs":"El Originador","nomAr":"فاطر","versets":45,"ordreRev":43,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":36,"nom":"Ya-Sin","nomFr":"Ya-Sin","nomEn":"Ya Sin","nomEs":"Ya-Sin","nomAr":"يس","versets":83,"ordreRev":41,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":37,"nom":"As-Saffat","nomFr":"Les rangés","nomEn":"Those who set the Ranks","nomEs":"Los Ordenados en Filas","nomAr":"الصافات","versets":182,"ordreRev":56,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":38,"nom":"Sad","nomFr":"Sad","nomEn":"The Letter \"Saad\"","nomEs":"Sad","nomAr":"ص","versets":88,"ordreRev":38,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":39,"nom":"Az-Zumar","nomFr":"Les groupes","nomEn":"The Troops","nomEs":"Los Grupos","nomAr":"الزمر","versets":75,"ordreRev":59,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":40,"nom":"Ghafir","nomFr":"Le Pardonneur","nomEn":"The Forgiver","nomEs":"El Perdonador","nomAr":"غافر","versets":85,"ordreRev":60,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":41,"nom":"Fussilat","nomFr":"Les versets explicites","nomEn":"Explained in Detail","nomEs":"Explicadas Detalladamente","nomAr":"فصلت","versets":54,"ordreRev":61,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":42,"nom":"Ash-Shuraa","nomFr":"La concertation","nomEn":"The Consultation","nomEs":"La Consulta","nomAr":"الشورى","versets":53,"ordreRev":62,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":43,"nom":"Az-Zukhruf","nomFr":"L'ornement","nomEn":"The Ornaments of Gold","nomEs":"Los Adornos Dorados","nomAr":"الزخرف","versets":89,"ordreRev":63,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":44,"nom":"Ad-Dukhan","nomFr":"La fumée","nomEn":"The Smoke","nomEs":"El Humo","nomAr":"الدخان","versets":59,"ordreRev":64,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":45,"nom":"Al-Jathiyah","nomFr":"L'agenouillée","nomEn":"The Crouching","nomEs":"La Arrodillada","nomAr":"الجاثية","versets":37,"ordreRev":65,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":46,"nom":"Al-Ahqaf","nomFr":"Al-Ahqaf","nomEn":"The Wind-Curved Sandhills","nomEs":"Las Dunas","nomAr":"الأحقاف","versets":35,"ordreRev":66,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":47,"nom":"Muhammad","nomFr":"Mouhammad","nomEn":"Muhammad","nomEs":"Muhammad","nomAr":"محمد","versets":38,"ordreRev":95,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":48,"nom":"Al-Fath","nomFr":"La victoire éclatante","nomEn":"The Victory","nomEs":"La Victoria","nomAr":"الفتح","versets":29,"ordreRev":111,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":49,"nom":"Al-Hujurat","nomFr":"Les appartements","nomEn":"The Rooms","nomEs":"Los Aposentos Privados","nomAr":"الحجرات","versets":18,"ordreRev":106,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":50,"nom":"Qaf","nomFr":"Qaf","nomEn":"The Letter \"Qaf\"","nomEs":"Qaf","nomAr":"ق","versets":45,"ordreRev":34,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":51,"nom":"Adh-Dhariyat","nomFr":"Qui éparpillent","nomEn":"The Winnowing Winds","nomEs":"Los Vientos que Esparcen","nomAr":"الذاريات","versets":60,"ordreRev":67,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":52,"nom":"At-Tur","nomFr":"Le mont At-Tour","nomEn":"The Mount","nomEs":"El Monte","nomAr":"الطور","versets":49,"ordreRev":76,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":53,"nom":"An-Najm","nomFr":"L'étoile","nomEn":"The Star","nomEs":"La Estrella","nomAr":"النجم","versets":62,"ordreRev":23,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":54,"nom":"Al-Qamar","nomFr":"La lune","nomEn":"The Moon","nomEs":"La Luna","nomAr":"القمر","versets":55,"ordreRev":37,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":true,"miracleVerset":1},{"id":55,"nom":"Ar-Rahman","nomFr":"Le Tout Miséricordieux","nomEn":"The Beneficent","nomEs":"El Misericordioso","nomAr":"الرحمن","versets":78,"ordreRev":97,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":true,"miracleVerset":19},{"id":56,"nom":"Al-Waqi'ah","nomFr":"L'inévitable","nomEn":"The Inevitable","nomEs":"El Suceso Inminente","nomAr":"الواقعة","versets":96,"ordreRev":46,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":57,"nom":"Al-Hadid","nomFr":"Le fer","nomEn":"The Iron","nomEs":"El Hierro","nomAr":"الحديد","versets":29,"ordreRev":94,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":true,"miracleVerset":25},{"id":58,"nom":"Al-Mujadila","nomFr":"La discussion","nomEn":"The Pleading Woman","nomEs":"La Mujer que Discute","nomAr":"المجادلة","versets":22,"ordreRev":105,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":59,"nom":"Al-Hashr","nomFr":"L'exode","nomEn":"The Exile","nomEs":"El Destierro","nomAr":"الحشر","versets":24,"ordreRev":101,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":60,"nom":"Al-Mumtahanah","nomFr":"L'éprouvée","nomEn":"She that is to be examined","nomEs":"La Examinada","nomAr":"الممتحنة","versets":13,"ordreRev":91,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":61,"nom":"As-Saf","nomFr":"Le rang","nomEn":"The Ranks","nomEs":"La Fila","nomAr":"الصف","versets":14,"ordreRev":109,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":62,"nom":"Al-Jumu'ah","nomFr":"Le vendredi","nomEn":"The Congregation, Friday","nomEs":"El Viernes","nomAr":"الجمعة","versets":11,"ordreRev":110,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":63,"nom":"Al-Munafiqun","nomFr":"Les hypocrites","nomEn":"The Hypocrites","nomEs":"Los Hipócritas","nomAr":"المنافقون","versets":11,"ordreRev":104,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":64,"nom":"At-Taghabun","nomFr":"La grande perte","nomEn":"The Mutual Disillusion","nomEs":"El Desengaño","nomAr":"التغابن","versets":18,"ordreRev":108,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":65,"nom":"At-Talaq","nomFr":"Le divorce","nomEn":"The Divorce","nomEs":"El Divorcio","nomAr":"الطلاق","versets":12,"ordreRev":99,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":66,"nom":"At-Tahrim","nomFr":"L'interdiction","nomEn":"The Prohibition","nomEs":"La Prohibición","nomAr":"التحريم","versets":12,"ordreRev":107,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":67,"nom":"Al-Mulk","nomFr":"La royauté","nomEn":"The Sovereignty","nomEs":"La Soberanía","nomAr":"الملك","versets":30,"ordreRev":77,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":68,"nom":"Al-Qalam","nomFr":"La plume","nomEn":"The Pen","nomEs":"El Cálamo","nomAr":"القلم","versets":52,"ordreRev":2,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":69,"nom":"Al-Haqqah","nomFr":"L'inéluctable","nomEn":"The Reality","nomEs":"La Realidad Inevitable","nomAr":"الحاقة","versets":52,"ordreRev":78,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":70,"nom":"Al-Ma'arij","nomFr":"Les voies d'ascension","nomEn":"The Ascending Stairways","nomEs":"Las Vías de Ascenso","nomAr":"المعارج","versets":44,"ordreRev":79,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":71,"nom":"Nuh","nomFr":"Noé","nomEn":"Noah","nomEs":"Noé","nomAr":"نوح","versets":28,"ordreRev":71,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":72,"nom":"Al-Jinn","nomFr":"Les djinns","nomEn":"The Jinn","nomEs":"Los Genios","nomAr":"الجن","versets":28,"ordreRev":40,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":73,"nom":"Al-Muzzammil","nomFr":"L'enveloppé","nomEn":"The Enshrouded One","nomEs":"El Envuelto en su Manto","nomAr":"المزمل","versets":20,"ordreRev":3,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":74,"nom":"Al-Muddaththir","nomFr":"Celui qui se couvre","nomEn":"The Cloaked One","nomEs":"El Arropado","nomAr":"المدثر","versets":56,"ordreRev":4,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":75,"nom":"Al-Qiyamah","nomFr":"La résurrection","nomEn":"The Resurrection","nomEs":"La Resurrección","nomAr":"القيامة","versets":40,"ordreRev":31,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":76,"nom":"Al-Insan","nomFr":"L'homme","nomEn":"The Man","nomEs":"El Ser Humano","nomAr":"الانسان","versets":31,"ordreRev":98,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":77,"nom":"Al-Mursalat","nomFr":"Les envoyés","nomEn":"The Emissaries","nomEs":"Los Enviados","nomAr":"المرسلات","versets":50,"ordreRev":33,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":78,"nom":"An-Naba","nomFr":"La nouvelle","nomEn":"The Tidings","nomEs":"La Gran Noticia","nomAr":"النبإ","versets":40,"ordreRev":80,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":79,"nom":"An-Nazi'at","nomFr":"Ceux qui arrachent","nomEn":"Those who drag forth","nomEs":"Los que Arrancan","nomAr":"النازعات","versets":46,"ordreRev":81,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":80,"nom":"'Abasa","nomFr":"Il s'est renfrogné","nomEn":"He Frowned","nomEs":"Frunció el Ceño","nomAr":"عبس","versets":42,"ordreRev":24,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":81,"nom":"At-Takwir","nomFr":"L'obscurcissement","nomEn":"The Overthrowing","nomEs":"El Oscurecimiento","nomAr":"التكوير","versets":29,"ordreRev":7,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":82,"nom":"Al-Infitar","nomFr":"La rupture","nomEn":"The Cleaving","nomEs":"La Hendidura","nomAr":"الإنفطار","versets":19,"ordreRev":82,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":83,"nom":"Al-Mutaffifin","nomFr":"Les fraudeurs","nomEn":"The Defrauding","nomEs":"Los Defraudadores","nomAr":"المطففين","versets":36,"ordreRev":86,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":84,"nom":"Al-Inshiqaq","nomFr":"La déchirure","nomEn":"The Sundering","nomEs":"El Resquebrajamiento","nomAr":"الإنشقاق","versets":25,"ordreRev":83,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":85,"nom":"Al-Buruj","nomFr":"Les constellations","nomEn":"The Mansions of the Stars","nomEs":"Las Constelaciones","nomAr":"البروج","versets":22,"ordreRev":27,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":86,"nom":"At-Tariq","nomFr":"L'astre nocturne","nomEn":"The Nightcomer","nomEs":"El Astro Nocturno","nomAr":"الطارق","versets":17,"ordreRev":36,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":87,"nom":"Al-A'la","nomFr":"Le Très-Haut","nomEn":"The Most High","nomEs":"El Altísimo","nomAr":"الأعلى","versets":19,"ordreRev":8,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":88,"nom":"Al-Ghashiyah","nomFr":"L'enveloppante","nomEn":"The Overwhelming","nomEs":"El Evento Abrumador","nomAr":"الغاشية","versets":26,"ordreRev":68,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":true,"miracleVerset":17},{"id":89,"nom":"Al-Fajr","nomFr":"L'aube","nomEn":"The Dawn","nomEs":"La Aurora","nomAr":"الفجر","versets":30,"ordreRev":10,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":90,"nom":"Al-Balad","nomFr":"La cité","nomEn":"The City","nomEs":"La Ciudad","nomAr":"البلد","versets":20,"ordreRev":35,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":91,"nom":"Ash-Shams","nomFr":"Le soleil","nomEn":"The Sun","nomEs":"El Sol","nomAr":"الشمس","versets":15,"ordreRev":26,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":92,"nom":"Al-Layl","nomFr":"La nuit","nomEn":"The Night","nomEs":"La Noche","nomAr":"الليل","versets":21,"ordreRev":9,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":93,"nom":"Ad-Duhaa","nomFr":"Le jour montant","nomEn":"The Morning Hours","nomEs":"La Mañana","nomAr":"الضحى","versets":11,"ordreRev":11,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":94,"nom":"Ash-Sharh","nomFr":"L'ouverture","nomEn":"The Relief","nomEs":"La Apertura del Pecho","nomAr":"الشرح","versets":8,"ordreRev":12,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":95,"nom":"At-Tin","nomFr":"Les figues","nomEn":"The Fig","nomEs":"La Higuera","nomAr":"التين","versets":8,"ordreRev":28,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":96,"nom":"Al-'Alaq","nomFr":"L'adhérence","nomEn":"The Clot","nomEs":"El Coágulo","nomAr":"العلق","versets":19,"ordreRev":1,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":true,"miracleVerset":2},{"id":97,"nom":"Al-Qadr","nomFr":"La destinée","nomEn":"The Power","nomEs":"El Decreto","nomAr":"القدر","versets":5,"ordreRev":25,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":98,"nom":"Al-Bayyinah","nomFr":"La preuve","nomEn":"The Clear Proof","nomEs":"La Prueba Clara","nomAr":"البينة","versets":8,"ordreRev":100,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":99,"nom":"Az-Zalzalah","nomFr":"Le séisme","nomEn":"The Earthquake","nomEs":"El Terremoto","nomAr":"الزلزلة","versets":8,"ordreRev":93,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":100,"nom":"Al-'Adiyat","nomFr":"Les coursiers","nomEn":"The Courser","nomEs":"Los Corceles","nomAr":"العاديات","versets":11,"ordreRev":14,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":101,"nom":"Al-Qari'ah","nomFr":"Le fracas","nomEn":"The Calamity","nomEs":"La Calamidad","nomAr":"القارعة","versets":11,"ordreRev":30,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":102,"nom":"At-Takathur","nomFr":"La course aux richesses","nomEn":"The Rivalry in world increase","nomEs":"El Afán de Acumular","nomAr":"التكاثر","versets":8,"ordreRev":16,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":103,"nom":"Al-'Asr","nomFr":"Le temps","nomEn":"The Declining Day","nomEs":"El Tiempo","nomAr":"العصر","versets":3,"ordreRev":13,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":104,"nom":"Al-Humazah","nomFr":"Les calomniateurs","nomEn":"The Traducer","nomEs":"El Difamador","nomAr":"الهمزة","versets":9,"ordreRev":32,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":105,"nom":"Al-Fil","nomFr":"L'éléphant","nomEn":"The Elephant","nomEs":"El Elefante","nomAr":"الفيل","versets":5,"ordreRev":19,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":106,"nom":"Quraysh","nomFr":"Les Quraysh","nomEn":"Quraysh","nomEs":"Quraysh","nomAr":"قريش","versets":4,"ordreRev":29,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":107,"nom":"Al-Ma'un","nomFr":"L'entraide","nomEn":"The Small kindnesses","nomEs":"La Ayuda Mínima","nomAr":"الماعون","versets":7,"ordreRev":17,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":108,"nom":"Al-Kawthar","nomFr":"L'abondance","nomEn":"The Abundance","nomEs":"La Abundancia","nomAr":"الكوثر","versets":3,"ordreRev":15,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":109,"nom":"Al-Kafirun","nomFr":"Les mécréants","nomEn":"The Disbelievers","nomEs":"Los Incrédulos","nomAr":"الكافرون","versets":6,"ordreRev":18,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":110,"nom":"An-Nasr","nomFr":"Le secours","nomEn":"The Divine Support","nomEs":"El Socorro Divino","nomAr":"النصر","versets":3,"ordreRev":114,"typeLabel":"Médinoise","typeLabelEn":"Medinan","typeLabelEs":"Medinense","typeLabelAr":"مدنية","typeClasse":"medinoise","hasMiracle":false,"miracleVerset":1},{"id":111,"nom":"Al-Masad","nomFr":"Les fibres","nomEn":"The Palm Fiber","nomEs":"Las Fibras de Palma","nomAr":"المسد","versets":5,"ordreRev":6,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":true,"miracleVerset":1},{"id":112,"nom":"Al-Ikhlas","nomFr":"La sincérité","nomEn":"The Sincerity","nomEs":"La Unicidad Pura","nomAr":"الإخلاص","versets":4,"ordreRev":22,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":113,"nom":"Al-Falaq","nomFr":"L'aube naissante","nomEn":"The Daybreak","nomEs":"El Amanecer","nomAr":"الفلق","versets":5,"ordreRev":20,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1},{"id":114,"nom":"An-Nas","nomFr":"Les humains","nomEn":"Mankind","nomEs":"La Humanidad","nomAr":"الناس","versets":6,"ordreRev":21,"typeLabel":"Mecquoise","typeLabelEn":"Meccan","typeLabelEs":"Mequí","typeLabelAr":"مكية","typeClasse":"mecquoise","hasMiracle":false,"miracleVerset":1}];
    const V_STAMP = "1794528199798";
    let modeTri = 'croissant', currentLang = 'fr', lastReadData = null;
    try {
      const sl = localStorage.getItem('site_lang_v32');
      if (['fr','en','es','ar'].includes(sl)) currentLang = sl;
      const sr = localStorage.getItem('last_read_v28');
      if (sr) {
        const p = JSON.parse(sr);
        if (p && p.s && p.v) lastReadData = p;
      }
    } catch(e){}
    function trier(m, btn) { modeTri = m; document.querySelectorAll('.sort-btn').forEach(b => b.classList.remove('active')); btn.classList.add('active'); afficher(); }
    function changerLangueAccueil(l) { currentLang = l; try { localStorage.setItem('site_lang_v32', l); } catch(e){} appliquerLangueAccueil(); }
    function appliquerLangueAccueil() {
      document.querySelectorAll('.lang-pill-btn').forEach(b => b.classList.toggle('active', b.getAttribute('data-lang') === currentLang));
      const isAr = currentLang === 'ar', isEn = currentLang === 'en', isEs = currentLang === 'es';

      document.getElementById('heroTitleEl').textContent = isAr ? "القرآن الكريم والتفسير المختصر" : (isEn ? "THE NOBLE QURAN & TAFSIR" : (isEs ? "EL NOBLE CORÁN Y TAFSIR" : "LE NOBLE CORAN & TAFSIR"));

      const appBtn = document.getElementById('appInstallBtnEl');
      if (appBtn) {
        appBtn.textContent = isAr
          ? "📲 تثبيت الموقع كتطبيق على الهاتف (آيفون / أندرويد)"
          : (isEn ? "📲 Add website as an App on phone (Safari / Android)" : (isEs ? "📲 Instalar como aplicación en el móvil (Safari / Android)" : "📲 Mettre le site en application sur téléphone (Safari / Android)"));
      }

      if (lastReadData) {
        const btnR = document.getElementById('resumeReadingBtn');
        const spanR = document.getElementById('resumeTextSpan');
        btnR.href = "/sourate-" + lastReadData.s + "-verset-" + lastReadData.v;
        const pref = isAr ? "متابعة القراءة : " : (isEn ? "Resume: " : (isEs ? "Continuar: " : "Reprendre : "));
        const motV = isAr ? "آية " : (isEs ? "a." : "v.");
        spanR.textContent = pref + (lastReadData.nom || ("Surah " + lastReadData.s)) + " (" + motV + lastReadData.v + ")";
        btnR.style.display = "inline-flex";
      }

      const guideGrid = document.getElementById('guideGridEl');
      if (guideGrid) {
        guideGrid.setAttribute('dir', isAr ? 'rtl' : 'ltr');
        guideGrid.style.textAlign = isAr ? 'right' : 'left';
      }
      document.getElementById('mecTitleEl').textContent = isAr ? "ما هي السورة المكية؟" : (isEn ? "What is a Meccan Surah?" : (isEs ? "¿Qué es una Sura Mequí?" : "Qu'est-ce qu'une Sourate Mecquoise ?"));
      document.getElementById('mecPillEl').textContent = isAr ? "مكية • 86 سورة" : (isEn ? "Meccan • 86 Surahs" : (isEs ? "Mequí • 86 Suras" : "Mecquoise • 86 Sourates"));
      document.getElementById('mecDescEl').textContent = isAr
        ? "نزلت في بداية الوحي (قبل الهجرة) حين كان المسلمون قلة مستضعفين بمكة : ترسّخ التوحيد الخالص لله، ودلائل الإيمان، والبعث وقصص الأنبياء."
        : (isEn
            ? "Revealed at the beginning of revelation (before the Hijrah), when the believers were still few in Makkah: establishes the pure Oneness of Allah (Tawhid), proofs of faith, the Hereafter, and the stories of the Prophets."
            : (isEs
                ? "Revelada al inicio de la revelación (antes de la Hégira), cuando los creyentes aún eran pocos en La Meca: establece el Monoteísmo puro de Allah (Tawhid), las pruebas de la fe, el Juicio Final y las historias de los Profetas."
                : "Révélée au début de la révélation (avant l'Hégire), lorsque les croyants étaient encore peu nombreux à La Mecque : fonde l'Unicité pure d'Allah (Tawhid), les preuves de la foi, le Jugement dernier et l'histoire des Prophètes."));

      document.getElementById('medTitleEl').textContent = isAr ? "ما هي السورة المدنية؟" : (isEn ? "What is a Medinan Surah?" : (isEs ? "¿Qué es una Sura Medinense?" : "Qu'est-ce qu'une Sourate Médinoise ?"));
      document.getElementById('medPillEl').textContent = isAr ? "مدنية • 28 سورة" : (isEn ? "Medinan • 28 Surahs" : (isEs ? "Medinense • 28 Suras" : "Médinoise • 28 Sourates"));
      document.getElementById('medDescEl').textContent = isAr
        ? "نزلت بعد الهجرة حين كثر المسلمون وقويت شوكتهم بالمدينة وانتصروا في الغزوات (كبدر) وحتى فتح مكة : تفصّل العبادات والشرائع والعدل."
        : (isEn
            ? "Revealed after the Hijrah, when the Muslims grew numerous, united in Madinah, victorious in major battles (like Badr) and up to the Conquest of Makkah: details worship, social laws, and justice."
            : (isEs
                ? "Revelada después de la Hégira, cuando los musulmanes se hicieron numerosos en Medina, victoriosos en las batallas (como Badr) y hasta la conquista de La Meca: detalla las adoraciones, las leyes sociales y la justicia."
                : "Révélée après l'Hégire, lorsque les musulmans sont devenus nombreux, unis à Médine, victorieux lors des grandes batailles (comme Badr) et jusqu'à la conquête de La Mecque : détaille les adorations, les lois sociales et la justice."));

      const _svgAsc = '<svg class="sort-order-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20v-4"/><path d="M9 20v-8"/><path d="M14 20v-12"/><path d="M19 20V5"/><path d="M16 8l3-3 3 3"/></svg>';
      const _svgDesc = '<svg class="sort-order-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20v-12"/><path d="M9 20v-8"/><path d="M14 20v-4"/><path d="M19 5v15"/><path d="M16 17l3 3 3-3"/></svg>';
      document.getElementById('sortBtn1').innerHTML = _svgAsc + '<span>' + (isAr ? "2. ترتيب تصاعدي (1 ← 114)" : (isEn ? "2. Ascending Order (1 → 114)" : (isEs ? "2. Orden ascendente (1 → 114)" : "2. Ordre croissant (1 → 114)"))) + '</span>';
      const _bDesc = document.getElementById('sortBtnDesc');
      if (_bDesc) _bDesc.innerHTML = _svgDesc + '<span>' + (isAr ? "3. ترتيب تنازلي (114 ← 1)" : (isEn ? "3. Descending Order (114 → 1)" : (isEs ? "3. Orden descendente (114 → 1)" : "3. Ordre décroissant (114 → 1)"))) + '</span>';
      document.getElementById('sortBtn2').textContent = isAr ? "1. ترتيب النزول (1 إلى 114)" : (isEn ? "1. Revelation Order (1 to 114)" : (isEs ? "1. Orden de Revelación (1 a 114)" : "1. Ordre de Révélation (1 à 114)"));
      document.getElementById('sortBtn3').innerHTML = isAr
        ? '4. <span class="gold-star-icon">★</span> آيات الإعجاز القرآني'
        : (isEn ? '4. <span class="gold-star-icon">★</span> Miracles of the Quran' : (isEs ? '4. <span class="gold-star-icon">★</span> Milagros del Corán' : '4. <span class="gold-star-icon">★</span> Les Miracles du Coran'));

      // Traduction complète de la fenêtre "Installer l'application" (FR / EN / ES / AR)
      const appCard = document.getElementById('appInstallModalCard');
      if (appCard) {
        appCard.setAttribute('dir', isAr ? 'rtl' : 'ltr');
        appCard.style.textAlign = isAr ? 'right' : 'left';
      }
      const appTitle = document.getElementById('appModalTitleEl');
      if (appTitle) appTitle.textContent = isAr ? "📲 تثبيت الموقع كتطبيق على هاتفك" : (isEn ? "📲 Install CoranTafsir on your phone" : (isEs ? "📲 Instalar CoranTafsir en tu teléfono" : "📲 Installer CoranTafsir sur votre téléphone"));
      const appIos = document.getElementById('appModalIosEl');
      if (appIos) appIos.innerHTML = isAr
        ? "<strong>على آيفون (Safari) :</strong> اضغط على أيقونة <strong>المشاركة</strong> (المربع الذي يخرج منه سهم للأعلى في أسفل الشاشة)، ثم اختر <strong>«إضافة إلى الشاشة الرئيسية»</strong>."
        : (isEn
            ? "<strong>On iPhone (Safari):</strong> Tap the <strong>Share</strong> icon (the square with an upward arrow at the bottom of the screen), then select <strong>«Add to Home Screen»</strong>."
            : (isEs
                ? "<strong>En iPhone (Safari):</strong> Pulsa el icono <strong>Compartir</strong> (el cuadrado con una flecha hacia arriba en la parte inferior) y elige <strong>«Añadir a la pantalla de inicio»</strong>."
                : "<strong>Sur iPhone (Safari) :</strong> Appuyez sur l'icône <strong>Partager</strong> (le carré avec une flèche vers le haut en bas de l'écran), puis choisissez <strong>« Sur l'écran d'accueil »</strong>."));
      const appAndroid = document.getElementById('appModalAndroidEl');
      if (appAndroid) appAndroid.innerHTML = isAr
        ? "<strong>على أندرويد (Chrome) :</strong> اضغط على <strong>النقاط الثلاث</strong> في أعلى اليمين، ثم اختر <strong>«الإضافة إلى الشاشة الرئيسية»</strong>."
        : (isEn
            ? "<strong>On Android (Chrome):</strong> Tap the <strong>3 dots</strong> in the top right corner, then select <strong>«Add to Home screen»</strong>."
            : (isEs
                ? "<strong>En Android (Chrome):</strong> Pulsa los <strong>3 puntos</strong> arriba a la derecha y selecciona <strong>«Añadir a pantalla de inicio»</strong>."
                : "<strong>Sur Android (Chrome) :</strong> Appuyez sur les <strong>3 petits points</strong> en haut à droite, puis sélectionnez <strong>« Ajouter à l'écran d'accueil »</strong>."));
      const appClose = document.getElementById('appModalCloseEl');
      if (appClose) appClose.textContent = isAr ? "إغلاق" : (isEn ? "Close" : (isEs ? "Cerrar" : "Fermer"));

      // Traduction complète du bouton et de la fenêtre "Mentions légales" (FR / EN / ES / AR)
      const legCard = document.getElementById('legalModalCard');
      if (legCard) legCard.setAttribute('dir', isAr ? 'rtl' : 'ltr');
      const legBtn = document.getElementById('legalBtnEl');
      if (legBtn) legBtn.textContent = isAr ? "الإشعار القانوني" : (isEn ? "Legal Notice" : (isEs ? "Aviso legal" : "Mentions légales"));
      const legTitle = document.getElementById('legalModalTitleEl');
      if (legTitle) legTitle.textContent = isAr ? "⚖️ الإشعار القانوني" : (isEn ? "⚖️ Legal Notice" : (isEs ? "⚖️ Aviso legal" : "⚖️ Mentions légales"));
      const legDesc = document.getElementById('legalModalDescEl');
      if (legDesc) legDesc.textContent = isAr
        ? "بوابة تعليمية ولغوية وثقافية مجانية (بدون إعلانات تجارية) تصدر عن الجمعية غير الربحية :"
        : (isEn
            ? "Free educational, linguistic and cultural portal (ad-free) published by the non-profit organization:"
            : (isEs
                ? "Portal educativo, lingüístico y cultural gratuito (sin publicidad comercial) editado por la asociación sin ánimo de lucro:"
                : "Portail éducatif, linguistique et culturel gratuit (sans publicité commerciale) édité par l'Association Loi 1901 à but non lucratif :"));
      const legClose = document.getElementById('legalModalCloseEl');
      if (legClose) legClose.textContent = isAr ? "إغلاق" : (isEn ? "Close" : (isEs ? "Cerrar" : "Fermer"));

      document.getElementById('searchInput').placeholder = isAr
        ? "ابحث عن سورة أو آية مباشرة (مثال: 30:1، 54:1، 2:255...)"
        : (isEn ? "Search a surah or direct verse (e.g., 30:1, 54:1, 2:255...)" : (isEs ? "Buscar una sura o aleya directa (ej: 30:1, 54:1, 2:255...)" : "Rechercher une sourate ou un verset direct (ex: 30:1, 54:1, 2:255...)"));

      afficher();
    }
    function afficher() {
      const q = document.getElementById('searchInput').value.toLowerCase().trim();
      const isAr = currentLang === 'ar', isEn = currentLang === 'en', isEs = currentLang === 'es';

      // Affichage du bouton Mentions légales uniquement tout en bas de l'Ordre classique
      const legWrap = document.getElementById('classicLegalWrap');
      if (legWrap) {
        legWrap.style.display = (modeTri !== 'miracles' && !q) ? 'block' : 'none';
      }

      let directHTML = '';
      const mv = q.match(/^(\d{1,3})\s*[:\/-]\s*(\d{1,3})$/);
      if (mv) {
        const ns = Number(mv[1]), nv = Number(mv[2]), st = sourates.find(x => x.id === ns);
        if (st && nv >= 1 && nv <= st.versets) {
          const txtOuvrir = isAr ? ('فتح سورة ' + st.nomAr + ' — الآية ' + nv) : (isEn ? ('Open Surah ' + st.nom + ' — Verse ' + nv) : (isEs ? ('Abrir Sura ' + st.nom + ' — Aleya ' + nv) : ('Ouvrir Sourate ' + st.nom + ' — Verset ' + nv)));
          directHTML = '<a href="/sourate-' + ns + '-verset-' + nv + '" class="card miracle-card-glow"><div class="card-left"><div class="num-badge">' + ns + ':' + nv + '</div><div class="card-info"><h2>' + txtOuvrir + '</h2></div></div><div class="ar-name">' + st.nomAr + '</div></a>';
        }
      }
      let liste = sourates.filter(s => {
        if (modeTri === 'miracles' && !s.hasMiracle) return false;
        if (mv) return s.id === Number(mv[1]);
        return s.nom.toLowerCase().includes(q) || s.nomFr.toLowerCase().includes(q) || s.nomEn.toLowerCase().includes(q) || s.nomEs.toLowerCase().includes(q) || s.nomAr.includes(q) || String(s.id) === q;
      });

      if (modeTri === 'miracles') {
        liste.sort((a, b) => {
          if (a.id === 30) return -1;
          if (b.id === 30) return 1;
          return a.id - b.id;
        });
      } else if (modeTri === 'chrono') {
        liste.sort((a, b) => a.ordreRev - b.ordreRev);
      } else if (modeTri === 'decroissant') {
        liste.sort((a, b) => b.id - a.id);
      } else {
        liste.sort((a, b) => a.id - b.id);
      }

      document.getElementById('grid').innerHTML = directHTML + liste.map(s => {
        const badge = modeTri === 'chrono' ? s.ordreRev : s.id;
        const nomT = isEn ? s.nomEn : (isEs ? s.nomEs : s.nomFr);
        const titre = isAr ? ("سورة " + s.nomAr + " (" + s.nom + ")") : (s.nom + " (" + nomT + ")");
        const typeP = isAr ? s.typeLabelAr : (isEn ? s.typeLabelEn : (isEs ? s.typeLabelEs : s.typeLabel));
        const vCible = (modeTri === 'miracles' && s.hasMiracle) ? s.miracleVerset : 1;

        let txtBadgeMiracle = '';
        if (s.id === 30) {
          txtBadgeMiracle = isAr
            ? '<span class="gold-star-icon">★</span> 3 معجزات (آية 1-5)'
            : (isEs ? '<span class="gold-star-icon">★</span> 3 Milagros (a.1-5)' : '<span class="gold-star-icon">★</span> 3 Miracles (v.1-5)');
        } else {
          txtBadgeMiracle = isAr
            ? ('<span class="gold-star-icon">★</span> إعجاز (آية ' + s.miracleVerset + ')')
            : (isEs ? ('<span class="gold-star-icon">★</span> Milagro (a.' + s.miracleVerset + ')') : ('<span class="gold-star-icon">★</span> Miracle (v.' + s.miracleVerset + ')'));
        }

        const mPill = s.hasMiracle ? '<span class="revelation-pill miracle-pill">' + txtBadgeMiracle + '</span>' : '';
        const txtNbV = isAr ? (s.versets + ' آية') : (isEs ? (s.versets + ' a.') : (s.versets + ' v.'));
        const classesCarte = 'card' + (s.hasMiracle ? ' miracle-card-glow' : '') + (s.id === 30 && modeTri === 'miracles' ? ' rum-featured-card' : '');
        return '<a href="/sourate-' + s.id + '-verset-' + vCible + '" class="' + classesCarte + '" onclick="sauvegarderConfigCiel()"><div class="card-left"><div class="num-badge">' + badge + '</div><div class="card-info"><h2>' + titre + '</h2><div class="card-meta-row"><span class="revelation-pill ' + s.typeClasse + '">' + typeP + '</span>' + mPill + '<span class="card-meta-text">' + txtNbV + '</span></div></div></div><div class="ar-name">' + s.nomAr + '</div></a>';
      }).join('');
    }
    appliquerLangueAccueil();
    
  const bgCanvas = document.getElementById('fullPageSkyCanvas');
  const bgCtx = bgCanvas.getContext('2d', { alpha: true, desynchronized: true });
  const sunEl = document.getElementById('flatEarthSun');
  const moonEl = document.getElementById('flatEarthMoon');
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
    /* CT_PERF_ADGRANTS_V1 */
    if (!isMobileScreen && !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      requestAnimationFrame(renderFullSky);
    }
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
  renderFullSky(performance.now());;

(function () {
  var LABELS = {
    fr: "Mecquoise vs Médinoise — Comprendre la différence",
    en: "Meccan vs Medinan — Understand the difference",
    es: "Mequí vs Medinés — Entender la diferencia",
    ar: "المكي والمدني — فهم الفرق",
    de: "Mekkanisch vs. Medinensisch — Unterschied",
    it: "Meccana vs Medinese — Capire la differenza",
    id: "Makkiyah vs Madaniyah — Pahami perbedaannya",
    ru: "Мекканские и мединские суры — В чём разница"
  };

  function updateGuideToggleLabel() {
    var lbl = document.getElementById("uiV4GuideToggleLabel");
    if (!lbl) return;
    var lang = (document.documentElement.getAttribute("lang") || "fr").toLowerCase().slice(0, 2);
    lbl.textContent = LABELS[lang] || LABELS.fr;
  }

  function initUiCleanV4() {
    var btn = document.getElementById("uiV4GuideToggleBtn");
    var grid = document.getElementById("guideGridEl");
    if (btn && grid && !btn.getAttribute("data-v4-bound")) {
      btn.setAttribute("data-v4-bound", "1");
      btn.addEventListener("click", function () {
        var open = grid.classList.toggle("ui-v4-open");
        btn.classList.toggle("is-open", open);
        btn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    updateGuideToggleLabel();
    if (window.MutationObserver && document.documentElement) {
      var obs = new MutationObserver(updateGuideToggleLabel);
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initUiCleanV4);
  } else {
    initUiCleanV4();
  }
})();;

(function(){
  var STORAGE_KEY = 'corantafsir_oled_night';
  var _busyAstres = false;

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

  function applyMinimalOledSky(){
    if (_busyAstres) return;
    _busyAstres = true;
    try {
      var black = isBlackMode();
      var wrapper = document.querySelector('.cosmos-exterior-wrapper');
      var canvas = document.getElementById('fullPageSkyCanvas');
      var sunWrap = document.getElementById('flatEarthSun') || document.querySelector('.flat-earth-sun');
      var moonWrap = document.getElementById('flatEarthMoon') || document.querySelector('.flat-earth-moon');

      if (black) {
        if (wrapper) {
          wrapper.style.setProperty('background', '#000000', 'important');
          wrapper.style.setProperty('background-image', 'none', 'important');
        }
        if (canvas) {
          canvas.style.setProperty('display', 'block', 'important');
          canvas.style.setProperty('z-index', '2', 'important');
          canvas.style.setProperty('opacity', '0.85', 'important');
          canvas.style.setProperty('filter', 'grayscale(100%) contrast(1.55) brightness(1.38)', 'important');
          canvas.style.setProperty('mix-blend-mode', 'screen', 'important');
        }
        [sunWrap, moonWrap].forEach(function(el){
          if (!el) return;
          el.style.setProperty('display', 'none', 'important');
          el.style.setProperty('opacity', '0', 'important');
          el.style.setProperty('visibility', 'hidden', 'important');
        });
      } else {
        var props = ['background', 'background-image', 'border', 'box-shadow', 'filter', 'animation', 'opacity', 'mix-blend-mode', 'z-index', 'visibility', 'display', 'border-radius'];
        [wrapper, canvas, sunWrap, moonWrap].forEach(function(el){
          if (!el) return;
          props.forEach(function(p){ el.style.removeProperty(p); });
        });
      }
    } finally {
      _busyAstres = false;
    }
  }

  function observeAstres(){
    if (!window.MutationObserver) return;
    var sunWrap = document.getElementById('flatEarthSun') || document.querySelector('.flat-earth-sun');
    var moonWrap = document.getElementById('flatEarthMoon') || document.querySelector('.flat-earth-moon');
    var obs = new MutationObserver(function(){
      if (_busyAstres || !isBlackMode()) return;
      var badSun = sunWrap && sunWrap.style.getPropertyValue('display') !== 'none';
      var badMoon = moonWrap && moonWrap.style.getPropertyValue('display') !== 'none';
      if (badSun || badMoon) applyMinimalOledSky();
    });
    [sunWrap, moonWrap].forEach(function(t){
      if (t) obs.observe(t, { attributes: true, attributeFilter: ['style', 'class'] });
    });
  }

  function sanitizeKhatmOrderUI(){
    var w = document.getElementById('khatmPlannerWidgetV77');
    if (!w) return;
    var cleanText = function(txt){
      return String(txt || '')
        .replace(/➔|->|→/g, '–')
        .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, '')
        .replace(/[\u2600-\u27BF\u2B00-\u2BFF\uFE0F]/g, '')
        .replace(/\b(Ordre|Order|Orden|Reihenfolge|Ordine|Urutan|Порядок)\s*[:：]\s*/gi, '')
        .replace(/\s{2,}/g, ' ')
        .trim();
    };
    w.querySelectorAll('select[data-khatm-sel="order"] option').forEach(function(opt){
      var next = cleanText(opt.textContent);
      if (next && next !== opt.textContent) opt.textContent = next;
    });
    var sum = w.querySelector('.kv5-plan-sum');
    if (sum) {
      var nextSum = cleanText(sum.textContent);
      if (nextSum && nextSum !== sum.textContent) sum.textContent = nextSum;
    }
  }

  function paintArNode(el, isHover){
    var black = isBlackMode();
    var hex = black
      ? (isHover ? '#ece0c2' : '#d6c49a')
      : (isHover ? '#fde68a' : '#eab308');
    el.style.setProperty('color', hex, 'important');
    el.style.setProperty('-webkit-text-fill-color', hex, 'important');
    el.style.setProperty('white-space', 'nowrap', 'important');
    el.style.setProperty('flex-shrink', '0', 'important');
    el.style.setProperty('filter', 'none', 'important');
    el.style.setProperty('animation', 'none', 'important');
    el.style.setProperty('mix-blend-mode', 'normal', 'important');
    el.style.setProperty('-webkit-text-stroke', '0', 'important');
    el.style.setProperty('background', 'transparent', 'important');
    el.style.setProperty('background-image', 'none', 'important');
    el.style.setProperty('-webkit-background-clip', 'border-box', 'important');
    el.style.setProperty('text-shadow', black ? 'none' : (isHover ? '0 0 18px rgba(253, 230, 138, 0.65)' : '0 2px 12px rgba(234, 179, 8, 0.34)'), 'important');
  }

  function paintCardArabic(card, isHover){
    var arEl = card.querySelector('.ar-name');
    if (!arEl) return;
    paintArNode(arEl, isHover);
    arEl.querySelectorAll('*').forEach(function(ch){ paintArNode(ch, isHover); });
  }

  function enhanceSurahCards(){
    document.querySelectorAll('#grid .miracle-pill').forEach(function(el){
      var txt = (el.textContent || '').trim();
      if (/MIRACLE\s*\(/i.test(txt)) {
        el.textContent = txt.replace(/MIRACLE\s*\(([^)]+)\)/i, '$1').replace(/\s+/g, ' ').trim();
      }
    });

    document.querySelectorAll('#grid a.card').forEach(function(card){
      paintCardArabic(card, card.matches(':hover'));
      if (!card.dataset.v510HoverBound) {
        card.dataset.v510HoverBound = '1';
        card.addEventListener('mouseenter', function(){ paintCardArabic(card, true); });
        card.addEventListener('mouseleave', function(){ paintCardArabic(card, false); });
      }
    });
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
      applyMinimalOledSky();
      updateToggleBtn();
      enhanceSurahCards();
    });
    document.body.appendChild(btn);
    updateToggleBtn();
  }

  function boot(){
    mountToggleBtn();
    applyMinimalOledSky();
    observeAstres();
    enhanceSurahCards();
    sanitizeKhatmOrderUI();
    var gridEl = document.getElementById('grid');
    if (gridEl && window.MutationObserver) {
      new MutationObserver(enhanceSurahCards).observe(gridEl, { childList: true, subtree: true });
    }
    var khatmEl = document.getElementById('khatmPlannerWidgetV77');
    if (khatmEl && window.MutationObserver) {
      new MutationObserver(sanitizeKhatmOrderUI).observe(khatmEl, { childList: true, subtree: true });
    }
    document.querySelectorAll('[data-lang]').forEach(function(b){
      b.addEventListener('click', function(){
        setTimeout(function(){ updateToggleBtn(); enhanceSurahCards(); sanitizeKhatmOrderUI(); applyMinimalOledSky(); }, 80);
      });
    });
    setTimeout(function(){ applyMinimalOledSky(); enhanceSurahCards(); sanitizeKhatmOrderUI(); updateToggleBtn(); }, 250);
    setTimeout(function(){ applyMinimalOledSky(); enhanceSurahCards(); sanitizeKhatmOrderUI(); }, 950);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();;

(function(){
  if (window.__ctAdGrantsI18nV3) return;
  window.__ctAdGrantsI18nV3 = true;

  var DICT = {
    fr: {
      brandShort: "Institut Numérique",
      badge1901: "Loi 1901 · Sans pub",
      navHome: "Accueil",
      navSurahs: "114 Sourates",
      navMission: "Notre mission",
      navNews: "Actualités 2026",
      navLegal: "Mentions",
      navContact: "Contact",
      heroSub: "Portail éducatif gratuit &amp; sans publicité · Édité par l'Institut Numérique Culture, Langues et Textes Fondamentaux (Loi 1901) <a href=\"/a-propos\">Découvrir notre mission →</a>",
      stripKicker: "Association Loi 1901 à but non lucratif • 100 % gratuit & sans publicité",
      assoFullName: "Institut Numérique Culture, Langues et Textes Fondamentaux",
      missionDesc: "<strong>corantafsir.com</strong> est un portail éducatif, linguistique et culturel d'intérêt général édité par l'association <strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> (siège social à Montpellier, France). Notre mission est de rendre l'étude des textes fondamentaux, de la langue arabe classique et de l'exégèse (Tafsir) accessible gratuitement au plus grand nombre, sans aucune publicité commerciale ni barrière financière.",
      news1Date: "Novembre 2026 • Mise à jour",
      news1Title: "Synchronisation audio mot-à-mot",
      news1Desc: "Suivi visuel synchronisé à 60 images/seconde sur les 6 236 versets, accompagné des règles de Tajwid et du mode lecture nocturne OLED.",
      news2Date: "Octobre 2026 • Ressources",
      news2Title: "Tafsir et traductions en 8 langues",
      news2Desc: "Fiches pédagogiques en français, anglais, espagnol, arabe, allemand, italien, indonésien et russe avec recherche directe par verset.",
      news3Date: "Septembre 2026 • Accès libre",
      news3Title: "Planificateur de lecture & PWA",
      news3Desc: "Suivi de lecture personnalisé (ordre classique ou révélation) et installation rapide sur mobile sans création de compte.",
      ctaStart: "Commencer l'étude (Sourate 1)",
      ctaMission: "Découvrir notre mission",
      ctaNews: "Actualités 2026",
      ctaContact: "Contacter l'Institut",
      footerSub: "Association déclarée Loi 1901 à but non lucratif • Portail éducatif gratuit, sans publicité commerciale (sans AdSense)",
      footerAbout: "À propos & Mission",
      footerContact: "Contact & Bénévolat",
      footerLegal: "Mentions légales & Confidentialité",
      footerMeta: "RNA : W343035331 • SIRET : 13288669800019 • Siège : Montpellier (34000), France (adresse postale complète communiquée sur demande) • Contact : <a href=\"mailto:contact@corantafsir.com\" style=\"color:inherit;text-decoration:underline;\">contact@corantafsir.com</a>"
    },
    en: {
      brandShort: "Digital Institute",
      badge1901: "Nonprofit · Ad-Free",
      navHome: "Home",
      navSurahs: "114 Surahs",
      navMission: "Our Mission",
      navNews: "2026 Updates",
      navLegal: "Legal",
      navContact: "Contact",
      heroSub: "Free, ad-free educational portal · Published by Institut Numérique Culture, Langues et Textes Fondamentaux (French Nonprofit) <a href=\"/a-propos\">Our Mission →</a>",
      stripKicker: "Nonprofit Association (French Law 1901) • 100% Free & Ad-Free",
      assoFullName: "Institut Numérique Culture, Langues et Textes Fondamentaux",
      missionDesc: "<strong>corantafsir.com</strong> is a free, ad-free educational, linguistic, and cultural portal published by the French nonprofit association <strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> (Montpellier, France). Our mission is to make the study of foundational texts, Classical Arabic, and exegesis (Tafsir) freely accessible to everyone without commercial ads or paywalls.",
      news1Date: "November 2026 • Release",
      news1Title: "Word-by-Word Audio Sync",
      news1Desc: "60fps synchronized recitation tracking across all 6,236 verses, paired with Tajweed color rules and pure black OLED night mode.",
      news2Date: "October 2026 • Resources",
      news2Title: "Tafsir & Translations in 8 Languages",
      news2Desc: "Study sheets in French, English, Spanish, Arabic, German, Italian, Indonesian, and Russian with direct verse search.",
      news3Date: "September 2026 • Open Access",
      news3Title: "Reading Planner & Mobile PWA",
      news3Desc: "Custom Khatm schedule (standard or revelation order) and quick mobile installation with no account required.",
      ctaStart: "Start Studying (Surah 1)",
      ctaMission: "Discover Our Mission",
      ctaNews: "2026 Updates",
      ctaContact: "Contact the Institute",
      footerSub: "Registered French Nonprofit Association (Loi 1901) • Free educational portal, zero commercial advertising (no AdSense)",
      footerAbout: "About & Mission",
      footerContact: "Contact & Volunteering",
      footerLegal: "Legal Notice & Privacy",
      footerMeta: "RNA: W343035331 • SIRET: 13288669800019 • Headquarters: Montpellier (34000), France (full postal address available upon request) • Contact: <a href=\"mailto:contact@corantafsir.com\" style=\"color:inherit;text-decoration:underline;\">contact@corantafsir.com</a>"
    },
    es: {
      brandShort: "Instituto Digital",
      badge1901: "Sin lucro · Sin anuncios",
      navHome: "Inicio",
      navSurahs: "114 Suras",
      navMission: "Misión",
      navNews: "Noticias 2026",
      navLegal: "Aviso legal",
      navContact: "Contacto",
      heroSub: "Portal educativo gratuito y sin anuncios · Editado por Institut Numérique Culture, Langues et Textes Fondamentaux (Ley 1901) <a href=\"/a-propos\">Nuestra misión →</a>",
      stripKicker: "Asociación sin ánimo de lucro (Ley 1901) • 100 % gratuito y sin anuncios",
      assoFullName: "Institut Numérique Culture, Langues et Textes Fondamentaux",
      missionDesc: "<strong>corantafsir.com</strong> es un portal educativo, lingüístico y cultural gratuito y sin publicidad editado por la asociación francesa sin ánimo de lucro <strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> (Montpellier, Francia). Nuestra misión es facilitar el acceso libre al estudio del Corán, el árabe clásico y el Tafsir.",
      news1Date: "Noviembre 2026 • Novedad",
      news1Title: "Audio sincronizado palabra por palabra",
      news1Desc: "Seguimiento visual a 60 fps en las 6 236 aleyas, con reglas de Tajwid y modo nocturno OLED negro puro.",
      news2Date: "Octubre 2026 • Recursos",
      news2Title: "Tafsir y traducciones en 8 idiomas",
      news2Desc: "Fichas pedagógicas en francés, inglés, español, árabe, alemán, italiano, indonesio y ruso con búsqueda directa.",
      news3Date: "Septiembre 2026 • Acceso libre",
      news3Title: "Planificador de lectura y PWA",
      news3Desc: "Seguimiento personalizado e instalación rápida en móvil para el estudio diario sin registro.",
      ctaStart: "Comenzar el estudio (Sura 1)",
      ctaMission: "Descubrir nuestra misión",
      ctaNews: "Noticias 2026",
      ctaContact: "Contactar al Instituto",
      footerSub: "Asociación francesa sin ánimo de lucro (Ley 1901) • Portal educativo gratuito, sin publicidad comercial (sin AdSense)",
      footerAbout: "Acerca de y Misión",
      footerContact: "Contacto y Voluntariado",
      footerLegal: "Aviso legal y Privacidad",
      footerMeta: "RNA: W343035331 • SIRET: 13288669800019 • Sede: Montpellier (34000), Francia (dirección postal completa bajo solicitud) • Contacto: <a href=\"mailto:contact@corantafsir.com\" style=\"color:inherit;text-decoration:underline;\">contact@corantafsir.com</a>"
    },
    ar: {
      brandShort: "المعهد الرقمي",
      badge1901: "غير ربحية · بدون إعلانات",
      navHome: "الرئيسية",
      navSurahs: "114 سورة",
      navMission: "رسالتنا",
      navNews: "مستجدات 2026",
      navLegal: "قانوني",
      navContact: "تواصل",
      heroSub: "بوابة تعليمية مجانية وخالية من الإعلانات · تصدرها جمعية المعهد الرقمي للثقافة واللغات (قانون 1901) <a href=\"/a-propos\">اكتشف رسالتنا ←</a>",
      stripKicker: "جمعية ثقافية غير ربحية (قانون 1901) • مجانية 100% وخالية من الإعلانات",
      assoFullName: "المعهد الرقمي للثقافة واللغات والنصوص الأساسية",
      missionDesc: "<strong>corantafsir.com</strong> بوابة تعليمية ولغوية وثقافية مجانية غير ربحية تصدرها جمعية <strong>Institut Numérique Culture, Langues et Textes Fondamentaux</strong> (مونبلييه، فرنسا). تهدف رسالتنا إلى إتاحة دراسة القرآن الكريم واللغة العربية والتفسير للجميع مجاناً دون إعلانات.",
      news1Date: "نوفمبر 2026 • تحديث",
      news1Title: "مزامنة صوتية دقيقة كلمة بكلمة",
      news1Desc: "تتبع بصري متزامن بسرعة 60 إطاراً في الثانية على جميع الآيات مع ألوان التجويد والوضع الليلي الأسود OLED.",
      news2Date: "أكتوبر 2026 • موارد",
      news2Title: "التفسير والترجمات بـ 8 لغات",
      news2Desc: "بطاقات تعليمية بـ 8 لغات مع البحث المباشر بالآية والتحليل اللغوي كلمة بكلمة.",
      news3Date: "سبتمبر 2026 • وصول مفتوح",
      news3Title: "مخطط الختمة وتطبيق الويب (PWA)",
      news3Desc: "تنظيم ورد القراءة اليومي وتثبيت البوابة على الهاتف مجاناً دون الحاجة إلى حساب.",
      ctaStart: "ابدأ الدراسة (سورة الفاتحة)",
      ctaMission: "اكتشف رسالتنا",
      ctaNews: "مستجدات 2026",
      ctaContact: "تواصل مع المعهد",
      footerSub: "جمعية فرنسية غير ربحية (قانون 1901) • بوابة تعليمية مجانية بدون إعلانات تجارية",
      footerAbout: "من نحن والرسالة",
      footerContact: "اتصل بنا والتطوع",
      footerLegal: "الشروط القانونية والخصوصية",
      footerMeta: "RNA: W343035331 • SIRET: 13288669800019 • المقر: مونبلييه (34000)، فرنسا (العنوان البريدي الكامل يُتاح عند الطلب) • البريد: <a href=\"mailto:contact@corantafsir.com\" style=\"color:inherit;text-decoration:underline;\">contact@corantafsir.com</a>"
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
    ['ctAssoNav', 'ctHeroAssoSub', 'missionAssociation', 'ctAssoFooter'].forEach(function(id){
      var el = document.getElementById(id);
      if (el) el.setAttribute('dir', rtl ? 'rtl' : 'ltr');
    });
  }

  if (typeof window.changerLangueAccueil === 'function' && !window.changerLangueAccueil.__ctWrappedV3) {
    var origFn = window.changerLangueAccueil;
    window.changerLangueAccueil = function(lang) {
      var res = origFn.apply(this, arguments);
      setTimeout(function(){ applyAssoLang(lang); }, 15);
      return res;
    };
    window.changerLangueAccueil.__ctWrappedV3 = true;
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

/* CT_HOME_AURORA_V1 */
(function () {
  if (window.__ctHomeAuroraV21) return;
  window.__ctHomeAuroraV21 = true;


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

    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var isMobAu = window.innerWidth <= 900;
    function mountCssAuroraFallback() {
      if (document.getElementById('ctAuroraCssFallback')) return;
      var d = document.createElement('div');
      d.id = 'ctAuroraCssFallback';
      d.setAttribute('aria-hidden', 'true');
      d.style.cssText = 'position:fixed;inset:0;z-index:-2;pointer-events:none;background:radial-gradient(ellipse 90% 55% at 22% 18%, rgba(16,185,129,0.28), transparent 62%), radial-gradient(ellipse 80% 50% at 78% 24%, rgba(6,182,212,0.22), transparent 60%), radial-gradient(ellipse 70% 45% at 50% 82%, rgba(15,23,42,0.55), transparent 70%);';
      document.body.insertBefore(d, document.body.firstChild);
    }
    if (isMobAu || reducedMotion) {
      mountCssAuroraFallback();
      return;
    }

    var canvas = document.createElement('canvas');
    canvas.id = 'ctAuroraCanvas';
    canvas.setAttribute('aria-hidden', 'true');
    document.body.insertBefore(canvas, document.body.firstChild);

    var glOpts = { alpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'low-power', failIfMajorPerformanceCaveat: true };
    var gl = canvas.getContext('webgl', glOpts) || canvas.getContext('experimental-webgl', glOpts);
    if (!gl) {
      canvas.remove();
      mountCssAuroraFallback();
      return;
    }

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
      '  vec2 uv = v_uv;',
      '  float aspect = u_res.x / max(u_res.y, 1.0);',
      '  float isPortrait = smoothstep(0.95, 0.68, aspect);',
      '  vec2 p = vec2((uv.x - 0.5) * max(aspect, 0.72), uv.y - 0.5);',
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
      '    // V56 : Emeraude dominant (~75-80%) sur toute la largeur + accent violet/magenta discret',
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
      '    // Voile emeraude a droite + legere touche amethyste/rubis',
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
      var isMob = w < 640;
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


  function bootHome() {
    syncAuroraThemeFlag();
    initProceduralAurora();
    initCinematicGlobalStars();
    document.addEventListener('click', function () { setTimeout(syncAuroraThemeFlag, 50); });
    document.addEventListener('touchend', function () { setTimeout(syncAuroraThemeFlag, 80); }, { passive: true });
    new MutationObserver(syncAuroraThemeFlag).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootHome);
  } else {
    bootHome();
  }
  setTimeout(syncAuroraThemeFlag, 250);
})();
/* END_CT_HOME_AURORA_V1 */

/* CT_SUN_MOON_ZFIX_V25 */
(function () {
  if (window.__ctSunMoonZFixV25) return;
  window.__ctSunMoonZFixV25 = true;

  function elevateOrbsOnly() {
    var nodes = document.querySelectorAll('div, span, img, svg');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      var r = el.getBoundingClientRect();
      // Ne touche JAMAIS un conteneur large/plein ecran qui cacherait l'aurore
      if (r.width < 28 || r.width > 260 || r.height < 28 || r.height > 260) continue;
      var idCls = ((el.id || '') + ' ' + (typeof el.className === 'string' ? el.className : '')).toLowerCase();
      var cs = window.getComputedStyle(el);
      var isOrb = /(^|[-_\s])(sun|moon|soleil|lune|flatearthsun|flatearthmoon)([-_\s]|$)/i.test(idCls) ||
                  ((cs.position === 'fixed' || cs.position === 'absolute') && cs.pointerEvents === 'none' && cs.borderRadius.indexOf('50%') !== -1);
      if (isOrb) {
        el.setAttribute('data-ct-orb', '1');
        el.style.setProperty('z-index', '2', 'important');
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', elevateOrbsOnly);
  } else {
    elevateOrbsOnly();
  }
  setTimeout(elevateOrbsOnly, 350);
})();
/* END_CT_SUN_MOON_ZFIX_V25 */
