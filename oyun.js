// "Bu Ses Kimin?" — hayvan sesi tahmin oyunu.
// Ses yalnız dokununca çıkar. Yanlışta ceza yok: ses bir daha çalar.

var HAYVANLAR = ["horoz", "ordek", "kurbaga", "kuzu", "inek"];

function karistir(liste, rastgele) {
  var l = liste.slice();
  for (var i = l.length - 1; i > 0; i--) {
    var j = Math.floor(rastgele() * (i + 1));
    var g = l[i]; l[i] = l[j]; l[j] = g;
  }
  return l;
}

// Beş tur: her hayvan bir kez doğru cevap; yanında iki başka hayvan.
function turlariKur(rastgele) {
  return karistir(HAYVANLAR, rastgele).map(function (dogru) {
    var digerleri = HAYVANLAR.filter(function (h) { return h !== dogru; });
    return { dogru: dogru, secenekler: karistir([dogru].concat(karistir(digerleri, rastgele).slice(0, 2)), rastgele) };
  });
}

if (typeof module !== "undefined") module.exports = { turlariKur: turlariKur };

if (typeof document !== "undefined") (function () {
  var kutu = document.querySelector("[data-oyun]");
  if (!kutu) return;

  var dil = (document.documentElement.lang || "tr").slice(0, 2);
  var METIN = {
    tr: { basla: "Oyuna başla", dinle: "Sesi dinle", tekrar: "Bir daha dinle", soru: "Bu ses kimin?", yanlis: "Bir daha dinleyelim mi?",
      dogru: "Evet!", sonraki: "Sıradaki ses", bitir: "Bitir", bitti: "Harika dinledin!", bittiAlt: "Beş hayvanın sesini de buldun.", yeniden: "Tekrar oyna", izle: "Bölümünü izle",
      sayac: "Ses", ad: { horoz: "Horoz", ordek: "Ördek", kurbaga: "Kurbağa", kuzu: "Kuzu", inek: "İnek" } },
    en: { basla: "Start the game", dinle: "Hear the sound", tekrar: "Hear it again", soru: "Who makes this sound?", yanlis: "Shall we listen again?",
      dogru: "Yes!", sonraki: "Next sound", bitir: "Finish", bitti: "Great listening!", bittiAlt: "You found all five animals.", yeniden: "Play again", izle: "Watch the episode",
      sayac: "Sound", ad: { horoz: "Rooster", ordek: "Duck", kurbaga: "Frog", kuzu: "Lamb", inek: "Cow" } },
    ru: { basla: "Начать игру", dinle: "Послушать звук", tekrar: "Послушать ещё раз", soru: "Чей это голос?", yanlis: "Послушаем ещё раз?",
      dogru: "Да!", sonraki: "Следующий звук", bitir: "Закончить", bitti: "Отлично слушаешь!", bittiAlt: "Все пять животных найдены.", yeniden: "Сыграть ещё", izle: "Смотреть серию",
      sayac: "Звук", ad: { horoz: "Петух", ordek: "Утка", kurbaga: "Лягушка", kuzu: "Ягнёнок", inek: "Корова" } }
  };
  var M = METIN[dil] || METIN.tr;
  var KOK = kutu.getAttribute("data-oyun") || "";
  var HOPARLOR = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 9v6h4l5 4.5v-15L7 9H3z"/><path fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" d="M15.5 8.5a5 5 0 0 1 0 7M18.2 6a8.6 8.6 0 0 1 0 12"/></svg>';

  var turlar = [], sira = 0, bekle = 0, cozuldu = false;
  var ses = new Audio(); ses.preload = "none";

  // Sayfada aynı anda tek ses: karakter klibi başlarsa oyun susar (canli.js aynı olayı dinler).
  function cal(ad) {
    clearTimeout(bekle);
    document.dispatchEvent(new CustomEvent("puki-ses", { detail: "oyun" }));
    ses.src = KOK + "medya/ses-" + ad + ".mp3";
    var s = ses.play(); if (s) s.catch(function () {});
  }
  document.addEventListener("puki-ses", function (e) { if (e.detail !== "oyun") { clearTimeout(bekle); ses.pause(); } });
  window.addEventListener("pagehide", function () { clearTimeout(bekle); ses.pause(); });

  function resim(h) { return '<img src="' + KOK + "img/hayvan-" + h + '.webp" alt="" width="400" height="400" draggable="false">'; }
  function odakla(secici) { var e = kutu.querySelector(secici); if (e) e.focus({ preventScroll: true }); }

  function giris() {
    kutu.innerHTML = '<div class="oyun-sira" aria-hidden="true">' + HAYVANLAR.map(resim).join("") + "</div>" +
      '<button type="button" class="dugme dugme-yt oyun-buyuk" data-basla>' + HOPARLOR + " " + M.basla + "</button>";
    kutu.querySelector("[data-basla]").addEventListener("click", basla);
  }

  function basla() { turlar = turlariKur(Math.random); sira = 0; tur(true); }

  function tur(calsin) {
    var t = turlar[sira]; cozuldu = false;
    kutu.innerHTML =
      '<p class="oyun-sayac" aria-label="' + M.sayac + " " + (sira + 1) + " / " + turlar.length + '">' +
        turlar.map(function (_, i) { return '<span class="' + (i < sira ? "dolu" : i === sira ? "simdi" : "") + '"></span>'; }).join("") + "</p>" +
      '<button type="button" class="dugme dugme-yt oyun-buyuk oyun-dinle" data-dinle>' + HOPARLOR + " <span>" + M.tekrar + "</span></button>" +
      '<p class="oyun-soz" role="status">' + M.soru + "</p>" +
      '<div class="oyun-secenekler">' + t.secenekler.map(function (h) {
        return '<button type="button" class="oyun-kart" data-hayvan="' + h + '" aria-label="' + M.ad[h] + '">' + resim(h) + "<span>" + M.ad[h] + "</span></button>";
      }).join("") + "</div>" +
      '<p class="oyun-alt"></p>';
    kutu.querySelector("[data-dinle]").addEventListener("click", function () { cal(t.dogru); });
    kutu.querySelectorAll(".oyun-kart").forEach(function (k) { k.addEventListener("click", function () { sec(k, t); }); });
    odakla("[data-dinle]");
    if (calsin) cal(t.dogru);
  }

  function sec(kart, t) {
    if (cozuldu || kart.classList.contains("degil")) return; // hızlı basmada aynı tur iki kez sayılmaz
    var soz = kutu.querySelector(".oyun-soz");
    if (kart.getAttribute("data-hayvan") !== t.dogru) {
      kart.classList.add("degil"); kart.setAttribute("aria-disabled", "true");
      soz.textContent = M.yanlis;
      clearTimeout(bekle); bekle = setTimeout(function () { cal(t.dogru); }, 900);
      return;
    }
    cozuldu = true; clearTimeout(bekle);
    kutu.querySelectorAll(".oyun-kart").forEach(function (k) { k.classList.add(k === kart ? "bildi" : "kenar"); k.setAttribute("aria-disabled", "true"); });
    kutu.querySelector(".oyun-sayac .simdi").className = "dolu";
    soz.textContent = M.dogru + " " + M.ad[t.dogru] + "!";
    cal("dogru");
    if (window.pukiYaprak) window.pukiYaprak(kart);
    var son = sira === turlar.length - 1;
    kutu.querySelector(".oyun-alt").innerHTML = '<button type="button" class="dugme dugme-acik oyun-sonraki">' + (son ? M.bitir : M.sonraki) + " →</button>";
    var d = kutu.querySelector(".oyun-sonraki");
    d.addEventListener("click", function () { if (son) bitir(); else { sira++; tur(true); } }, { once: true });
    d.focus({ preventScroll: true });
  }

  function bitir() {
    kutu.innerHTML = '<div class="oyun-sira oyun-sira-mutlu" aria-hidden="true">' + HAYVANLAR.map(resim).join("") + "</div>" +
      '<p class="oyun-soz" role="status">' + M.bitti + "</p><p>" + M.bittiAlt + "</p>" +
      '<div class="dugmeler" style="justify-content:center"><button type="button" class="dugme dugme-yt" data-basla>' + M.yeniden + "</button>" +
      '<a class="dugme dugme-acik" href="videolar.html#yjq0g7hHmaw">' + M.izle + "</a></div>";
    kutu.querySelector("[data-basla]").addEventListener("click", basla);
    if (window.pukiYaprak) window.pukiYaprak(kutu.querySelector(".oyun-sira"));
    odakla("[data-basla]");
  }

  giris();
})();
