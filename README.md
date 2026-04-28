# 💧 AquaTrace — Akıllı Su Ayak İzi Yönetim Portalı

Çevre bilimini modern web teknolojisiyle harmanlayan bir veri görselleştirme portalı.
Günlük tüketim alışkanlıklarınızın ardındaki **gizli su maliyetlerini** keşfedin.

---

## 📁 Proje Yapısı

```
aquatrace/
├── frontend/                   # React + Tailwind CSS
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx              # Üst navigasyon
│   │   │   ├── WaterDropIndicator.jsx  # Dinamik su damlası göstergesi
│   │   │   ├── WaterChart.jsx          # Chart.js haftalık grafik
│   │   │   └── ProductCard.jsx         # Ürün kartı bileşeni
│   │   ├── context/
│   │   │   └── CartContext.jsx         # Global sepet state yönetimi
│   │   ├── data/
│   │   │   └── products.js             # 34 ürün, su ayak izi verileri
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx           # Ana dashboard
│   │   │   ├── Search.jsx              # Autocomplete arama
│   │   │   ├── Cart.jsx                # Sanal sepet + akıllı öneriler
│   │   │   └── About.jsx               # Proje hakkında
│   │   ├── App.jsx
│   │   ├── index.js
│   │   └── index.css                   # Tailwind + custom sınıflar
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── package.json
│
└── backend/                    # Node.js + Express + MongoDB
    ├── controllers/
    │   ├── productController.js
    │   ├── cartController.js
    │   └── statsController.js
    ├── models/
    │   ├── Product.js
    │   └── Cart.js
    ├── routes/
    │   ├── products.js
    │   ├── cart.js
    │   └── stats.js
    ├── server.js
    ├── seed.js                 # Veritabanı başlangıç verileri
    ├── .env.example
    └── package.json
```

---

## 🚀 Kurulum ve Başlatma

### 1. Frontend

```bash
cd frontend
npm install
npm start
```

> Uygulama `http://localhost:3000` adresinde açılır.

### 2. Backend (isteğe bağlı)

```bash
cd backend

# .env dosyasını oluştur
cp .env.example .env
# MONGO_URI değerini düzenle

npm install
node seed.js      # Veritabanını doldur (ilk çalıştırmada)
npm run dev       # Geliştirme modu (nodemon)
# veya
npm start         # Production modu
```

> API `http://localhost:5000` adresinde çalışır.

---

## ✨ Özellikler

| Özellik | Açıklama |
|---|---|
| 💧 Dinamik Su Damlası | Limit yaklaştıkça mavi → sarı → kırmızı renk değişimi |
| 🔍 Akıllı Arama | Otomatik tamamlama + kategori/risk filtreleme |
| 🛒 Sanal Sepet | Ürün ekleme, adet güncelleme, toplam maliyet |
| 🤖 Akıllı Öneriler | Yüksek maliyetli ürünler için alternatif önerir |
| 📊 Haftalık Grafik | Chart.js ile haftalık su tüketim görseli |
| 📱 Responsive | Tailwind CSS ile mobil uyumlu tasarım |

---

## 🛠️ Tech Stack

**Frontend**
- React.js 18
- Tailwind CSS 3
- Chart.js + react-chartjs-2
- React Router v6
- Lucide React (ikonlar)

**Backend**
- Node.js + Express.js
- MongoDB + Mongoose
- CORS, Morgan, dotenv

---

## 📡 API Endpoints

| Method | Endpoint | Açıklama |
|---|---|---|
| GET | `/api/products` | Tüm ürünler (q, category, risk, sort parametreleri) |
| GET | `/api/products/:id` | Tek ürün |
| GET | `/api/products/categories` | Kategori listesi |
| GET | `/api/cart/:sessionId` | Sepeti getir |
| POST | `/api/cart/:sessionId/items` | Ürün ekle |
| PATCH | `/api/cart/:sessionId/items/:itemId` | Adet güncelle |
| DELETE | `/api/cart/:sessionId/items/:itemId` | Ürün sil |
| DELETE | `/api/cart/:sessionId` | Sepeti temizle |
| GET | `/api/stats/overview` | İstatistik özeti |
| GET | `/api/stats/top` | En yüksek/düşük su maliyetli ürünler |

---

## 🌍 Hedef Kitle

- **Öğrenci Toplulukları** — AWEB gibi teknolojiye duyarlı gruplar
- **Eğitim Kurumları** — Çevre bilinci dersleri
- **Bireysel Tüketiciler** — Sürdürülebilir alışveriş kararları

---

*AquaTrace — AWEB Öğrenci Topluluğu Projesi*
