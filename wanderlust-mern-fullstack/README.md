# Malatya Tanıtım Sitesi

Malatya’nın gezilecek yerlerini keşfetmek, yorumlamak ve yeni noktalar eklemek için Node.js + Express + MongoDB + EJS ile hazırlanmış turizm rehberi.

## Özellikler

- Malatya’ya özel gezilecek yerler (kale, Battalgazi, kayısı bahçeleri, Arslantepe, Nemrut vb.)
- Yer ekleme / düzenleme / silme (CRUD)
- Kullanıcı kaydı ve giriş (Passport.js)
- Yorum ve puanlama
- Harita entegrasyonu (Mapbox)
- Görsel yükleme (Cloudinary)

## Kurulum

```bash
cd wanderlust-mern-fullstack
npm install
```

`.env` dosyası oluşturun:

```bash
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
MAP_TOKEN=your_mapbox_token
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_KEY=your_api_key
CLOUDINARY_SECRET=your_api_secret
```

Örnek verileri yüklemek için (yerel MongoDB):

```bash
node init/index.js
```

Uygulamayı başlatın:

```bash
npm start
```

Tarayıcıda: http://localhost:8080

## Rotalar

| Method | Route | Açıklama |
| ------ | ----- | -------- |
| GET | `/listings` | Tüm yerler |
| GET | `/listings/:id` | Yer detayı |
| POST | `/listings` | Yeni yer |
| PUT | `/listings/:id` | Güncelle |
| DELETE | `/listings/:id` | Sil |
