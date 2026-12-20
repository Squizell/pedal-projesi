# Bisikletçi Pedal · Web sitesi projesi

Bisiklet tamiri ve kiralama dükkânı için 5 sayfalık, telefonda rahat okunan, renk körü kullanıcılar için tasarlanmış site.

## Kim hangi dosyadan sorumlu?

| Kişi | Rol | Klasör / dosya |
|---|---|---|
| Sude Naz Altın | Ana sayfa + proje koordinasyonu | `1-sude-naz-altin_ana-sayfa/index.html` ve `ortak/stil.css` |
| Melek Arslan | Tamir hizmetleri | `2-melek-arslan_tamir/tamir.html` |
| Mert Can Atalay | Hakkımızda + İletişim | `3-mert-can-atalay_hakkimizda-iletisim/hakkimizda.html`, `iletisim.html` |
| Yiğit Metin Manav | Kiralama | `4-yigit-metin-manav_kiralama/kiralama.html` |

Herkes yalnızca kendi klasöründeki dosyayı düzenler. Ortak stil (`ortak/stil.css`) koordinatör Sude'nin sorumluluğundadır.

## Birleştirme (final proje)

Terminalde proje klasöründeyken:

```
./birlestir.sh
```

Betik dört klasördeki sayfaları ve ortak stili `final/` klasöründe toplar. `final/` tek başına çalışır; `final/index.html` dosyasını tarayıcıda açmanız yeterlidir. İnternete yüklerken yalnızca `final/` klasörünü yükleyin.

Bir sayfayı değiştirince betiği yeniden çalıştırın; `final/` her seferinde baştan oluşturulur (elle `final/` içinde değişiklik yapmayın).

Her sayfa, kendi klasöründen de tarayıcıda açılabilir (ortak stil `../ortak/` üzerinden gelir); menü bağlantıları ise `final/` klasöründeki sayfalara gider, bu yüzden önce bir kez `./birlestir.sh` çalıştırın.

## Renk körlüğü kuralları

- Bilgi yalnızca renkle verilmez: durumlar renk + simge + yazı ile gösterilir.
  - Müsait: mavi zemin, düz çerçeve, ✔ simgesi, "Müsait" yazısı
  - Dolu: turuncu zemin, kesik çerçeve, ✖ simgesi, "Dolu" yazısı
- Kırmızı-yeşil çifti kullanılmaz; mavi/turuncu ailesi kullanılır.
- Menüde açık sayfa renkle birlikte beyaz zemin ve kalın alt çizgiyle belirtilir.
- Metin kontrastları WCAG AA (en az 4.5:1) üzerindedir (kontrol sonuçları ayrıca raporlanmıştır).

## Stil rehberi (10. hafta)

5 renk ve 2 yazı tipi `ortak/stil.css` dosyasının başında CSS değişkeni olarak tanımlıdır (`--renk-ana`, `--renk-koyu`, `--renk-vurgu`, `--renk-metin`, `--renk-zemin`, `--font-baslik` = Nunito, `--font-metin` = Inter). Erişilebilirlik raporu: `ERISILEBILIRLIK-RAPORU.md`.

## 9. hafta · Kartlar Grid ile + Grid Garden

Kartlar `ortak/stil.css` içinde şu kuralla dizilir: `grid-template-columns: repeat(auto-fit, minmax(220px, 1fr))`. Telefonda 1, masaüstünde 3-4 sütun olur.

### Grid Garden son ekran görüntüleri

| Üye | Son ekran |
|---|---|
| Sude Naz Altın | ![EKLENECEK: Sude Grid Garden ekran görüntüsü](gorseller/grid-garden-sude.png) |
| Melek Arslan | ![EKLENECEK: Melek Grid Garden ekran görüntüsü](gorseller/grid-garden-melek.png) |
| Mert Can Atalay | ![EKLENECEK: Mert Grid Garden ekran görüntüsü](gorseller/grid-garden-mert.png) |
| Yiğit Metin Manav | ![Yiğit Grid Garden](gorseller/grid-garden-yigit.png) |

## 11. hafta · Figma ana sayfa

**Figma bağlantısı:** [Bisikletçi Pedal · Figma tasarımı](https://www.figma.com/design/hXa3EFBE1egesJel3bA6Yw/Bisikletçi-Pedal?t=qSuSt5q5XkjBJRCh-0)

### Tasarım ve kod yan yana (kartlar bölümü)

| Figma tasarımı | Canlı site |
|---|---|
| ![EKLENECEK: Figma kartlar bölümü ekran görüntüsü](gorseller/figma-kartlar.png) | ![EKLENECEK: Sitedeki kartlar bölümü ekran görüntüsü](gorseller/site-kartlar.png) |

## 12. hafta · Müşteri sitesinin denetimi (iletişim formu)

**Yöntem notu:** İki istemin çıktısı da Claude ile aynı sohbette üretildi. Kötü istemin çıktısı yalnızca o tek cümleye göre yazıldı. Denetimde otomatik tarayıcı testleri (Chromium ile 360 px telefon genişliği) ve kod okuma kullanıldı. Ekran okuyucuyla elle deneme yapılmadı.

### Kötü istem

> Bana bir iletişim formu yap.

### İyi istem

> Bisikletçi Pedal (sahil yolunda bisiklet tamir ve kiralama dükkânı) sitesi için statik bir iletişim formu bölümü yaz. Yalnızca HTML, CSS ve düz JavaScript; kütüphane ve sunucu kodu yok. Sayfa Türkçe, hedef kitle telefondan bakan gençler ve aileler; ortaklardan biri kırmızı-yeşil renk körü. Renkleri yalnızca ortak stil dosyasındaki `--renk-ana`, `--renk-koyu`, `--renk-vurgu`, `--renk-metin`, `--renk-zemin` değişkenlerinden al, hex renk yazma. Alanlar: ad soyad (en az 2 karakter), e-posta, konu (Kiralama sorusu / Tamir randevusu / Diğer), mesaj (10–500 karakter, karakter sayacı). Her alanın görünür label'ı olsun, doğru type ve autocomplete kullan. Hatalar yalnız renkle değil ⚠ simgesi + yazıyla verilsin; `aria-invalid`, `aria-describedby` ve hata özeti için `role="alert"` kullan. Geçerliyse ✔ "Mesajınız alındı" göster ve formu temizle. Girdiyi `innerHTML` ile basma. Dokunma hedefleri en az 44 px, 360 px'te yatay kaydırma olmasın, klavyeyle tam kullanılabilsin, odak çerçevesi görünsün.

### Denetim listesi ve puanlar (0 = kaldı, 0,5 = kısmen, 1 = geçti)

| # | Ölçüt | Kötü istem | İyi istem (ilk çıktı) | İyi istem (düzeltilmiş) |
|---|---|---|---|---|
| 1 | Her alanın etiketi `for`/`id` ile bağlı | 0 | 1 | 1 |
| 2 | Doğru `type` ve `autocomplete` | 0,5 | 1 | 1 |
| 3 | Zorunlu alanlar yazıyla belirtilmiş | 0 | 1 | 1 |
| 4 | Doğrulama kuralları çalışıyor (ad ≥ 2, e-posta biçimi, mesaj 10–500) | 0,5 | 0,5 | 1 |
| 5 | Hata simge + yazıyla (yalnız renk değil) | 0 | 1 | 1 |
| 6 | `aria-invalid` ve `aria-describedby` | 0 | 1 | 1 |
| 7 | Hata özeti `role="alert"` | 0 | 1 | 1 |
| 8 | Başarı ✔ + yazı, form temizleniyor | 0 | 1 | 1 |
| 9 | Girdi `innerHTML` ile basılmıyor | 1 | 1 | 1 |
| 10 | Renkler yalnız stil değişkenlerinden (hex yok) | 0 | 0,5 | 1 |
| 11 | 360 px'te yatay kaydırma yok, dokunma hedefi ≥ 44 px | 0 | 1 | 1 |
| 12 | Klavyeyle kullanım, görünür odak | 1 | 1 | 1 |
| 13 | İstenen tüm özellikler var (konu alanı, karakter sayacı) | 0 | 1 | 1 |
| | **Toplam (13 üzerinden)** | **3** | **12** | **13** |

**Karşılaştırma:** Kötü istem çalışan ama yalnızca işe yarar bir form üretti: etiketler alana bağlı değil (`for` yok), 400 px sabit genişlik 360 px telefonda yatay kaydırma çıkarıyor, renkler kodun içine yazılmış (`#007bff`, `#f4f4f4` …), hata mesajı, konu alanı ve karakter sayacı yok. İyi istem aynı işi proje kurallarına uyan, erişilebilir bir forma dönüştürdü; ama hatasız değildi.

| Kötü istem çıktısı (360 px) | İyi istem çıktısı (360 px) |
|---|---|
| ![Kötü istem](hafta-12/gorseller/kotu-istem-360px.png) | ![İyi istem](hafta-12/gorseller/iyi-istem-360px.png) |

### Denetim raporu: iyi istemin kodunda bulunan hatalar

| # | Hata | Nasıl bulundu | Düzeltme |
|---|---|---|---|
| 1 | CSS'te `background: #fff;` yazılmış; istemde "hex renk yazma" denmişti | Kodda `#` araması | `var(--bg)` kullanıldı |
| 2 | Karakter sayacında `aria-live="polite"`: ekran okuyucu her tuş vuruşunda sayıyı okur (yazmayı bozar) | Kod incelemesi (ekran okuyucuyla elle denenmedi) | `aria-live` sayaçtan kaldırıldı; gizli duyuru alanı yalnız 450. ve 501. karakterde bilgi veriyor |
| 3 | Boş alanlardan Tab ile geçerken henüz yazılmamış alanlarda hata çıkıyor (ad ve e-posta) | Otomatik test: boş formda iki kez Tab → iki hata göründü | `blur` olayında boş ve hatasız alan atlanıyor |
| 4 | `maxlength="500"` fazla karakteri sessizce kesiyor; "en fazla 500" kuralı hiç çalışmıyor (ölü kod) | Test: 600 karakter yazınca değer 500'de kaldı, hata yok | `maxlength` kaldırıldı; sayaç "520 / 500 · 20 karakter fazla" + ⚠ gösteriyor, gönderimde hata veriyor |
| 5 | Başarı mesajı kullanıcı yeni yazmaya başlayınca da ekranda kalıyor | Test: gönderdikten sonra `#ad` alanına yazınca mesaj görünür kaldı | Forma yazılınca başarı mesajı gizleniyor |

Düzeltmelerden sonra aynı testler tekrar çalıştırıldı: erken hata yok, sayaç ve hata mesajı doğru, başarı mesajı kalkıyor, sayfada JavaScript hatası yok, 360 px'te yatay kaydırma yok.

**Elle denenmesi gereken (otomatik test edilemedi):** Hata özeti gösterildiği anda odak ilk hatalı alana taşınıyor; ekran okuyucuyla özetin okunup okunmadığı gerçek cihazla doğrulanmalı.

Dosyalar: `hafta-12/` klasöründe üç sürüm var: `kotu-istem-ciktisi`, `iyi-istem-ilk-cikti`, `iyi-istem-duzeltilmis`. Düzeltilmiş form sitede `iletisim.html` sayfasında çalışıyor (kod: `ortak/stil.css` ve `3-mert-can-atalay_hakkimizda-iletisim/iletisim-formu.js`).

## Teslim kontrol listesi

Teslimden önce bu kutuların hepsi işaretlenmeli:

- [x] **Figma bağlantısı** yukarıdaki 11. hafta bölümüne yapıştırıldı (herkes açabilecek şekilde: "Anyone with the link").
- [ ] `gorseller/figma-kartlar.png` yüklendi (Figma'da kartlar bölümü → Export → PNG).
- [ ] `gorseller/site-kartlar.png` yüklendi (canlı sitede kartlar bölümü, aynı genişlikte ekran görüntüsü).
- [ ] Grid Garden son ekran görüntüleri `gorseller/grid-garden-sude.png`, `-melek.png`, `-mert.png` adlarıyla yüklendi (her üye kendi resmini ekler).
- [ ] Lighthouse erişilebilirlik skoru canlı sitede çalıştırılıp `ERISILEBILIRLIK-RAPORU.md` içindeki tabloya yazıldı.
- [ ] GitHub Pages açıldı ve canlı adres tarayıcıda açıldı; depo ve canlı adres ödev sayfasından teslim edildi.
- [ ] Depo ana sayfasında `final`, `ortak`, `hafta-12`, `gorseller` ve dört rol klasörü klasör olarak görünüyor (dosyalar düzleşmemiş).

Resim dosyaları aynı adlarla yüklenince yukarıdaki "EKLENECEK" yazılı resimler kendiliğinden görünür; README'yi tekrar düzenlemek gerekmez.

## Doldurulacaklar

- [ ] **Yiğit:** Haftalık kiralama fiyatları (tabloda "Sorunuz*" yazıyor), çocuk bisikleti günlük fiyatı
- [ ] **Yiğit:** Tablodaki "Durum" sütunu örnek veridir; dükkânın gerçek durumuna göre güncellenecek
- [ ] **Mert:** İletişim sayfasında telefon, tam adres, çalışma saatleri (kesik çizgili alanlar)
- [ ] **Melek:** Varsa başka tamir hizmetleri (şimdilik yalnız lastik tamiri ve genel bakım var)
