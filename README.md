# Visual Teacher

**Teknik bir konuyu ön bilgi gerektirmeden izlenebilen, adım adım ilerleyen etkileşimli bir görsel derse dönüştüren çok ajanlı yapay zekâ hattı.**

*A multi-agent AI pipeline that turns a technical topic into an interactive, step-by-step visual lesson.*

> Bu depo ürünün **ön gösterimidir**. Ders üretim hattının kaynak kodu kapalıdır; burada hattın ürettiği bir ders ve ekranları yer alır.

**[▶ Örnek dersi tarayıcıda aç](https://qdeizer.github.io/visual-teacher/demo/)**

![Max pooling dersi: üçüncü kadranın en büyüğü seçiliyor](media/01-kadran.jpg)

## Nasıl çalışır?

Konu tek bir Markdown dosyasıyla verilir. Gerisini birbirinin işini devralan ajanlar yapar:

1. **Senaryo.** Bir ajan konuyu ön bilgi istemeyen bir anlatıya çevirir: bölümler, adımlar, her adımda ekranda ne değişeceği.
2. **Sahne planı.** Senaryo, her adımda hangi nesnenin nerede duracağını ve nasıl hareket edeceğini söyleyen ayrıntılı bir plana dönüşür.
3. **Ders kodu.** Üretim ajanı dersi, ileri-geri sarılabilen tek bir zaman çizelgesi olarak yazar. Tüm değerler tek bir modelden türetilir; bu yüzden ders "başka değerlerle" yeniden kurulabilir.
4. **Otomatik kontrol.** Ders gerçek bir tarayıcıda açılır, her adımın karesi alınır; taşan yazı, üst üste binen nesne, boş sahne gibi hatalar ölçülür.
5. **Onarım.** Kontrol raporu üretim ajanına geri döner; ders kurallara uyana kadar düzeltilir.

Dersler ortak bir oynatıcıda çalışır: koyu sahne, bölüm şeridi, ileri/geri (→ ← boşluk), hız ayarı ve formüller için KaTeX.

## Ekranlar

| | |
|---|---|
| ![Girdi tablosu](media/02-tablo.jpg) | ![Tablo stride ile dört kadrana bölünüyor](media/05-bolme.jpg) |
| **Büyük resim.** Fotoğraftan sayı tablosuna; girdi 4×4 tablo. | **Bölme.** Pencere stride'a eşit olduğu için tablo örtüşmeden dört kadrana ayrılır. |
| ![Üçüncü kadran](media/06-ucuncu-kadran.jpg) | ![Çıktı tablosu tamamlandı](media/03-sonuc.jpg) |
| **Uygulama.** Her kadranın en büyüğü çıktı tablosundaki yerine yazılır. | **Sonuç.** 2×2 çıktı: 8, 4, 5, 9. |

![Tekrar kullanılacak tarif](media/04-tarif.jpg)

**Tarif.** Ders, öğrencinin başka bir tabloya uygulayabileceği dört adımlık bir tarifle biter.

## Sürümler

- **Visual Teacher (bu depo):** çok ajanlı hat; senaryo, sahne planı, kod, otomatik kontrol ve onarım.
- **[İlk sürüm](https://github.com/qDeizer/visual-teacher-v1):** tek ajan + hazır animasyon motoru; yapay zekâ yalnızca neyin hangi sırayla anlatılacağını kurgular. [Örnek dersleri](https://qdeizer.github.io/visual-teacher-v1/demo/).

---

Geliştiren: **Taha Arvas** · [LinkedIn](https://www.linkedin.com/in/taha-arvas/) · [GitHub](https://github.com/qDeizer)
