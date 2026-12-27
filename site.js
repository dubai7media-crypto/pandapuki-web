// Panda Puki ve Ailesi — küçük site betiği

// Telefon menüsü
document.querySelectorAll(".menu-dugme").forEach(function (d) {
  d.addEventListener("click", function () {
    var m = document.getElementById("menu");
    var acik = m.classList.toggle("acik");
    d.setAttribute("aria-expanded", acik ? "true" : "false");
  });
});

// Videoları listele (liste: videolar-listesi.js)
(function () {
  var dil = (document.documentElement.lang || "tr").slice(0, 2);
  var METIN = {
    tr: { yakinda: "İlk bölüm çok yakında!", haber: "Yeni bölümler yayınlandığında haber almak için YouTube kanalımıza abone olabilirsiniz.", abone: "YouTube'da abone ol", izle: "İzle" },
    en: { yakinda: "The first episode is coming soon!", haber: "Subscribe to our YouTube channel to hear when new episodes come out.", abone: "Subscribe on YouTube", izle: "Watch" },
    ru: { yakinda: "Первая серия совсем скоро!", haber: "Подпишитесь на наш YouTube-канал, чтобы узнать о выходе новых серий.", abone: "Подписаться на YouTube", izle: "Смотреть" }
  };
  if (!METIN[dil]) dil = "tr";
  var M = METIN[dil];
  var hedefler = document.querySelectorAll("[data-videolar]");
  if (!hedefler.length) return;
  var liste = (window.VIDEOLAR || []).filter(function (v) { return v && v.id; });

  hedefler.forEach(function (hedef) {
    var adet = parseInt(hedef.getAttribute("data-videolar"), 10) || liste.length;
    var secilen = liste.slice(0, adet);

    if (!secilen.length) {
      hedef.outerHTML =
        '<div class="bos-video">' +
        '<img src="/img/apple-touch-icon.png" alt="" width="140" height="140">' +
        "<h3>" + M.yakinda + "</h3>" +
        "<p>" + M.haber + "</p>" +
        '<a class="dugme dugme-yt" href="https://www.youtube.com/@pandapukitv?sub_confirmation=1" target="_blank" rel="noopener">' + M.abone + "</a>" +
        "</div>";
      document.querySelectorAll("[data-bos-gizle]").forEach(function (e) { e.hidden = true; });
      return;
    }

    hedef.innerHTML = secilen.map(function (v) {
      // İsteğe bağlı çeviri: baslik_en, aciklama_ru gibi alanlar; yoksa Türkçesi görünür
      var temiz = function (m) { return m.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); };
      var baslik = temiz(v["baslik_" + dil] || v.baslik || "Panda Puki ve Ailesi");
      var aciklama = temiz(v["aciklama_" + dil] || v.aciklama || "");
      return (
        '<article class="kart" id="' + temiz(v.id) + '">' +
        '<div class="video-kutu"><button type="button" class="video-ac" data-video="' + temiz(v.id) + '" aria-label="' + M.izle + ": " + baslik + '">' +
        '<img src="' + (v.kapak || "/img/og.jpg") + '" alt="" width="640" height="360" loading="lazy">' +
        '<span class="oynat" aria-hidden="true"></span></button></div>' +
        '<div class="kart-ic"><h3>' + baslik + "</h3>" + (aciklama ? "<p>" + aciklama + "</p>" : "") + "</div>" +
        "</article>"
      );
    }).join("");
  });

  // Kapağa dokununca oynatıcı açılır; o ana kadar YouTube'a hiçbir istek gitmez.
  document.querySelectorAll(".video-ac").forEach(function (d) {
    var id = d.getAttribute("data-video"), cerceve = null;
    d.addEventListener("click", function () {
      document.dispatchEvent(new CustomEvent("puki-ses", { detail: "video-" + id })); // diğer sesler sussun
      cerceve = document.createElement("iframe");
      cerceve.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?rel=0&autoplay=1&playsinline=1";
      cerceve.title = d.closest(".kart").querySelector("h3").textContent;
      cerceve.allow = "autoplay; accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
      cerceve.referrerPolicy = "strict-origin-when-cross-origin"; cerceve.allowFullscreen = true;
      d.hidden = true; d.parentNode.appendChild(cerceve); cerceve.focus();
    });
    document.addEventListener("puki-ses", function (e) {
      if (cerceve && e.detail !== "video-" + id) { cerceve.remove(); cerceve = null; d.hidden = false; }
    });
  });

  // videolar.html#<id> → o bölümün kartına git (kartlar sonradan oluştuğu için elle)
  var aranan = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1)));
  if (aranan && aranan.classList.contains("kart")) aranan.scrollIntoView({ block: "center" });
})();
