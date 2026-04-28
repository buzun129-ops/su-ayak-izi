import React from "react";
import { Plus, Check, Droplets } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { getRiskColor, getRiskLabel, formatWater } from "../data/products";

export default function ProductCard({ product, compact = false }) {
  const { items, dispatch } = useCart();
  const { isDark } = useTheme();
  const inCart = items.find((i) => i.id === product.id);
  const risk = getRiskColor(product.risk);

  const handleAdd = () => dispatch({ type: "ADD_ITEM", product });

  // Light mode metin/bg override'ları
  const titleCls  = isDark ? "text-white"      : "text-gray-800";
  const subCls    = isDark ? "text-water-600"  : "text-water-500";
  const cardHover = isDark
    ? "hover:border-water-500/60 hover:bg-water-900/20"
    : "hover:border-water-400/60 hover:bg-water-50/80";

  if (compact) {
    return (
      <div className={`glass-card p-4 flex items-center gap-4 transition-all duration-300 group
                       ${cardHover} hover:-translate-y-0.5 hover:shadow-water-glow cursor-pointer`}>
        <div className="text-3xl transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
          {product.icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className={`font-body font-medium text-sm truncate transition-colors duration-200 ${titleCls}`}>
            {product.name}
          </p>
          <p className={`text-xs transition-colors duration-200 ${subCls}`}>
            {product.category} · {product.unit}
          </p>
        </div>
        <div className="text-right flex-shrink-0">
          <p className={`font-mono font-bold text-sm ${risk.text}`}>
            {formatWater(product.waterLiters)}
          </p>
          <p className={`text-xs ${subCls}`}>/ {product.unit}</p>
        </div>
        <button
          onClick={handleAdd}
          className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
            inCart
              ? "bg-safe-500/20 text-safe-400 border border-safe-500/30 scale-110"
              : isDark
                ? "bg-water-900/50 text-water-400 border border-water-700/40 hover:bg-water-600/40 hover:text-white hover:border-water-500/60 hover:scale-110"
                : "bg-water-100 text-water-500 border border-water-300/60 hover:bg-water-500 hover:text-white hover:border-water-500 hover:scale-110"
          }`}
        >
          {inCart ? <Check size={14} /> : <Plus size={14} />}
        </button>
      </div>
    );
  }

  return (
    <div className={`glass-card p-5 flex flex-col transition-all duration-300 group cursor-default h-full
                     ${cardHover} hover:-translate-y-1.5 hover:shadow-water-glow`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="text-4xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">
          {product.icon}
        </div>
        <span className={`badge ${risk.bg} ${risk.text} border ${risk.border} text-[10px] transition-all duration-300 group-hover:scale-105`}>
          {getRiskLabel(product.risk)}
        </span>
      </div>

      {/* Info */}
      <div className="mb-4">
        <h3 className={`font-display font-semibold text-base transition-colors duration-200 ${titleCls}`}>
          {product.name}
        </h3>
        <p className={`text-xs mt-0.5 font-body transition-colors duration-200 ${subCls}`}>
          {product.category}
        </p>
      </div>

      {/* Water stat */}
      <div className={`rounded-xl p-3 mb-4 ${risk.bg} border ${risk.border} transition-all duration-300 group-hover:brightness-110`}>
        <div className="flex items-center gap-2">
          <Droplets size={14} className={`${risk.text} transition-transform duration-300 group-hover:scale-110`} />
          <span className={`font-mono font-bold text-lg ${risk.text}`}>
            {formatWater(product.waterLiters)}
          </span>
          <span className={`text-xs ${subCls}`}>/ {product.unit}</span>
        </div>
        {product.waterLiters >= 1000 && (
          <p className={`text-[11px] mt-1 font-body ${subCls}`}>
            = {(product.waterLiters / 1000).toFixed(1)} ton su
          </p>
        )}
      </div>

      {/* Alternative */}
      {product.alt && (
        <div className={`text-[11px] font-body rounded-lg px-3 py-2 mb-4 ${
          isDark ? "bg-safe-500/10 text-safe-400 border border-safe-500/20" : "bg-safe-500/10 text-safe-600 border border-safe-500/20"
        }`}>
          ✓ Alternatif: {product.alt}
        </div>
      )}

      {/* Add button */}
      <div className="mt-auto">
        <button
          onClick={handleAdd}
          className={`w-full py-2.5 rounded-xl font-body font-medium text-sm transition-all duration-200 flex items-center justify-center gap-2 ${
            inCart
              ? "bg-safe-500/20 text-safe-400 border border-safe-500/30"
              : isDark
                ? "bg-water-900/50 text-water-300 border border-water-700/40 hover:bg-water-600/40 hover:text-white hover:border-water-500/60"
                : "bg-water-100 text-water-600 border border-water-300/50 hover:bg-water-500 hover:text-white hover:border-water-500"
          }`}
        >
          {inCart ? <><Check size={14} /> Sepette</> : <><Plus size={14} /> Sepete Ekle</>}
        </button>
      </div>
    </div>
  );
}
