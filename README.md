# Malatya Bootcamp — Tanıtım Sitesi

Araştırma temelli Malatya turizm / tanıtım projesi.

## Statik site (önerilen önizleme)

Çok sayfalı tanıtım sitesi — MongoDB gerektirmez:

| Sayfa | İçerik |
| ----- | ------ |
| `index.html` | Ana sayfa, şehir özeti, kayısı, öne çıkanlar |
| `yerler.html` | Arslantepe, Battalgazi, vadiler, müzeler, Nemrut |
| `mutfak.html` | Kayısılı kavurma, gırık, banık, tatlılar |
| `rehber.html` | Ulaşım, mevsim, şehir içi, 2 günlük plan |

```bash
python -m http.server 5500
```

Tarayıcı: http://127.0.0.1:5500

## Kaynaklar (özet)

- [Malatya Valiliği — Arslantepe](https://www.malatya.gov.tr/arslantepe-hoyugu)
- [Kültür ve Turizm İl Müdürlüğü — Gezilecek Yerler](https://malatya.ktb.gov.tr/TR-378938/gezilecek-yerler.html)
- [Kültür Portalı — Malatya Mutfağı](https://www.kulturportali.gov.tr/turkiye/malatya/neyenir/malatya-mutfagi)
- [Malatya Büyükşehir — Ulaşım](https://www.malatya.bel.tr/sayfa/sehrin-ulasimi)

## Express uygulaması

`wanderlust-mern-fullstack/` klasöründe yer listesi + auth + yorum sistemi vardır.
Malatya seed verisi `init/data.js` içindedir. Çalıştırmak için MongoDB Atlas, `.env` ve `npm install` gerekir (OneDrive senkron klasörlerinde `npm install` sorun çıkarabilir; yerel diske kopyalayın).

Detay: [wanderlust-mern-fullstack/README.md](wanderlust-mern-fullstack/README.md)
