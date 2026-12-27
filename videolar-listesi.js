// ============================================================
//  VİDEO LİSTESİ — yeni bölüm çıkınca buraya bir satır ekleyin.
//
//  "id" = YouTube adresindeki kod. Örnek:
//    https://www.youtube.com/watch?v=AbC123xYz  →  id: "AbC123xYz"
//    https://youtu.be/AbC123xYz                 →  id: "AbC123xYz"
//  "kapak" = bölümün kapak resmi (640×360 jpg, img klasöründe). Yoksa genel resim görünür.
//
//  İsteğe bağlı: baslik_en / aciklama_en, baslik_ru / aciklama_ru (yoksa Türkçesi görünür).
//  En yeni bölümü EN ÜSTE yazın. Ana sayfada ilk 2 video görünür.
//  Liste boşsa sitede "İlk bölüm çok yakında!" yazar.
// ============================================================

window.VIDEOLAR = [
  { id: "1hHkwUgUrT4", kapak: "/img/bolum-3.jpg",
    baslik: "Pıtı Pıtı! Nini Uyuyor", aciklama: "Puki, Nini uyanmasın diye parmak ucunda yürümeyi öğreniyor. Birlikte sayıyoruz, sonunda fısıltı ninnisi var.",
    baslik_en: "Tiptoe, Tiptoe! Nini Is Asleep", aciklama_en: "Puki learns to walk on tiptoe so Nini won't wake up. We count together and finish with a whispered lullaby.",
    baslik_ru: "На цыпочках! Нини спит", aciklama_ru: "Пуки учится ходить на цыпочках, чтобы не разбудить Нини. Считаем вместе, а в конце — колыбельная шёпотом." },
  { id: "yjq0g7hHmaw", kapak: "/img/bolum-2.jpg",
    baslik: "Bu Ses Kimin?", aciklama: "Puki ve Baba Bobi dere kenarında piknikte. Hayvanları seslerinden tahmin ediyoruz, sonra şarkılarını söylüyoruz.",
    baslik_en: "Who Makes This Sound?", aciklama_en: "Puki and Dad Bobi are having a picnic by the stream. We guess the animals by their sounds, then sing their song.",
    baslik_ru: "Чей это голос?", aciklama_ru: "Пуки и папа Боби на пикнике у ручья. Угадываем животных по голосам, а потом поём про них песенку." },
  { id: "1nc9_tzEk-0", kapak: "/img/bolum-1.jpg",
    baslik: "Bahçede Neler Var?", aciklama: "Anne Lili'nin bahçesinde sebzeleri tahmin ediyoruz. Sonunda sebze şarkısı var.",
    baslik_en: "What's in the Garden?", aciklama_en: "We guess the vegetables in Mom Lili's garden and finish with the vegetable song.",
    baslik_ru: "Что растёт в саду?", aciklama_ru: "Угадываем овощи в саду мамы Лили, а в конце поём песенку про овощи." },
  { id: "rl0k1kDPzEc", kapak: "/img/bolum-0.jpg",
    baslik: "Panda Ailesiyle Tanışalım!", aciklama: "Puki, Nini, Anne Lili ve Baba Bobi şarkıyla kendilerini tanıtıyor.",
    baslik_en: "Meet the Panda Family!", aciklama_en: "Puki, Nini, Mom Lili and Dad Bobi introduce themselves with a song.",
    baslik_ru: "Знакомьтесь, семья панд!", aciklama_ru: "Пуки, Нини, мама Лили и папа Боби знакомятся с вами в песенке." },
];
