const sampleListings = [
  {
    title: "Arslantepe Höyüğü",
    description:
      "UNESCO Dünya Mirası (2021). Orduzu’da MÖ 5000’lerden Bizans’a uzanan höyük; erken devletleşme izleriyle ünlü. Tanıtım ve Karşılama Merkezi 2025’te açıldı — höyük alanı restorasyon nedeniyle geçici kapalı olabilir.",
    image: {
      filename: "arslantepe",
      url: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?auto=format&fit=crop&w=1200&q=80",
    },
    price: 50,
    location: "Orduzu, Battalgazi",
    country: "Türkiye",
    geometry: { type: "Point", coordinates: [38.3611, 38.382] },
  },
  {
    title: "Battalgazi Ulu Camii",
    description:
      "13. yüzyıl Selçuklu mimarisiyle Eski Malatya’nın simgesi. Battalgazi’nin taş dokusu içinde mutlaka görülmesi gereken yapı.",
    image: {
      filename: "ulu-cami",
      url: "https://images.unsplash.com/photo-1528787269182-cef296f7c9e8?auto=format&fit=crop&w=1200&q=80",
    },
    price: 0,
    location: "Battalgazi, Malatya",
    country: "Türkiye",
    geometry: { type: "Point", coordinates: [38.3694, 38.4197] },
  },
  {
    title: "Silahtar Mustafa Paşa Kervansarayı",
    description:
      "Osmanlı ticaret yollarının izini taşıyan kervansaray. Battalgazi tarihî dokusunda Ulu Cami ile birlikte gezilir.",
    image: {
      filename: "kervansaray",
      url: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=80",
    },
    price: 0,
    location: "Battalgazi, Malatya",
    country: "Türkiye",
    geometry: { type: "Point", coordinates: [38.371, 38.421] },
  },
  {
    title: "Kayısı Bahçeleri",
    description:
      "Dünyanın kayısı başkentinde bahar çiçekleri ve yaz hasadı. Şehrin ekonomisi ve kimliğinin kalbi.",
    image: {
      filename: "kayisi-bahceleri",
      url: "https://images.unsplash.com/photo-1595475207225-428b62bda831?auto=format&fit=crop&w=1200&q=80",
    },
    price: 0,
    location: "Malatya",
    country: "Türkiye",
    geometry: { type: "Point", coordinates: [38.25, 38.32] },
  },
  {
    title: "Şire Pazarı",
    description:
      "Kuru kayısı, pestil, sucuk ve yerel ürünler için en bilinen alışveriş noktası. Hediyelik almak için ideal.",
    image: {
      filename: "sire-pazari",
      url: "https://images.unsplash.com/photo-1488459716781-31db52582fe9?auto=format&fit=crop&w=1200&q=80",
    },
    price: 0,
    location: "Malatya Merkez",
    country: "Türkiye",
    geometry: { type: "Point", coordinates: [38.315, 38.349] },
  },
  {
    title: "Levent Vadisi",
    description:
      "Akçadağ yönünde devasa kayalıklar ve seyir terasları. Doğa yürüyüşü ve fotoğraf için güçlü bir rota.",
    image: {
      filename: "levent-vadisi",
      url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80",
    },
    price: 0,
    location: "Akçadağ, Malatya",
    country: "Türkiye",
    geometry: { type: "Point", coordinates: [37.95, 38.15] },
  },
  {
    title: "Günpınar Şelalesi",
    description:
      "Darende’de yüksekten dökülen şelale. Serin hava ve doğa sesiyle kısa bir kaçamak için ideal.",
    image: {
      filename: "gunpinar",
      url: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?auto=format&fit=crop&w=1200&q=80",
    },
    price: 30,
    location: "Darende, Malatya",
    country: "Türkiye",
    geometry: { type: "Point", coordinates: [37.505, 38.55] },
  },
  {
    title: "Tohma Kanyonu",
    description:
      "Yürüyüş ve doğa fotoğrafı için saklı kanyon rotası. Günpınar ve Darende gezisiyle birleştirilebilir.",
    image: {
      filename: "tohma",
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
    },
    price: 0,
    location: "Darende / Kuluncak çevresi",
    country: "Türkiye",
    geometry: { type: "Point", coordinates: [37.55, 38.62] },
  },
  {
    title: "Beşkonaklar Etnografya Müzesi",
    description:
      "Osmanlı döneminden kalma konaklarda yerel yaşam ve kültür. Şehir merkezinde kısa bir kültür durağı.",
    image: {
      filename: "beskonaklar",
      url: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1200&q=80",
    },
    price: 40,
    location: "Malatya Merkez",
    country: "Türkiye",
    geometry: { type: "Point", coordinates: [38.316, 38.348] },
  },
  {
    title: "Malatya Kent / Arkeoloji Müzesi",
    description:
      "Arslantepe ve bölge höyüklerinden buluntular. Şehir tarihini kavramak için güçlü bir başlangıç noktası.",
    image: {
      filename: "kent-muzesi",
      url: "https://images.unsplash.com/photo-1566127444979-b3d2b654e3d7?auto=format&fit=crop&w=1200&q=80",
    },
    price: 25,
    location: "Malatya Merkez",
    country: "Türkiye",
    geometry: { type: "Point", coordinates: [38.3175, 38.3505] },
  },
  {
    title: "Nemrut Dağı",
    description:
      "Malatya’ya yakın UNESCO mirası. Kommagene heykelleri ve gün doğumu manzarasıyla unutulmaz bir günübirlik rota.",
    image: {
      filename: "nemrut",
      url: "https://images.unsplash.com/photo-1605649487212-47bdab064df7?auto=format&fit=crop&w=1200&q=80",
    },
    price: 100,
    location: "Adıyaman (Malatya yakını)",
    country: "Türkiye",
    geometry: { type: "Point", coordinates: [38.7635, 38.0365] },
  },
  {
    title: "Malatya Kalesi",
    description:
      "Şehir silüetine bakan tarihi nokta. Gün batımında manzara molası için tercih edilir.",
    image: {
      filename: "malatya-kalesi",
      url: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=1200&q=80",
    },
    price: 0,
    location: "Malatya Merkez",
    country: "Türkiye",
    geometry: { type: "Point", coordinates: [38.3095, 38.3552] },
  },
  {
    title: "Somuncu Baba Türbesi",
    description:
      "Darende’de manevi atmosferiyle bilinen ziyaret noktası. Günpınar gezisiyle birleştirilebilir.",
    image: {
      filename: "somuncu-baba",
      url: "https://images.unsplash.com/photo-1548783300-f9f4a3c0d2c2?auto=format&fit=crop&w=1200&q=80",
    },
    price: 0,
    location: "Darende, Malatya",
    country: "Türkiye",
    geometry: { type: "Point", coordinates: [37.515, 38.56] },
  },
  {
    title: "Yeşilyurt & Gündüzbey",
    description:
      "Şehrin yeşil yüzü. Kısa geziler, kahvaltı molaları ve dağ eteklerinde sakin bir gün.",
    image: {
      filename: "yesilyurt",
      url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1200&q=80",
    },
    price: 0,
    location: "Yeşilyurt, Malatya",
    country: "Türkiye",
    geometry: { type: "Point", coordinates: [38.25, 38.296] },
  },
];

module.exports = { data: sampleListings };
