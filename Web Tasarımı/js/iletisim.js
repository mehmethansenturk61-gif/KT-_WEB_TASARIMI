/* =========================================================
   iletisim.js – İletişim formu doğrulama
   Gerçek sunucu olmadığı için form gönderilmez; alanlar
   kontrol edilir ve başarı mesajı gösterilir.
   ========================================================= */

const iletisimForm = document.getElementById("iletisim-form");
const basariMesaji = document.getElementById("form-basari");

// Bir alana hata yaz / hatayı temizle
function hataGoster(id, mesaj) {
  const alan = document.getElementById(id).closest(".alan");
  document.getElementById(id + "-hata").textContent = mesaj;
  alan.classList.toggle("hatali", mesaj !== "");
}

// Tüm alanları kontrol eder, hata yoksa true döndürür
function formuKontrolEt() {
  let gecerli = true;

  const ad = document.getElementById("ad").value.trim();
  const eposta = document.getElementById("eposta").value.trim();
  const telefon = document.getElementById("telefon").value.trim();
  const konu = document.getElementById("konu").value;
  const mesaj = document.getElementById("mesaj").value.trim();
  const kvkk = document.getElementById("kvkk").checked;

  if (ad.length < 3) {
    hataGoster("ad", "Lütfen adınızı ve soyadınızı yazın.");
    gecerli = false;
  } else {
    hataGoster("ad", "");
  }

  // Basit e-posta kontrolü: bir şey@bir şey.uzantı
  const epostaKalibi = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!epostaKalibi.test(eposta)) {
    hataGoster("eposta", "Geçerli bir e-posta adresi yazın.");
    gecerli = false;
  } else {
    hataGoster("eposta", "");
  }

  // Telefon isteğe bağlı; yazıldıysa en az 10 rakam olmalı
  const rakamlar = telefon.replace(/\D/g, "");
  if (telefon !== "" && rakamlar.length < 10) {
    hataGoster("telefon", "Telefon numarası en az 10 rakam olmalı.");
    gecerli = false;
  } else {
    hataGoster("telefon", "");
  }

  if (konu === "") {
    hataGoster("konu", "Lütfen bir konu seçin.");
    gecerli = false;
  } else {
    hataGoster("konu", "");
  }

  if (mesaj.length < 10) {
    hataGoster("mesaj", "Mesajınız en az 10 karakter olmalı.");
    gecerli = false;
  } else {
    hataGoster("mesaj", "");
  }

  if (!kvkk) {
    hataGoster("kvkk", "Devam etmek için onay kutusunu işaretleyin.");
    gecerli = false;
  } else {
    hataGoster("kvkk", "");
  }

  return gecerli;
}

iletisimForm.addEventListener("submit", function (e) {
  e.preventDefault();
  basariMesaji.hidden = true;

  if (formuKontrolEt()) {
    basariMesaji.hidden = false;
    iletisimForm.reset();
  } else {
    // İlk hatalı alana odaklan
    const ilkHata = iletisimForm.querySelector(".hatali input, .hatali select, .hatali textarea");
    if (ilkHata) {
      ilkHata.focus();
    }
  }
});
