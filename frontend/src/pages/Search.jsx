import React, { useState, useMemo, useRef } from "react";
import { Search as SearchIcon, SlidersHorizontal, X, Droplets } from "lucide-react";
import { products, categories, formatWater, getRiskColor, getRiskLabel } from "../data/products";
import { useTheme } from "../context/ThemeContext";
import ProductCard from "../components/ProductCard";

const RISK_FILTERS = ["Tümü", "Düşük", "Orta", "Yüksek"];

export default function Search() {
  const [query, setQuery]             = useState("");
  const [selectedCat, setSelectedCat] = useState("Tümü");
  const [selectedRisk, setSelectedRisk] = useState("Tümü");
  const [sortBy, setSortBy]           = useState("name");
  const [showAutocomplete, setShowAutocomplete] = useState(false);
  const { isDark } = useTheme();
  const inputRef = useRef(null);

  const riskMap = { "Düşük": "low", "Orta": "medium", "Yüksek": "high" };

  const autocomplete = useMemo(() => {
    if (query.length < 2) return [];
    return products
      .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 6);
  }, [query]);

  const filtered = useMemo(() => {
    return products
      .filter((p) => {
        const matchQ    = p.name.toLowerCase().includes(query.toLowerCase()) ||
                          p.category.toLowerCase().includes(query.toLowerCase());
        const matchCat  = selectedCat === "Tümü"  || p.category === selectedCat;
        const matchRisk = selectedRisk === "Tümü" || p.risk === riskMap[selectedRisk];
        return matchQ && matchCat && matchRisk;
      })
      .sort((a, b) => {
        if (sortBy === "water_asc")  return a.waterLiters - b.waterLiters;
        if (sortBy === "water_desc") return b.waterLiters - a.waterLiters;
        return a.name.localeCompare(b.name, "tr");
      });
  }, [query, selectedCat, selectedRisk, sortBy]);

  const h1Cls     = isDark ? "text-white"     : "text-gray-900";
  const subCls    = isDark ? "text-water-500" : "text-water-500";
  const labelCls  = isDark ? "text-water-600" : "text-water-500";
  const acItemCls = isDark
    ? "hover:bg-water-900/40"
    : "hover:bg-water-50";
  const acNameCls = isDark ? "text-white"    : "text-gray-800";
  const acSubCls  = isDark ? "text-water-600" : "text-water-500";
  const catActive = isDark
    ? "bg-water-600/30 text-water-300 border-water-500/50"
    : "bg-water-100 text-water-700 border-water-400/60";
  const catInactive = isDark
    ? "bg-ocean-light/50 text-water-600 border-water-900/50 hover:text-water-400"
    : "bg-white/70 text-water-500 border-water-200/60 hover:text-water-700 hover:bg-water-50";
  const emptySubCls = isDark ? "text-water-700" : "text-water-400";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      {/* Header */}
      <div>
        <h1 className={`font-display font-extrabold text-3xl ${h1Cls}`}>Ürün Ara</h1>
        <p className={`font-body mt-1 text-sm ${subCls}`}>
          {products.length} ürün içinde arayın, su maliyetini keşfedin.
        </p>
      </div>

      {/* Search bar + autocomplete */}
      <div className="relative">
        <div className="relative">
          <SearchIcon size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-water-500" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Ekmek, kot pantolon, kahve..."
            value={query}
            onChange={(e) => { setQuery(e.target.value); setShowAutocomplete(true); }}
            onFocus={() => setShowAutocomplete(true)}
            onBlur={() => setTimeout(() => setShowAutocomplete(false), 200)}
            className="input-field pl-11 pr-11 text-base"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-water-500 hover:text-water-300 transition-colors"
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Autocomplete dropdown */}
        {showAutocomplete && autocomplete.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 glass-card overflow-hidden z-20 shadow-card">
            {autocomplete.map((p) => {
              const risk = getRiskColor(p.risk);
              return (
                <button
                  key={p.id}
                  onMouseDown={() => { setQuery(p.name); setShowAutocomplete(false); }}
                  className={`w-full flex items-center gap-4 px-4 py-3 transition-colors text-left ${acItemCls}`}
                >
                  <span className="text-2xl">{p.icon}</span>
                  <div className="flex-1">
                    <p className={`text-sm font-body font-medium ${acNameCls}`}>{p.name}</p>
                    <p className={`text-xs ${acSubCls}`}>{p.category}</p>
                  </div>
                  <div className="text-right">
                    <p className={`font-mono text-sm font-bold ${risk.text}`}>
                      {formatWater(p.waterLiters)}
                    </p>
                    <p className={`text-xs ${acSubCls}`}>/ {p.unit}</p>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <label className={`text-xs font-mono uppercase tracking-wider mb-2 block ${labelCls}`}>Kategori</label>
          <div className="flex flex-wrap gap-2">
            {["Tümü", ...categories].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCat(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-body font-medium transition-all border ${
                  selectedCat === cat ? catActive : catInactive
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <div className="flex-1 sm:flex-none">
            <label className={`text-xs font-mono uppercase tracking-wider mb-2 block ${labelCls}`}>Risk</label>
            <select
              value={selectedRisk}
              onChange={(e) => setSelectedRisk(e.target.value)}
              className="input-field text-sm py-1.5 w-full sm:min-w-[110px]"
            >
              {RISK_FILTERS.map((r) => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>
          <div className="flex-1 sm:flex-none">
            <label className={`text-xs font-mono uppercase tracking-wider mb-2 block ${labelCls}`}>Sırala</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field text-sm py-1.5 w-full sm:min-w-[140px]"
            >
              <option value="name">İsim (A-Z)</option>
              <option value="water_asc">Su: Az → Çok</option>
              <option value="water_desc">Su: Çok → Az</option>
            </select>
          </div>
        </div>
      </div>

      {/* Result count */}
      <div className="flex items-center gap-2">
        <Droplets size={14} className="text-water-500" />
        <p className={`text-sm font-body ${subCls}`}>
          <span className={`font-medium ${isDark ? "text-water-300" : "text-water-600"}`}>{filtered.length}</span> ürün bulundu
        </p>
      </div>

      {/* Results grid */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 items-stretch">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="glass-card p-16 text-center">
          <p className={`font-body text-lg ${subCls}`}>Sonuç bulunamadı</p>
          <p className={`text-sm mt-2 ${emptySubCls}`}>Farklı bir arama terimi veya filtre deneyin.</p>
          <button
            onClick={() => { setQuery(""); setSelectedCat("Tümü"); setSelectedRisk("Tümü"); }}
            className="btn-ghost mt-4 text-sm py-2"
          >
            Filtreleri Temizle
          </button>
        </div>
      )}
    </div>
  );
}
