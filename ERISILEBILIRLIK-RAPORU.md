# Bisikletçi Pedal · Erişilebilirlik raporu

Tarih: 13 Aralık 2026 · Sayfalar: Ana sayfa, Kiralama, Tamir, Hakkımızda, İletişim

> **Not (Lighthouse skoru):** Bu rapor, Lighthouse'un baktığı başlıklara göre Chromium ile yapılan denetimdir. Resmî Lighthouse skoru buraya **yazılmadı**; aşağıdaki "Lighthouse'u kendiniz çalıştırın" bölümündeki adımlarla alınan skor ve ekran görüntüsü teslimde eklenmelidir.

## 1. Müşterinin stil rehberi (CSS değişkenleri)

`ortak/stil.css` dosyasının başında tanımlıdır.

| Değişken | Değer | Kullanım |
|---|---|---|
| `--renk-ana` | `#0B4F8A` | Bağlantılar, çerçeveler |
| `--renk-koyu` | `#083A67` | Üst bant, tablo başlığı, alt bilgi |
| `--renk-vurgu` | `#F2A900` | Ana düğme, "Dolu" etiketi |
| `--renk-metin` | `#14213D` | Gövde metni |
| `--renk-zemin` | `#F3F6FA` | Kart ve bölüm zeminleri |
| `--font-baslik` | Nunito (yedek: Trebuchet MS, Segoe UI) | Başlıklar |
| `--font-metin` | Inter (yedek: system-ui, Segoe UI, Arial) | Gövde metni |

Diğer tüm renkler bu beş renkten türetilir; sayfalarda sabit renk kodu yoktur (nötr beyaz hariç).

## 2. Renk körü kullanıcılar için

- Müsait / Dolu: renk **+ simge (✔ / ✖) + yazı + çerçeve biçimi** (düz / kesik). Bilgi yalnız renkle verilmez.
- Kırmızı-yeşil çifti kullanılmaz. Müsait açık mavi-beyaz zeminli, Dolu koyu sarı zeminlidir; iki zemin gri tonda da birbirinden ayrılır.
- Menüde açık sayfa: renk + beyaz zemin + kalın alt çizgi + `aria-current="page"`.

## 3. Denetim sonuçları (5 sayfa, 360 px telefon genişliği)

| Kontrol | Sonuç |
|---|---|
| `lang="tr"`, `<title>`, viewport, `<main>` | 5/5 sayfada var |
| Sayfa başına tek `h1`, başlık sırası atlamıyor | Geçti |
| Görsellerde alt metin | Bilgi taşıyan görsel yok; süs SVG'si `aria-hidden` |
| Boş bağlantı / düğme | Yok |
| En düşük metin kontrastı | **7,95:1** (AA için gereken 4,5:1) |
| Yatay kaydırma (360 px) | Yok (yalnız tablo kendi kutusunda kaydırılır) |
| Dokunma hedefi (menü, düğmeler) | En az 44 px |
| Klavye | "İçeriğe geç" bağlantısı, belirgin odak çerçevesi, kaydırılabilir tablo `tabindex="0"` |

Kontrast hesapları (başlıca çiftler):

| Çift | Oran |
|---|---|
| Metin `#14213D` / beyaz | 15,97:1 |
| Bağlantı `#0B4F8A` / beyaz | 8,40:1 |
| Beyaz / üst bant `#083A67` | 11,59:1 |
| Düğme metni / sarı `#F2A900` | 7,95:1 |
| "Dolu" etiketi metni / sarı | 7,95:1 |
| "Müsait" etiketi metni `#083A67` / `#F3F6FA` | 10,70:1 |

## 4. Bilinen eksikler

- İletişim sayfasında telefon, tam adres ve çalışma saatleri henüz yok (kesik çizgili alanlar).
- Haftalık kiralama fiyatları verilmediği için tabloda "Sorunuz*" yazıyor.
- Durum sütunu örnek veridir.

## 5. Lighthouse sonucu (canlı sitede çalıştırılacak)

Aşağıdaki tablo canlı site açıldıktan sonra doldurulacak. Skorlar şu an boştur; uydurulmamıştır.

| Sayfa | Accessibility skoru (Mobile) | Lighthouse'un uyardığı maddeler | Düzeltme |
|---|---|---|---|
| Ana sayfa | EKLENECEK /100 | | |
| Kiralama | EKLENECEK /100 | | |
| Tamir | EKLENECEK /100 | | |
| Hakkımızda | EKLENECEK /100 | | |
| İletişim | EKLENECEK /100 | | |

### Nasıl çalıştırılır

1. Siteyi Chrome'da açın (XAMPP: `http://localhost/pedal/` ya da GitHub Pages adresi).
2. `F12` → **Lighthouse** sekmesi.
3. Yalnızca **Accessibility** kutusunu işaretleyin; **Mobile** seçin → **Analyze page load**.
4. Çıkan skorun ekran görüntüsünü alın; her sayfa için tekrarlayın (en az Ana sayfa ve Kiralama).
5. Lighthouse bir uyarı çıkarırsa (örneğin "Contrast" ya da "Links do not have a discernible name") ilgili sayfanın sahibine iletin; düzeltince `./birlestir.sh` ile final'i yenileyin.
