import React from "react";
import { Link } from "react-router-dom";
import { Trash2, Plus, Minus, ShoppingCart, Zap, Droplets, ArrowRight } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { formatWater, getRiskColor, DAILY_LIMIT } from "../data/products";

export default function Cart() {
  const { items, cartTotal, totalUsage, usagePercent, status, suggestions, dispatch } = useCart();
  const { isDark } = useTheme();

  const statusStyle = {
    safe:   { label: "Sürdürülebilir Seçim 🌿",  class: "text-safe-400   bg-safe-500/10   border-safe-500/30"  },
    warn:   { label: "Dikkat – Limit Yaklaşıyor", class: "text-warn-400   bg-warn-500/10   border-warn-500/30"  },
    danger: { label: "Limit Aşıldı!",             class: "text-danger-400 bg-danger-500/10 border-danger-500/30" },
  }[status];

  const h1Cls     = isDark ? "text-white"      : "text-gray-900";
  const subCls    = isDark ? "text-water-500"  : "text-water-500";
  const nameCls   = isDark ? "text-white"      : "text-gray-800";
  const divider   = isDark ? "border-water-900/40" : "border-water-200/50";
  const cardHover = isDark ? "hover:bg-water-900/20" : "hover:bg-water-50/60";
  const qtyBtn    = isDark
    ? "bg-ocean-light border-water-800/50 text-water-400 hover:text-white"
    : "bg-white border-water-300/50 text-water-500 hover:text-water-800 hover:border-water-400";
  const summaryItem = isDark
    ? "text-water-500 group-hover/row:text-water-300"
    : "text-water-500 group-hover/row:text-water-700";
  const summaryVal  = isDark
    ? "text-water-300 group-hover/row:text-white"
    : "text-water-600 group-hover/row:text-water-900";
  const hdivider    = isDark ? "bg-water-900/60" : "bg-water-200/70";

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-6">
        <ShoppingCart size={56} className={`mx-auto ${isDark ? "text-water-800" : "text-water-300"}`} />
        <h1 className={`font-display font-bold text-2xl ${h1Cls}`}>Sepetiniz Boş</h1>
        <p className={`font-body ${subCls}`}>
          Ürün araması yaparak su maliyetlerini karşılaştırın ve sepetinize ekleyin.
        </p>
        <Link to="/search" className="btn-primary inline-flex items-center gap-2">
          <Plus size={16} /> Ürün Ekle
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className={`font-display font-extrabold text-3xl ${h1Cls}`}>Sanal Sepet</h1>
          <p className={`text-sm font-body mt-1 ${subCls}`}>
            {items.length} çeşit ürün · Toplam {cartTotal.toLocaleString("tr-TR")} litre su
          </p>
        </div>
        <button
          onClick={() => dispatch({ type: "CLEAR_CART" })}
          className="btn-ghost text-sm flex items-center gap-2 py-2"
        >
          <Trash2 size={14} /> Temizle
        </button>
      </div>

      {/* Status banner */}
      <div className={`border rounded-2xl px-5 py-4 flex items-center gap-3 ${statusStyle.class}`}>
        <Droplets size={20} className="flex-shrink-0" />
        <div className="flex-1">
          <p className="font-display font-semibold">{statusStyle.label}</p>
          <p className="text-xs opacity-70 font-body mt-0.5">
            Günlük hedefinizin %{Math.round(usagePercent)}'ini kullandınız
            ({totalUsage.toLocaleString("tr-TR")} / {DAILY_LIMIT.toLocaleString("tr-TR")} L)
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Items list */}
        <div className="lg:col-span-2 space-y-3">
          {items.map((item) => {
            const risk = getRiskColor(item.risk);
            const subtotal = item.waterLiters * item.quantity;
            return (
              <div key={item.id}
                className={`glass-card p-4 group transition-all duration-300 hover:border-water-500/60 hover:-translate-y-0.5 hover:shadow-water-glow ${cardHover}`}>
                <div className="flex items-center gap-3">
                  <div className="text-2xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`font-body font-medium truncate transition-colors duration-200 ${nameCls}`}>
                      {item.name}
                    </p>
                    <p className={`text-xs font-mono ${risk.text}`}>
                      {formatWater(item.waterLiters)} / {item.unit}
                    </p>
                  </div>
                  <button
                    onClick={() => dispatch({ type: "REMOVE_ITEM", id: item.id })}
                    className={`hover:text-danger-400 transition-colors flex-shrink-0 ml-1 ${isDark ? "text-water-800" : "text-water-400"}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>

                <div className={`flex items-center justify-between mt-3 pt-3 border-t ${divider}`}>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => dispatch({ type: "UPDATE_QTY", id: item.id, qty: item.quantity - 1 })}
                      className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors ${qtyBtn}`}
                    >
                      <Minus size={12} />
                    </button>
                    <span className={`font-mono text-sm w-6 text-center ${nameCls}`}>{item.quantity}</span>
                    <button
                      onClick={() => dispatch({ type: "UPDATE_QTY", id: item.id, qty: item.quantity + 1 })}
                      className={`w-7 h-7 rounded-lg border flex items-center justify-center transition-colors ${qtyBtn}`}
                    >
                      <Plus size={12} />
                    </button>
                    <span className={`text-xs ml-1 font-body ${subCls}`}>adet</span>
                  </div>
                  <p className={`font-mono font-bold text-sm ${risk.text}`}>
                    {subtotal.toLocaleString("tr-TR")} L
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="space-y-4">
          <div className="glass-card p-5 space-y-4 transition-all duration-300 hover:border-water-500/50 hover:shadow-water-glow">
            <h3 className={`font-display font-semibold ${h1Cls}`}>Özet</h3>
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm group/row hover:bg-water-900/20 rounded-lg px-2 py-1 -mx-2 transition-colors duration-200 cursor-default">
                <span className={`font-body truncate max-w-[120px] transition-colors duration-200 ${summaryItem}`}>
                  {item.icon} {item.name} ×{item.quantity}
                </span>
                <span className={`font-mono transition-colors duration-200 ${summaryVal}`}>
                  {(item.waterLiters * item.quantity).toLocaleString("tr-TR")} L
                </span>
              </div>
            ))}
            <div className={`h-px ${hdivider}`} />
            <div className="flex justify-between">
              <span className={`font-body font-medium ${h1Cls}`}>Sepet Toplamı</span>
              <span className="text-water-400 font-mono font-bold">
                {cartTotal.toLocaleString("tr-TR")} L
              </span>
            </div>
            <div className="flex justify-between">
              <span className={`font-body font-medium ${h1Cls}`}>Günlük Toplam</span>
              <span className={`font-mono font-bold text-lg ${h1Cls}`}>
                {totalUsage.toLocaleString("tr-TR")} L
              </span>
            </div>
          </div>

          {suggestions.length > 0 && (
            <div className="glass-card p-5 border-warn-500/30 space-y-3 transition-all duration-300 hover:border-warn-500/50">
              <h3 className="font-display font-semibold text-warn-400 flex items-center gap-2">
                <Zap size={16} /> Akıllı Öneriler
              </h3>
              {suggestions.map((s, i) => (
                <div key={i} className="text-sm space-y-1 p-2 rounded-lg transition-all duration-200 hover:bg-warn-500/10 hover:translate-x-1 cursor-default">
                  <p className={`font-body ${subCls}`}>
                    <span className={h1Cls}>{s.from}</span> → <span className="text-safe-400">{s.to}</span>
                  </p>
                  <p className="text-safe-400 font-mono text-xs">
                    💧 ~{s.saving.toLocaleString("tr-TR")} L tasarruf
                  </p>
                </div>
              ))}
            </div>
          )}

          <Link to="/search" className="btn-primary w-full flex items-center justify-center gap-2">
            Ürün Ekle <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
