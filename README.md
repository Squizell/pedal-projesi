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
| Sude Naz Altın | ![Sude Grid Garden](gorseller/grid-garden-yigit.png) |
| Melek Arslan | ![Melek Grid Garden](gorseller/grid-garden-yigit.png) |
| Mert Can Atalay | ![Mert Grid Garden](gorseller/grid-garden-yigit.png) |
| Yiğit Metin Manav | ![Yiğit Grid Garden](gorseller/grid-garden-yigit.png) |

## 11. hafta · Figma ana sayfa

**Figma bağlantısı:** https://www.figma.com/proto/hXa3EFBE1egesJel3bA6Yw/Bisiklet%C3%A7i-Pedal?t=ewFjKigqCrNqbVBh-1

### Tasarım ve kod yan yana (kartlar bölümü)

| Figma tasarımı | Canlı site |
|---|---|
| ![Figma kartlar](gorseller/figma-kartlar.png) | ![Site kartlar](gorseller/site-kartlar.png) |

## Doldurulacaklar

- [ ] **Yiğit:** Haftalık kiralama fiyatları (tabloda "Sorunuz*" yazıyor), çocuk bisikleti günlük fiyatı
- [ ] **Yiğit:** Tablodaki "Durum" sütunu örnek veridir; dükkânın gerçek durumuna göre güncellenecek
- [ ] **Mert:** İletişim sayfasında telefon, tam adres, çalışma saatleri (kesik çizgili alanlar)
- [ ] **Melek:** Varsa başka tamir hizmetleri (şimdilik yalnız lastik tamiri ve genel bakım var)
