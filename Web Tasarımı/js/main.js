/* =========================================================
   main.js – Tüm sayfalarda ortak çalışan kodlar
   1) Mobil menü   2) Açılır menüler   3) Header kaydırma
   4) Hero video kontrolü   5) Sayaç animasyonu
   6) Kaydırınca beliren öğeler   7) Footer yılı
   ========================================================= */

document.addEventListener("DOMContentLoaded", function () {
  const header = document.getElementById("site-header");
  const menuButon = document.getElementById("menu-buton");

  /* ---------- 1) Mobil menü (hamburger) ---------- */
  menuButon.addEventListener("click", function () {
    const acikMi = header.classList.toggle("menu-acik");
    menuButon.setAttribute("aria-expanded", acikMi);
    menuButon.setAttribute("aria-label", acikMi ? "Menüyü kapat" : "Menüyü aç");
  });

  // Menüdeki bir linke tıklanınca mobil menüyü kapat
  document.querySelectorAll(".ana-menu a").forEach(function (link) {
    link.addEventListener("click", function () {
      header.classList.remove("menu-acik");
      menuButon.setAttribute("aria-expanded", "false");
    });
  });

  /* ---------- 2) Açılır (dropdown) menüler ----------
     Masaüstünde fareyle üzerine gelince CSS açar.
     Mobilde ve klavyede ise tıklayınca "acik" sınıfı eklenir. */
  document.querySelectorAll(".alt-tetik").forEach(function (tetik) {
    tetik.addEventListener("click", function () {
      const li = tetik.parentElement;
      const acikMi = li.classList.toggle("acik");
      tetik.setAttribute("aria-expanded", acikMi);
    });
  });

  // Menü dışına tıklanınca açık alt menüleri kapat
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".acilir")) {
      document.querySelectorAll(".acilir.acik").forEach(function (li) {
        li.classList.remove("acik");
        li.querySelector(".alt-tetik").setAttribute("aria-expanded", "false");
      });
    }
  });

  /* ---------- 3) Header: ana sayfada kaydırınca koyulaşır ---------- */
  function headerGuncelle() {
    header.classList.toggle("kaydirildi", window.scrollY > 40);
  }
  if (header.classList.contains("site-header--seffaf")) {
    headerGuncelle();
    window.addEventListener("scroll", headerGuncelle);
  }

  /* ---------- 4) Hero video: durdur / oynat butonu ---------- */
  const video = document.getElementById("hero-video");
  const videoButon = document.getElementById("video-kontrol");

  if (video && videoButon) {
    // Bazı tarayıcılar autoplay'i engelleyebilir; sessiz olduğu için tekrar dener
    video.muted = true;
    const oynat = video.play();
    if (oynat !== undefined) {
      oynat.catch(function () {
        videoButonGuncelle();
      });
    }

    // Kullanıcı "hareketi azalt" ayarını açtıysa videoyu başlatma
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.pause();
    }

    videoButon.addEventListener("click", function () {
      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
    });

    video.addEventListener("play", videoButonGuncelle);
    video.addEventListener("pause", videoButonGuncelle);

    function videoButonGuncelle() {
      if (video.paused) {
        videoButon.textContent = "▶ Videoyu oynat";
        videoButon.setAttribute("aria-pressed", "true");
      } else {
        videoButon.textContent = "❚❚ Videoyu durdur";
        videoButon.setAttribute("aria-pressed", "false");
      }
    }
  }

  /* ---------- 5) Sayılarla KTÜ: sayaç animasyonu ---------- */
  const sayilar = document.querySelectorAll("[data-hedef]");

  function sayacBaslat(el) {
    const hedef = Number(el.dataset.hedef);
    const sure = 1600; // milisaniye
    const baslangic = performance.now();

    function adim(simdi) {
      const ilerleme = Math.min((simdi - baslangic) / sure, 1);
      // Sona doğru yavaşlayan hareket (ease-out)
      const yumusak = 1 - Math.pow(1 - ilerleme, 3);
      el.textContent = Math.round(hedef * yumusak).toLocaleString("tr-TR");
      if (ilerleme < 1) {
        requestAnimationFrame(adim);
      }
    }
    requestAnimationFrame(adim);
  }

  /* ---------- 6) Kaydırınca beliren öğeler ---------- */
  const belirOgeler = document.querySelectorAll(".belir");

  if ("IntersectionObserver" in window) {
    const gozlemci = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (girdi) {
        if (girdi.isIntersecting) {
          girdi.target.classList.add("gorunur");
          gozlemci.unobserve(girdi.target);
        }
      });
    }, { threshold: 0.15 });
    belirOgeler.forEach(function (el) { gozlemci.observe(el); });

    const sayacGozlemci = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (girdi) {
        if (girdi.isIntersecting) {
          sayacBaslat(girdi.target);
          sayacGozlemci.unobserve(girdi.target);
        }
      });
    }, { threshold: 0.5 });
    sayilar.forEach(function (el) { sayacGozlemci.observe(el); });
  } else {
    // Eski tarayıcılarda her şeyi doğrudan göster
    belirOgeler.forEach(function (el) { el.classList.add("gorunur"); });
  }

  /* ---------- 7) Footer'daki yılı otomatik yaz ---------- */
  const yil = document.getElementById("yil");
  if (yil) {
    yil.textContent = new Date().getFullYear();
  }
});
