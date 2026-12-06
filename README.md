# KTÜ Resmî Web Sitesi Tasarım Projesi

Web Tasarımı dersi kapsamında Karadeniz Teknik Üniversitesi web sitesinin kendi tasarımımızla yeniden yapılmış hâlidir. ktu.edu.tr'nin kaynak kodu kopyalanmamıştır; yalnızca içerik (birimler, haberler, sayılar, iletişim bilgileri) KTÜ'ye aittir.

- **Canlı site (GitHub Pages):** _teslim günü eklenecek_
- **Depo:** _teslim günü eklenecek_

## Grup bilgileri

| Grup No | 1 |
|---|---|

| Ad Soyad | Öğrenci No | Görevleri |
|---|---|---|
| Çınar Alioğlu | 452730 | _…_ |
| Mehmethan Şentürk | 462301 | _…_ |

## Sayfalar

| Sayfa | Dosya | Türü | İçerik |
|---|---|---|---|
| Ana sayfa | `index.html` | — | Header, hero video, 6 seçmeli bölüm, footer |
| Tarihçe | `tarihce.html` | Kurumsal tanıtım | Kuruluş, zaman çizelgesi, amblem, bugünkü KTÜ |
| Programını Bul | `programlar.html` | Arama / filtreleme | Ada, fakülteye ve türe göre program arama |
| İletişim | `iletisim.html` | Form | İletişim bilgileri, doğrulamalı form, harita |

### Ana sayfa bölümleri

- **Zorunlu:** Header (logo + menü), hero video, footer (iletişim bilgileri)
- **Seçmeli (6 adet):** Hızlı erişim, Haberler, Sayılarla KTÜ (sayaç animasyonlu), Duyurular, Fakülteler vitrini, Aday öğrenci bandı
- **Ek:** Açılır menü (Kurumsal, Akademik), mobilde hamburger menü

## Klasör yapısı

```
/
├── index.html
├── tarihce.html
├── programlar.html
├── iletisim.html
├── README.md
├── css/
│   └── style.css        # Tüm sayfaların tek stil dosyası
├── js/
│   ├── main.js          # Menü, header, video butonu, sayaçlar, animasyonlar
│   ├── programlar.js    # Programını Bul filtreleme
│   └── iletisim.js      # Form doğrulama
├── img/                 # Logo, amblem ve videodan alınmış kareler
└── video/
    └── ktu-tanitim.mp4  # Hero videosu (sessiz, ~6,6 MB)
```

## Teknik notlar

- Semantik HTML5 etiketleri kullanıldı: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<address>`, `<time>`.
- Tüm stiller harici `css/style.css` dosyasında; inline CSS yok.
- Düzen Flexbox ve CSS Grid ile kuruldu. Kırılım noktaları: 1080px, 920px, 600px.
- Hero video `<video autoplay muted loop playsinline>` ile proje klasöründen oynatılır (YouTube gömme yok). Video üstündeki koyu katman yazının okunaklı olmasını sağlar. Videoyu durdurma butonu ve "hareketi azalt" tercihi desteklenir.
- Hazır şablon kullanılmadı.

## Kurumsal kimlik uyumu

Tasarım, **KTÜ Kurumsal Kimlik Rehberi**'ne göre hazırlandı ([ktu.edu.tr/kimlik](https://www.ktu.edu.tr/kimlik)).

| Öğe | Rehberdeki karşılığı | Sitede kullanımı |
|---|---|---|
| Kurumsal renk | Pantone 2188C – `#003B64` | Header, footer, başlıklar, butonlar |
| 1955 grisi | Pantone Cool Gray 7C – `#919498` | Logo yılı, ikincil öğeler |
| Gümüş | Pantone Silver 10077C – `#64676A` | Açıklama metinleri |
| Altın (yardımcı) | Pantone 7751C – `#C7B247` | İnce vurgu çizgileri, sayılar |
| Fakülteler rengi | Pantone 7627C – `#A12123` | Fakülte kartları, lisans rozetleri |
| Enstitüler rengi | Pantone 7579C – `#D7501C` | Birim özeti |
| MYO / YO rengi | Pantone 2007C – `#DDA11E` | Birim özeti, önlisans rozetleri |
| Logo | Logo A (Tr), pozitif ve negatif kullanım | `img/logo-ktu.svg`, `img/logo-ktu-beyaz.svg` |
| Amblem | Amblem | `img/amblem.svg` (sekme simgesi) |
| Grafik öğe | Çeyrek yay motifi | `.yay` sınıfı (bölüm köşeleri) |
| Yazı karakteri | Hurme Geometric Sans (başlık: Bold/Black, metin: Regular) | Outfit ile ikame edildi |

Logo ve amblem, rehberin PDF dosyasındaki vektör çizimden SVG olarak çıkarıldı; oranları ve renkleri değiştirilmedi, amblemin içi renklendirilmedi.

## Kullanılan kütüphaneler ve harici kaynaklar

- **Google Fonts:** Outfit (kurumsal yazı karakteri Hurme Geometric Sans'ın web için ücretsiz yerine kullanılan geometrik sans fontu; bilgisayarda Hurme yüklüyse önce o kullanılır)
- **Google Haritalar:** İletişim sayfasındaki harita (iframe)
- CSS/JS kütüphanesi (Bootstrap, jQuery vb.) kullanılmadı.

## Video ve görsel kaynakları

- **Hero videosu:** [KTÜ | Kampüs Turu | 4K](https://www.youtube.com/watch?v=asuHZ8T4mT0) (YouTube). Video proje klasörüne indirilerek kullanıldı, YouTube'dan gömülmedi; sesi kaldırıldı.
- **Görseller (`img/`):** Hero videosundan alınan kareler.
- **Logo ve amblem:** KTÜ Kurumsal Kimlik Rehberi.
- **İçerik:** Haberler, duyurular, sayılar ve iletişim bilgileri [ktu.edu.tr](https://www.ktu.edu.tr/) (Kasım 2026); tarihçe bilgileri KTÜ tanıtım dokümanı.

## Yapay zekâ kullanımı

| Araç | Bölüm | Amaç |
|---|---|---|
| Claude (Anthropic) | Tasarım önerileri | Üç tasarım yönü önerdi, grup "Lacivert kurumsal" yönünü seçti |
| Claude (Anthropic) | HTML, CSS, JS | Sayfaların ilk kod taslağını oluşturdu; kod grup tarafından incelenip düzenlendi |
| Claude (Anthropic) | Video / görsel | Videonun sesini kaldırdı, videodan görsel kareler çıkardı |
| Claude (Anthropic) | Kurumsal kimlik revizyonu | Rehberdeki renk, logo, yazı karakteri ve yay motifini siteye uyguladı; logoyu rehberden SVG olarak çıkardı |

## Yerelde çalıştırma

Klasördeki `index.html` dosyasını tarayıcıda açmanız yeterlidir. Teslim günü dosyalar GitHub'a sürükle-bırak ile yüklenir ve *Settings → Pages → Branch: main* ile yayına alınır.
