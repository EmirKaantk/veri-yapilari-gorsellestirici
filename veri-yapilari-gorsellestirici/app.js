const YAPILAR = {
  stack: {
    ekle: "Push", cikar: "Pop",
    aciklama: "LIFO: son giren ilk çıkar. Ekleme ve çıkarma tepeden yapılır.",
  },
  queue: {
    ekle: "Enqueue", cikar: "Dequeue",
    aciklama: "FIFO: ilk giren ilk çıkar. Arkadan eklenir, önden çıkarılır.",
  },
};
const SINIR = 10;
const veriler = { stack: [], queue: [] };
const $ = id => document.getElementById(id);

function ciz(yeniVar = false) {
  const tur = $("tur").value;
  const dizi = veriler[tur];
  $("ekle").textContent = YAPILAR[tur].ekle;
  $("cikar").textContent = YAPILAR[tur].cikar;
  $("aciklama").textContent = YAPILAR[tur].aciklama;
  $("alan").className = tur;
  $("alan").replaceChildren(...dizi.map((deger, i) => {
    const kutu = document.createElement("div");
    kutu.className = "kutu";
    kutu.textContent = deger;
    if (!(yeniVar && i === dizi.length - 1)) kutu.style.animation = "none";
    const etiketler = [];
    if (tur === "stack" && i === dizi.length - 1) etiketler.push("tepe");
    if (tur === "queue" && i === 0) etiketler.push("ön");
    if (tur === "queue" && i === dizi.length - 1) etiketler.push("arka");
    if (etiketler.length) {
      const etiket = document.createElement("small");
      etiket.textContent = etiketler.join(" / ");
      kutu.append(etiket);
    }
    return kutu;
  }));
}

$("form").addEventListener("submit", e => {
  e.preventDefault();
  const dizi = veriler[$("tur").value];
  const deger = $("deger").value.trim();
  if (!deger) { $("mesaj").textContent = "Önce bir değer yaz."; return; }
  if (dizi.length >= SINIR) { $("mesaj").textContent = "Yapı dolu (overflow)."; return; }
  dizi.push(deger);
  $("mesaj").textContent = `${deger} eklendi.`;
  $("deger").value = "";
  $("deger").focus();
  ciz(true);
});

$("cikar").addEventListener("click", () => {
  const tur = $("tur").value;
  const dizi = veriler[tur];
  if (!dizi.length) { $("mesaj").textContent = "Yapı boş (underflow)."; return; }
  const cikan = tur === "stack" ? dizi.pop() : dizi.shift();
  $("mesaj").textContent = `${cikan} çıkarıldı.`;
  ciz();
});

$("temizle").addEventListener("click", () => {
  veriler[$("tur").value].length = 0;
  $("mesaj").textContent = "Temizlendi.";
  ciz();
});

$("tur").addEventListener("change", () => { $("mesaj").textContent = ""; ciz(); });
ciz();
