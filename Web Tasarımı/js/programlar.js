/* =========================================================
   programlar.js – "Programını Bul" sayfası
   Program listesi bir dizide tutulur; arama kutusu ve
   açılır listeler değiştikçe liste filtrelenip yeniden çizilir.
   ========================================================= */

// Fakülte kısa adları (URL'de ?fakulte=... olarak kullanılır)
const fakulteler = {
  dis: "Diş Hekimliği Fakültesi",
  eczacilik: "Eczacılık Fakültesi",
  edebiyat: "Edebiyat Fakültesi",
  fen: "Fen Fakültesi",
  iibf: "İktisadi ve İdari Bilimler Fakültesi",
  mimarlik: "Mimarlık Fakültesi",
  muhendislik: "Mühendislik Fakültesi",
  of: "Of Teknoloji Fakültesi",
  orman: "Orman Fakültesi",
  saglik: "Sağlık Bilimleri Fakültesi",
  surmene: "Sürmene Deniz Bilimleri Fakültesi",
  tip: "Tıp Fakültesi",
  myo: "Meslek Yüksekokulları"
};

// Program verisi: ad, fakülte kısa adı, tür, süre
const programlar = [
  { ad: "Bilgisayar Mühendisliği", fakulte: "muhendislik", tur: "Lisans", sure: 4 },
  { ad: "Elektrik-Elektronik Mühendisliği", fakulte: "muhendislik", tur: "Lisans", sure: 4 },
  { ad: "Endüstri Mühendisliği", fakulte: "muhendislik", tur: "Lisans", sure: 4 },
  { ad: "Harita Mühendisliği", fakulte: "muhendislik", tur: "Lisans", sure: 4 },
  { ad: "İnşaat Mühendisliği", fakulte: "muhendislik", tur: "Lisans", sure: 4 },
  { ad: "Jeofizik Mühendisliği", fakulte: "muhendislik", tur: "Lisans", sure: 4 },
  { ad: "Jeoloji Mühendisliği", fakulte: "muhendislik", tur: "Lisans", sure: 4 },
  { ad: "Maden Mühendisliği", fakulte: "muhendislik", tur: "Lisans", sure: 4 },
  { ad: "Makine Mühendisliği", fakulte: "muhendislik", tur: "Lisans", sure: 4 },
  { ad: "Metalurji ve Malzeme Mühendisliği", fakulte: "muhendislik", tur: "Lisans", sure: 4 },
  { ad: "Mimarlık", fakulte: "mimarlik", tur: "Lisans", sure: 4 },
  { ad: "İç Mimarlık", fakulte: "mimarlik", tur: "Lisans", sure: 4 },
  { ad: "Şehir ve Bölge Planlama", fakulte: "mimarlik", tur: "Lisans", sure: 4 },
  { ad: "Matematik", fakulte: "fen", tur: "Lisans", sure: 4 },
  { ad: "Fizik", fakulte: "fen", tur: "Lisans", sure: 4 },
  { ad: "Kimya", fakulte: "fen", tur: "Lisans", sure: 4 },
  { ad: "Biyoloji", fakulte: "fen", tur: "Lisans", sure: 4 },
  { ad: "Moleküler Biyoloji ve Genetik", fakulte: "fen", tur: "Lisans", sure: 4 },
  { ad: "İstatistik ve Bilgisayar Bilimleri", fakulte: "fen", tur: "Lisans", sure: 4 },
  { ad: "İktisat", fakulte: "iibf", tur: "Lisans", sure: 4 },
  { ad: "İşletme", fakulte: "iibf", tur: "Lisans", sure: 4 },
  { ad: "Kamu Yönetimi", fakulte: "iibf", tur: "Lisans", sure: 4 },
  { ad: "Uluslararası İlişkiler", fakulte: "iibf", tur: "Lisans", sure: 4 },
  { ad: "Ekonometri", fakulte: "iibf", tur: "Lisans", sure: 4 },
  { ad: "Çalışma Ekonomisi ve Endüstri İlişkileri", fakulte: "iibf", tur: "Lisans", sure: 4 },
  { ad: "Yönetim Bilişim Sistemleri", fakulte: "iibf", tur: "Lisans", sure: 4 },
  { ad: "Türk Dili ve Edebiyatı", fakulte: "edebiyat", tur: "Lisans", sure: 4 },
  { ad: "Tarih", fakulte: "edebiyat", tur: "Lisans", sure: 4 },
  { ad: "Sosyoloji", fakulte: "edebiyat", tur: "Lisans", sure: 4 },
  { ad: "Psikoloji", fakulte: "edebiyat", tur: "Lisans", sure: 4 },
  { ad: "Orman Mühendisliği", fakulte: "orman", tur: "Lisans", sure: 4 },
  { ad: "Orman Endüstri Mühendisliği", fakulte: "orman", tur: "Lisans", sure: 4 },
  { ad: "Peyzaj Mimarlığı", fakulte: "orman", tur: "Lisans", sure: 4 },
  { ad: "Tıp", fakulte: "tip", tur: "Lisans", sure: 6 },
  { ad: "Diş Hekimliği", fakulte: "dis", tur: "Lisans", sure: 5 },
  { ad: "Eczacılık", fakulte: "eczacilik", tur: "Lisans", sure: 5 },
  { ad: "Hemşirelik", fakulte: "saglik", tur: "Lisans", sure: 4 },
  { ad: "Beslenme ve Diyetetik", fakulte: "saglik", tur: "Lisans", sure: 4 },
  { ad: "Yazılım Mühendisliği", fakulte: "of", tur: "Lisans", sure: 4 },
  { ad: "Enerji Sistemleri Mühendisliği", fakulte: "of", tur: "Lisans", sure: 4 },
  { ad: "Deniz Ulaştırma İşletme Mühendisliği", fakulte: "surmene", tur: "Lisans", sure: 4 },
  { ad: "Gemi İnşaatı ve Gemi Makineleri Mühendisliği", fakulte: "surmene", tur: "Lisans", sure: 4 },
  { ad: "Balıkçılık Teknolojisi Mühendisliği", fakulte: "surmene", tur: "Lisans", sure: 4 },
  { ad: "Bilgisayar Programcılığı", fakulte: "myo", tur: "Önlisans", sure: 2 },
  { ad: "Muhasebe ve Vergi Uygulamaları", fakulte: "myo", tur: "Önlisans", sure: 2 },
  { ad: "Tıbbi Laboratuvar Teknikleri", fakulte: "myo", tur: "Önlisans", sure: 2 },
  { ad: "İlk ve Acil Yardım", fakulte: "myo", tur: "Önlisans", sure: 2 },
  { ad: "Ormancılık ve Orman Ürünleri", fakulte: "myo", tur: "Önlisans", sure: 2 }
];

// Sayfadaki öğeler
const aramaKutusu = document.getElementById("arama");
const fakulteSecim = document.getElementById("fakulte");
const turSecim = document.getElementById("tur");
const liste = document.getElementById("program-listesi");
const sonucSayisi = document.getElementById("sonuc-sayisi");
const sonucYok = document.getElementById("sonuc-yok");
const temizleButon = document.getElementById("temizle");
const form = document.getElementById("filtre-form");

// Fakülte açılır listesini doldur
Object.keys(fakulteler).forEach(function (kod) {
  const secenek = document.createElement("option");
  secenek.value = kod;
  secenek.textContent = fakulteler[kod];
  fakulteSecim.appendChild(secenek);
});

// Ana sayfadaki fakülte kartından gelindiyse (?fakulte=muhendislik) o fakülteyi seç
const urlFakulte = new URLSearchParams(window.location.search).get("fakulte");
if (urlFakulte && fakulteler[urlFakulte]) {
  fakulteSecim.value = urlFakulte;
}

// Türkçe karakterlere duyarlı küçük harfe çevirme (İ/ı sorunu için)
function kucult(metin) {
  return metin.toLocaleLowerCase("tr-TR");
}

// Listeyi filtrele ve ekrana çiz
function listele() {
  const aranan = kucult(aramaKutusu.value.trim());
  const fakulte = fakulteSecim.value;
  const tur = turSecim.value;

  const sonuc = programlar.filter(function (p) {
    const adUygun = kucult(p.ad).includes(aranan);
    const fakulteUygun = fakulte === "" || p.fakulte === fakulte;
    const turUygun = tur === "" || p.tur === tur;
    return adUygun && fakulteUygun && turUygun;
  });

  liste.innerHTML = "";
  sonuc.forEach(function (p) {
    const li = document.createElement("li");
    li.className = "program-kart";
    const rozetSinif = p.tur === "Önlisans" ? "rozet rozet--onlisans" : "rozet";
    li.innerHTML =
      '<span class="' + rozetSinif + '">' + p.tur + "</span>" +
      "<h3>" + p.ad + "</h3>" +
      "<p>" + fakulteler[p.fakulte] + "</p>" +
      "<p>Öğrenim süresi: " + p.sure + " yıl</p>";
    liste.appendChild(li);
  });

  sonucSayisi.innerHTML = "<strong>" + sonuc.length + "</strong> program listeleniyor";
  sonucYok.hidden = sonuc.length > 0;
}

// Her değişiklikte listeyi güncelle
aramaKutusu.addEventListener("input", listele);
fakulteSecim.addEventListener("change", listele);
turSecim.addEventListener("change", listele);

// Enter'a basılınca sayfanın yenilenmesini engelle
form.addEventListener("submit", function (e) {
  e.preventDefault();
});

temizleButon.addEventListener("click", function () {
  form.reset();
  history.replaceState(null, "", "programlar.html");
  listele();
});

// Sayfa açılınca ilk listeyi çiz
listele();
