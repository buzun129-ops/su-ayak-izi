/**
 * AquaTrace — Veritabanı Seed Script
 * Çalıştırmak için: node seed.js
 */

const mongoose = require("mongoose");
const Product  = require("./models/Product");
require("dotenv").config();

const products = [
  // Et & Protein
  { name: "Dana Eti",      category: "Et & Protein", unit: "kg",    waterLiters: 15400, icon: "🥩", color: "#ef4444", risk: "high",   alt: "Mercimek" },
  { name: "Kuzu Eti",      category: "Et & Protein", unit: "kg",    waterLiters: 10400, icon: "🍖", color: "#f97316", risk: "high",   alt: "Tavuk"    },
  { name: "Domuz Eti",     category: "Et & Protein", unit: "kg",    waterLiters: 5990,  icon: "🥓", color: "#f97316", risk: "high",   alt: "Balık"    },
  { name: "Tavuk Eti",     category: "Et & Protein", unit: "kg",    waterLiters: 4325,  icon: "🍗", color: "#fbbf24", risk: "medium", alt: "Yumurta"  },
  { name: "Ton Balığı",    category: "Et & Protein", unit: "kg",    waterLiters: 2670,  icon: "🐟", color: "#fbbf24", risk: "medium", alt: "Fasulye"  },
  { name: "Yumurta",       category: "Et & Protein", unit: "adet",  waterLiters: 200,   icon: "🥚", color: "#34d399", risk: "low",    alt: null       },
  { name: "Mercimek",      category: "Et & Protein", unit: "kg",    waterLiters: 900,   icon: "🫘", color: "#34d399", risk: "low",    alt: null       },
  { name: "Nohut",         category: "Et & Protein", unit: "kg",    waterLiters: 1020,  icon: "🫘", color: "#34d399", risk: "low",    alt: null       },
  // Tahıl
  { name: "Pirinç",        category: "Tahıl",        unit: "kg",    waterLiters: 2500,  icon: "🍚", color: "#fbbf24", risk: "medium", alt: "Bulgur"   },
  { name: "Buğday Unu",    category: "Tahıl",        unit: "kg",    waterLiters: 1300,  icon: "🌾", color: "#fbbf24", risk: "medium", alt: "Çavdar Unu" },
  { name: "Ekmek",         category: "Tahıl",        unit: "adet",  waterLiters: 40,    icon: "🍞", color: "#34d399", risk: "low",    alt: null       },
  { name: "Makarna",       category: "Tahıl",        unit: "kg",    waterLiters: 1849,  icon: "🍝", color: "#fbbf24", risk: "medium", alt: "Bulgur"   },
  { name: "Bulgur",        category: "Tahıl",        unit: "kg",    waterLiters: 900,   icon: "🌾", color: "#34d399", risk: "low",    alt: null       },
  // Meyve & Sebze
  { name: "Elma",          category: "Meyve & Sebze", unit: "kg",   waterLiters: 822,   icon: "🍎", color: "#34d399", risk: "low",    alt: null       },
  { name: "Portakal",      category: "Meyve & Sebze", unit: "kg",   waterLiters: 560,   icon: "🍊", color: "#34d399", risk: "low",    alt: null       },
  { name: "Muz",           category: "Meyve & Sebze", unit: "kg",   waterLiters: 860,   icon: "🍌", color: "#34d399", risk: "low",    alt: null       },
  { name: "Avokado",       category: "Meyve & Sebze", unit: "adet", waterLiters: 320,   icon: "🥑", color: "#f97316", risk: "high",   alt: "Zeytin"   },
  { name: "Domates",       category: "Meyve & Sebze", unit: "kg",   waterLiters: 214,   icon: "🍅", color: "#34d399", risk: "low",    alt: null       },
  { name: "Patates",       category: "Meyve & Sebze", unit: "kg",   waterLiters: 287,   icon: "🥔", color: "#34d399", risk: "low",    alt: null       },
  { name: "Mısır",         category: "Meyve & Sebze", unit: "kg",   waterLiters: 1020,  icon: "🌽", color: "#34d399", risk: "low",    alt: null       },
  // İçecek
  { name: "Kahve (filtre)", category: "İçecek",       unit: "fincan", waterLiters: 140, icon: "☕", color: "#fbbf24", risk: "medium", alt: "Çay"      },
  { name: "Çay",           category: "İçecek",        unit: "bardak", waterLiters: 30,  icon: "🍵", color: "#34d399", risk: "low",    alt: null       },
  { name: "Bira",          category: "İçecek",        unit: "litre",  waterLiters: 298, icon: "🍺", color: "#34d399", risk: "low",    alt: null       },
  { name: "Şarap",         category: "İçecek",        unit: "litre",  waterLiters: 960, icon: "🍷", color: "#fbbf24", risk: "medium", alt: "Bira"     },
  { name: "Meyve Suyu",    category: "İçecek",        unit: "litre",  waterLiters: 1000, icon: "🧃", color: "#fbbf24", risk: "medium", alt: "Çay"     },
  // Tekstil
  { name: "Kot Pantolon",  category: "Tekstil",       unit: "adet",  waterLiters: 10000, icon: "👖", color: "#ef4444", risk: "high",  alt: "Keten Pantolon" },
  { name: "Pamuk T-Shirt", category: "Tekstil",       unit: "adet",  waterLiters: 2700,  icon: "👕", color: "#f97316", risk: "high",  alt: "Keten Gömlek"   },
  { name: "Deri Ayakkabı", category: "Tekstil",       unit: "çift",  waterLiters: 8000,  icon: "👞", color: "#ef4444", risk: "high",  alt: "Keten Ayakkabı" },
  { name: "Polyester Gömlek", category: "Tekstil",    unit: "adet",  waterLiters: 700,   icon: "👔", color: "#34d399", risk: "low",   alt: null             },
  { name: "Keten Pantolon",   category: "Tekstil",    unit: "adet",  waterLiters: 1000,  icon: "👗", color: "#34d399", risk: "low",   alt: null             },
  // Süt Ürünleri
  { name: "Süt",           category: "Süt Ürünleri",  unit: "litre", waterLiters: 1020, icon: "🥛", color: "#fbbf24", risk: "medium", alt: "Soya Sütü" },
  { name: "Peynir",        category: "Süt Ürünleri",  unit: "kg",    waterLiters: 5060, icon: "🧀", color: "#f97316", risk: "high",   alt: "Tofu"      },
  { name: "Tereyağı",      category: "Süt Ürünleri",  unit: "kg",    waterLiters: 5553, icon: "🧈", color: "#f97316", risk: "high",   alt: "Zeytinyağı" },
  { name: "Yoğurt",        category: "Süt Ürünleri",  unit: "kg",    waterLiters: 1080, icon: "🍶", color: "#fbbf24", risk: "medium", alt: "Soya Yoğurt" },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/aquatrace");
    console.log("✅ MongoDB bağlandı");

    await Product.deleteMany({});
    console.log("🗑️  Eski ürünler silindi");

    const inserted = await Product.insertMany(products);
    console.log(`🌱 ${inserted.length} ürün eklendi`);

    await mongoose.disconnect();
    console.log("✅ Seed tamamlandı!");
    process.exit(0);
  } catch (err) {
    console.error("❌ Seed hatası:", err);
    process.exit(1);
  }
}

seed();
