import React from "react";
import { Link } from "react-router-dom";
import { Droplets, TrendingDown, Search, ShoppingCart, Zap } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import WaterDropIndicator from "../components/WaterDropIndicator";
import WaterChart from "../components/WaterChart";
import ProductCard from "../components/ProductCard";
import { products, formatWater, DAILY_LIMIT } from "../data/products";

const topHighRisk = products.filter((p) => p.risk === "high").slice(0, 4);
const topLowRisk  = products.filter((p) => p.risk === "low" ).slice(0, 4);

export default function Dashboard() {
  const { status, totalUsage, suggestions } = useCart();
  const { isDark } = useTheme();
  const saved = Math.max(0, DAILY_LIMIT - totalUsage);

  const h1Cls  = isDark ? "text-white"     : "text-gray-900";
  const subCls = isDark ? "text-water-500" : "text-water-500";
  const secCls = isDark ? "text-water-300" : "text-water-600";
  const statLabelCls = isDark ? "text-water-500" : "text-water-500";
  const statValCls   = isDark ? "text-white"     : "text-gray-800";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Hero */}
      <div className="text-center space-y-4 py-6">
        <div className="inline-flex items-center gap-2 badge badge-safe mb-2">
          <Droplets size={11} />
          Su Ayak İzi Takibi
        </div>
        <h1 className={`font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl leading-tight ${h1Cls}`}>
          Her Ürünün<br />
          <span className="text-water-500">Gizli Su Maliyeti</span>
        </h1>
        <p className={`text-base max-w-xl mx-auto font-body leading-relaxed ${subCls}`}>
          Tüketim alışkanlıklarınızın su ayak izini keşfedin.
          Daha akıllı seçimlerle gezegeni koru.
        </p>
        <div className="flex flex-wrap justify-center gap-3 mt-2">
          <Link to="/search" className="btn-primary flex items-center gap-2">
            <Search size={16} /> Ürün Ara
          </Link>
          <Link to="/cart" className="btn-ghost flex items-center gap-2">
            <ShoppingCart size={16} /> Sepetim
          </Link>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <WaterDropIndicator />
        </div>
        <div className="lg:col-span-2 space-y-4">
          {/* Stat pills */}
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <div className="stat-card group hover:-translate-y-1 hover:border-water-500/60 hover:shadow-water-glow transition-all duration-300 cursor-default">
              <Droplets size={16} className="text-water-400 group-hover:scale-110 transition-transform duration-300" />
              <p className={`text-[10px] sm:text-xs font-body ${statLabelCls}`}>Bugün Kullanılan</p>
              <p className={`font-mono font-bold text-sm sm:text-lg ${statValCls}`}>
                {totalUsage.toLocaleString("tr-TR")} L
              </p>
            </div>
            <div className="stat-card group hover:-translate-y-1 hover:border-safe-500/50 transition-all duration-300 cursor-default">
              <TrendingDown size={16} className="text-safe-400 group-hover:scale-110 transition-transform duration-300" />
              <p className={`text-[10px] sm:text-xs font-body ${statLabelCls}`}>Pot. Tasarruf</p>
              <p className="text-safe-400 font-mono font-bold text-sm sm:text-lg">
                {suggestions.reduce((s, g) => s + g.saving, 0).toLocaleString("tr-TR")} L
              </p>
            </div>
            <div className="stat-card group hover:-translate-y-1 hover:border-warn-500/50 transition-all duration-300 cursor-default">
              <Zap size={16} className="text-warn-400 group-hover:scale-110 transition-transform duration-300" />
              <p className={`text-[10px] sm:text-xs font-body ${statLabelCls}`}>Kalan Bütçe</p>
              <p className="text-warn-400 font-mono font-bold text-sm sm:text-lg">
                {saved.toLocaleString("tr-TR")} L
              </p>
            </div>
          </div>

          {/* Chart */}
          <WaterChart />
        </div>
      </div>

      {/* High risk section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className={`font-display font-bold text-xl ${h1Cls}`}>Yüksek Su Maliyetli Ürünler</h2>
            <p className={`text-sm font-body mt-0.5 ${subCls}`}>Dikkatli tüketin</p>
          </div>
          <Link to="/search" className={`text-sm font-body font-medium hover:text-water-400 transition-colors ${secCls}`}>
            Tümünü Gör →
          </Link>
        </div>
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4">
          {topHighRisk.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>

      {/* Low risk section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className={`font-display font-bold text-xl ${h1Cls}`}>Sürdürülebilir Seçenekler</h2>
            <p className={`text-sm font-body mt-0.5 ${subCls}`}>Daha az su tüketir</p>
          </div>
          <Link to="/search" className={`text-sm font-body font-medium hover:text-water-400 transition-colors ${secCls}`}>
            Tümünü Gör →
          </Link>
        </div>
        <div className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-4">
          {topLowRisk.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>

      {/* Suggestions */}
      {suggestions.length > 0 && (
        <div className={`glass-card p-6 border-l-4 border-safe-500`}>
          <h3 className={`font-display font-bold text-lg mb-3 ${h1Cls}`}>
            💡 Akıllı Öneriler
          </h3>
          <div className="space-y-2">
            {suggestions.map((s, i) => (
              <div key={i} className={`text-sm font-body flex items-center gap-2 ${subCls}`}>
                <span className="text-warn-400">→</span>
                <span className={isDark ? "text-water-300" : "text-water-700"}>
                  <strong>{s.from}</strong> yerine <strong>{s.to}</strong> tercih ederek yaklaşık{" "}
                  <span className="text-safe-400 font-mono">{s.saving.toLocaleString("tr-TR")} L</span> su tasarrufu yapabilirsiniz.
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
