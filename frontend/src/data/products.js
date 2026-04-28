// Su ayak izi verileri (litre/kg veya litre/adet)
export const products = [
  // Gıda - Et
  { id: 1, name: "Dana Eti", category: "Et & Protein", unit: "kg", waterLiters: 15400, icon: "🥩", color: "#ef4444", risk: "high", alt: "Mercimek" },
  { id: 2, name: "Kuzu Eti", category: "Et & Protein", unit: "kg", waterLiters: 10400, icon: "🍖", color: "#f97316", risk: "high", alt: "Tavuk" },
  { id: 3, name: "Domuz Eti", category: "Et & Protein", unit: "kg", waterLiters: 5990, icon: "🥓", color: "#f97316", risk: "high", alt: "Balık" },
  { id: 4, name: "Tavuk Eti", category: "Et & Protein", unit: "kg", waterLiters: 4325, icon: "🍗", color: "#fbbf24", risk: "medium", alt: "Yumurta" },
  { id: 5, name: "Ton Balığı", category: "Et & Protein", unit: "kg", waterLiters: 2670, icon: "🐟", color: "#fbbf24", risk: "medium", alt: "Fasulye" },
  { id: 6, name: "Yumurta", category: "Et & Protein", unit: "adet", waterLiters: 200, icon: "🥚", color: "#34d399", risk: "low", alt: null },
  { id: 7, name: "Mercimek", category: "Et & Protein", unit: "kg", waterLiters: 900, icon: "🫘", color: "#34d399", risk: "low", alt: null },
  { id: 8, name: "Nohut", category: "Et & Protein", unit: "kg", waterLiters: 1020, icon: "🫘", color: "#34d399", risk: "low", alt: null },

  // Gıda - Tahıl
  { id: 9, name: "Pirinç", category: "Tahıl", unit: "kg", waterLiters: 2500, icon: "🍚", color: "#fbbf24", risk: "medium", alt: "Bulgur" },
  { id: 10, name: "Buğday Unu", category: "Tahıl", unit: "kg", waterLiters: 1300, icon: "🌾", color: "#fbbf24", risk: "medium", alt: "Çavdar Unu" },
  { id: 11, name: "Ekmek", category: "Tahıl", unit: "adet", waterLiters: 40, icon: "🍞", color: "#34d399", risk: "low", alt: null },
  { id: 12, name: "Makarna", category: "Tahıl", unit: "kg", waterLiters: 1849, icon: "🍝", color: "#fbbf24", risk: "medium", alt: "Bulgur" },
  { id: 13, name: "Bulgur", category: "Tahıl", unit: "kg", waterLiters: 900, icon: "🌾", color: "#34d399", risk: "low", alt: null },

  // Gıda - Meyve & Sebze
  { id: 14, name: "Elma", category: "Meyve & Sebze", unit: "kg", waterLiters: 822, icon: "🍎", color: "#34d399", risk: "low", alt: null },
  { id: 15, name: "Portakal", category: "Meyve & Sebze", unit: "kg", waterLiters: 560, icon: "🍊", color: "#34d399", risk: "low", alt: null },
  { id: 16, name: "Muz", category: "Meyve & Sebze", unit: "kg", waterLiters: 860, icon: "🍌", color: "#34d399", risk: "low", alt: null },
  { id: 17, name: "Avokado", category: "Meyve & Sebze", unit: "adet", waterLiters: 320, icon: "🥑", color: "#f97316", risk: "high", alt: "Zeytin" },
  { id: 18, name: "Domates", category: "Meyve & Sebze", unit: "kg", waterLiters: 214, icon: "🍅", color: "#34d399", risk: "low", alt: null },
  { id: 19, name: "Patates", category: "Meyve & Sebze", unit: "kg", waterLiters: 287, icon: "🥔", color: "#34d399", risk: "low", alt: null },
  { id: 20, name: "Mısır", category: "Meyve & Sebze", unit: "kg", waterLiters: 1020, icon: "🌽", color: "#34d399", risk: "low", alt: null },

  // İçecekler
  { id: 21, name: "Kahve (filtre)", category: "İçecek", unit: "fincan", waterLiters: 140, icon: "☕", color: "#fbbf24", risk: "medium", alt: "Çay" },
  { id: 22, name: "Çay", category: "İçecek", unit: "bardak", waterLiters: 30, icon: "🍵", color: "#34d399", risk: "low", alt: null },
  { id: 23, name: "Bira", category: "İçecek", unit: "litre", waterLiters: 298, icon: "🍺", color: "#34d399", risk: "low", alt: null },
  { id: 24, name: "Şarap", category: "İçecek", unit: "litre", waterLiters: 960, icon: "🍷", color: "#fbbf24", risk: "medium", alt: "Bira" },
  { id: 25, name: "Meyve Suyu", category: "İçecek", unit: "litre", waterLiters: 1000, icon: "🧃", color: "#fbbf24", risk: "medium", alt: "Çay" },

  // Tekstil
  { id: 26, name: "Kot Pantolon", category: "Tekstil", unit: "adet", waterLiters: 10000, icon: "👖", color: "#ef4444", risk: "high", alt: "Keten Pantolon" },
  { id: 27, name: "Pamuk T-Shirt", category: "Tekstil", unit: "adet", waterLiters: 2700, icon: "👕", color: "#f97316", risk: "high", alt: "Keten Gömlek" },
  { id: 28, name: "Deri Ayakkabı", category: "Tekstil", unit: "çift", waterLiters: 8000, icon: "👞", color: "#ef4444", risk: "high", alt: "Keten Ayakkabı" },
  { id: 29, name: "Polyester Gömlek", category: "Tekstil", unit: "adet", waterLiters: 700, icon: "👔", color: "#34d399", risk: "low", alt: null },
  { id: 30, name: "Keten Pantolon", category: "Tekstil", unit: "adet", waterLiters: 1000, icon: "👗", color: "#34d399", risk: "low", alt: null },

  // Süt Ürünleri
  { id: 31, name: "Süt", category: "Süt Ürünleri", unit: "litre", waterLiters: 1020, icon: "🥛", color: "#fbbf24", risk: "medium", alt: "Soya Sütü" },
  { id: 32, name: "Peynir", category: "Süt Ürünleri", unit: "kg", waterLiters: 5060, icon: "🧀", color: "#f97316", risk: "high", alt: "Tofu" },
  { id: 33, name: "Tereyağı", category: "Süt Ürünleri", unit: "kg", waterLiters: 5553, icon: "🧈", color: "#f97316", risk: "high", alt: "Zeytinyağı" },
  { id: 34, name: "Yoğurt", category: "Süt Ürünleri", unit: "kg", waterLiters: 1080, icon: "🍶", color: "#fbbf24", risk: "medium", alt: "Soya Yoğurt" },
];

export const DAILY_LIMIT = 3785; // Kişi başı önerilen günlük su ayak izi (litre)
export const WORLD_AVERAGE_DAILY = 5000; // Dünya ortalaması günlük su tüketimi

export const categories = [...new Set(products.map((p) => p.category))];

export const getRiskColor = (risk) => {
  if (risk === "high")   return { text: "text-danger-400",  bg: "bg-danger-500/15",  border: "border-danger-500/30"  };
  if (risk === "medium") return { text: "text-warn-400",    bg: "bg-warn-500/15",    border: "border-warn-500/30"    };
  return                        { text: "text-safe-400",    bg: "bg-safe-500/15",    border: "border-safe-500/30"    };
};

export const getRiskLabel = (risk) => {
  if (risk === "high")   return "Yüksek";
  if (risk === "medium") return "Orta";
  return                        "Düşük";
};

export const formatWater = (liters) => {
  if (liters >= 1000) return `${(liters / 1000).toFixed(1)}K L`;
  return `${liters} L`;
};
