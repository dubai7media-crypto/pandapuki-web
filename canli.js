// Canlı Bambu Tepesi — hareketli kapak, uçuşanlar, kaydırınca gelen kutular, konuşan karakterler.
// Bu dosya hiç çalışmasa da sayfadaki her şey görünür kalır.
(function () {
  var sakin = window.matchMedia("(prefers-reduced-motion: reduce)");
  var kok = document.documentElement;
  var dil = (kok.lang || "tr").slice(0, 2);
  var RENK = ["#e2483d", "#f5b921", "#1fb3a8", "#a97fd8", "#8ecb6c"];

  // ---- Kapak döngüsü ----
  var kapak = document.querySelector(".kapak-video");
  var tasarruf = navigator.connection && navigator.connection.saveData;
  function kapakOynat() {
    if (!kapak || sakin.matches || tasarruf || kok.classList.contains("durdu")) return;
    var s = kapak.play(); if (s) s.catch(function () {}); // telefon izin vermezse sabit resim kalır
  }
  if (kapak) {
    if ("IntersectionObserver" in window)
      new IntersectionObserver(function (g) { if (g[0].isIntersecting) kapakOynat(); else kapak.pause(); }).observe(kapak);
    else kapakOynat();

    var AD = { tr: ["Hareketi durdur", "Hareketi başlat"], en: ["Pause motion", "Play motion"], ru: ["Остановить движение", "Включить движение"] }[dil] || ["Hareketi durdur", "Hareketi başlat"];
    var dugme = document.createElement("button");
    dugme.type = "button"; dugme.className = "hareket-dugme";
    var ciz = function (durdu) {
      dugme.setAttribute("aria-label", AD[durdu ? 1 : 0]);
      dugme.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="' + (durdu ? "M7 4v16l13-8z" : "M6 4h4v16H6zM14 4h4v16h-4z") + '"/></svg>';
    };
    ciz(false);
    dugme.addEventListener("click", function () {
      var durdu = kok.classList.toggle("durdu"); ciz(durdu);
      if (durdu) kapak.pause(); else kapakOynat();
    });
    kapak.parentNode.appendChild(dugme);
  }

  // ---- Kelebekler ve yapraklar ----
  var ucusan = document.querySelector("[data-ucusan]");
  if (ucusan && !sakin.matches) {
    var h = "", KANAT = '<svg viewBox="0 0 20 30" aria-hidden="true"><path fill="currentColor" d="M20 15C18 3 7-2 2.5 3S4 16 20 15z"/><path fill="currentColor" opacity=".75" d="M20 15C8 14 3 21 6.5 26.5S18 26 20 15z"/><circle cx="8" cy="7" r="2.2" fill="#fff" opacity=".7"/></svg>';
    [[8, 12, 190, 40, 15, RENK[1]], [50, 5, -190, 50, 19, RENK[3]], [90, 10, -80, 60, 17, RENK[2]]].forEach(function (k, i) {
      h += '<div class="kelebek" style="left:' + k[0] + "%;top:" + k[1] + "%;--x:" + k[2] + "px;--y:" + k[3] + "px;--sure:" + k[4] + "s;--gecik:-" + i * 5 + "s;--renk:" + k[5] + '"><span>' + KANAT + '<div class="sag">' + KANAT + "</div><b></b></span></div>";
    });
    for (var i = 0; i < 7; i++)
      h += '<div class="yaprak" style="left:' + (4 + i * 14) + "%;--sure:" + (15 + (i * 3) % 7) + "s;--gecik:-" + i * 2.7 + "s;--renk:" + (i % 3 ? "#8ecb6c" : "#c9dc6a") + '"></div>';
    ucusan.innerHTML = h;
  }

  // ---- Doğru cevapta süzülen yapraklar (oyun.js çağırır) ----
  window.pukiYaprak = function (hedef) {
    if (sakin.matches || kok.classList.contains("durdu") || !hedef.animate) return;
    var k = hedef.getBoundingClientRect(), kutu = document.createElement("div");
    kutu.setAttribute("aria-hidden", "true");
    kutu.style.cssText = "position:fixed;inset:0;pointer-events:none;overflow:hidden;z-index:20";
    document.body.appendChild(kutu);
    for (var i = 0; i < 16; i++) {
      var y = document.createElement("i"), aci = (i / 16) * Math.PI * 2, u = 90 + (i % 4) * 34;
      y.style.cssText = "position:absolute;width:20px;height:11px;border-radius:0 100% 0 100%;background:" + RENK[i % 5] + ";left:" + (k.left + k.width / 2) + "px;top:" + (k.top + k.height / 2) + "px";
      kutu.appendChild(y);
      var x = Math.cos(aci) * u, d = Math.sin(aci) * u - 50;
      y.animate([
        { transform: "translate(0,0) scale(.4)", opacity: 0 },
        { transform: "translate(" + x + "px," + d + "px) rotate(" + i * 40 + "deg)", opacity: 1, offset: .35, easing: "ease-in" },
        { transform: "translate(" + x * 1.25 + "px," + (d + 210) + "px) rotate(" + (i * 40 + 200) + "deg)", opacity: 0 }
      ], { duration: 2200 + (i % 5) * 160, easing: "ease-out", fill: "both" });
    }
    setTimeout(function () { kutu.remove(); }, 3100);
  };

  // ---- Kaydırınca yumuşakça gelen kutular (ekranda zaten görünene dokunulmaz) ----
  if ("IntersectionObserver" in window && !sakin.matches) {
    var goz = new IntersectionObserver(function (girenler) {
      girenler.filter(function (g) { return g.isIntersecting; }).forEach(function (g, i) {
        goz.unobserve(g.target);
        g.target.style.setProperty("--gecik", Math.min(i, 4) * .12 + "s");
        g.target.classList.remove("gelecek"); g.target.classList.add("geldi");
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll(".deger, .kart, .oyun-kutu, .aile-kutular .sahne, .bolum h2").forEach(function (e) {
      if (e.getBoundingClientRect().top < window.innerHeight) return;
      e.classList.add("gelecek"); goz.observe(e);
    });
  }

  // ---- Konuşan karakterler ----
  document.querySelectorAll("[data-karakter]").forEach(function (sahne, sira) {
    var ad = "karakter-" + sira, video = null;
    function kapat() {
      if (!video) return;
      var v = video; video = null;
      sahne.classList.remove("oynuyor", "yukleniyor");
      v.pause(); setTimeout(function () { v.removeAttribute("src"); v.load(); v.remove(); }, 320);
    }
    sahne.addEventListener("click", function () {
      if (video) return kapat();
      document.dispatchEvent(new CustomEvent("puki-ses", { detail: ad })); // diğer sesler sussun
      var v = video = document.createElement("video");
      v.playsInline = true; v.setAttribute("playsinline", ""); v.src = sahne.getAttribute("data-klip");
      sahne.classList.add("yukleniyor");
      v.addEventListener("playing", function () { if (v === video) { sahne.classList.remove("yukleniyor"); sahne.classList.add("oynuyor"); } });
      v.addEventListener("ended", kapat);
      v.addEventListener("error", function () { if (v === video) kapat(); });
      sahne.insertBefore(v, sahne.querySelector(".sahne-dugme"));
      var s = v.play(); if (s) s.catch(function () { if (v === video) kapat(); });
    });
    document.addEventListener("puki-ses", function (e) { if (e.detail !== ad) kapat(); });
    window.addEventListener("pagehide", kapat);
  });
})();
