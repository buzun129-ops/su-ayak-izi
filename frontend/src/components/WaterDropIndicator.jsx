import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { formatWater } from "../data/products";
import { Settings } from "lucide-react";

export default function WaterDropIndicator() {
  const { totalUsage, usagePercent, status, dailyUsed, cartTotal, dailyLimit, dispatch } = useCart();
  const { isDark } = useTheme();
  const [editingLimit, setEditingLimit] = useState(false);
  const [limitInput,   setLimitInput]   = useState(dailyLimit);

  const colors = {
    safe:   { fill: "#0d8dd6", glow: "#0d8dd6", label: "Güvenli Bölge",  bg: "bg-safe-500/10  border-safe-500/30"  },
    warn:   { fill: "#f59e0b", glow: "#f59e0b", label: "Dikkat!",        bg: "bg-warn-500/10  border-warn-500/30"  },
    danger: { fill: "#ef4444", glow: "#ef4444", label: "Limit Aşıldı!",  bg: "bg-danger-500/10 border-danger-500/30" },
  };
  const { fill, glow, label, bg } = colors[status];
  const fillHeight = Math.min(usagePercent, 100);

  const handleLimitSave = () => {
    dispatch({ type: "SET_LIMIT", value: Number(limitInput) });
    setEditingLimit(false);
  };

  const textPrimary = isDark ? "text-white"     : "text-gray-800";
  const textSub     = isDark ? "text-water-500" : "text-water-500";
  const textMuted   = isDark ? "text-water-300" : "text-water-600";
  const divider     = isDark ? "bg-water-900/50" : "bg-water-200/60";
  const barTrack    = isDark ? "bg-ocean-light"  : "bg-water-200/80";

  return (
    <div className="glass-card p-6 flex flex-col items-center gap-6">
      {/* Header */}
      <div className="text-center w-full">
        <div className="flex items-center justify-center gap-2">
          <h2 className={`font-display font-bold text-xl ${textPrimary}`}>Günlük Su Limitim</h2>
          <button
            onClick={() => { setLimitInput(dailyLimit); setEditingLimit(!editingLimit); }}
            className="text-water-700 hover:text-water-400 transition-colors"
            title="Limiti düzenle"
          >
            <Settings size={14} />
          </button>
        </div>

        {editingLimit ? (
          <div className="flex items-center gap-2 mt-2 justify-center">
            <input
              type="number"
              value={limitInput}
              onChange={(e) => setLimitInput(e.target.value)}
              className="input-field text-sm py-1 px-3 w-28 text-center"
              min={100}
            />
            <span className={`text-xs ${textSub}`}>L</span>
            <button onClick={handleLimitSave} className="btn-primary text-xs py-1 px-3">Kaydet</button>
          </div>
        ) : (
          <p className={`text-sm mt-1 font-body ${textSub}`}>
            Hedef: {dailyLimit.toLocaleString("tr-TR")} litre / gün
          </p>
        )}
      </div>

      {/* Drop SVG */}
      <div className="relative flex flex-col items-center">
        <svg
          viewBox="0 0 120 160"
          className="w-36 h-44 drop-shadow-2xl"
          style={{ filter: `drop-shadow(0 0 20px ${glow}44)` }}
        >
          <defs>
            <clipPath id="dropClip">
              <path d="M60 8 C60 8, 10 70, 10 105 C10 133 33 152 60 152 C87 152 110 133 110 105 C110 70 60 8 60 8 Z" />
            </clipPath>
            <linearGradient id="waterFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor={fill} stopOpacity="0.9" />
              <stop offset="100%" stopColor={fill} stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <path
            d="M60 8 C60 8, 10 70, 10 105 C10 133 33 152 60 152 C87 152 110 133 110 105 C110 70 60 8 60 8 Z"
            fill={isDark ? "rgba(255,255,255,0.04)" : "rgba(13,141,214,0.06)"}
            stroke={fill}
            strokeWidth="2"
            style={{ transition: "stroke 1s ease" }}
          />
          <g clipPath="url(#dropClip)">
            <rect
              x="0"
              y={152 - (144 * fillHeight) / 100}
              width="120"
              height="152"
              fill="url(#waterFill)"
              style={{ transition: "y 1.2s cubic-bezier(0.4,0,0.2,1)" }}
            />
            <ellipse
              cx="60"
              cy={152 - (144 * fillHeight) / 100}
              rx="60" ry="8"
              fill={fill}
              opacity="0.5"
              style={{ transition: "cy 1.2s cubic-bezier(0.4,0,0.2,1)" }}
            />
          </g>
          <text
            x="60" y="105"
            textAnchor="middle" dominantBaseline="middle"
            fill={isDark ? "white" : "#0a2347"}
            fontSize="22" fontWeight="700" fontFamily="Space Mono, monospace"
          >
            {Math.round(usagePercent)}%
          </text>
        </svg>
      </div>

      {/* Status badge */}
      <div
        className={`border rounded-xl px-4 py-2 text-sm font-display font-semibold ${bg} transition-all duration-1000`}
        style={{ color: fill }}
      >
        {label}
      </div>

      {/* Stats */}
      <div className="w-full space-y-3">
        <div className="flex justify-between items-center text-sm">
          <span className={`font-body ${textSub}`}>Günlük Tüketim</span>
          <span className={`font-mono ${textMuted}`}>{dailyUsed.toLocaleString("tr-TR")} L</span>
        </div>
        {cartTotal > 0 && (
          <div className="flex justify-between items-center text-sm">
            <span className={`font-body ${textSub}`}>Sepet Maliyeti</span>
            <span className="text-warn-400 font-mono">+{cartTotal.toLocaleString("tr-TR")} L</span>
          </div>
        )}
        <div className={`h-px ${divider}`} />
        <div className="flex justify-between items-center">
          <span className={`font-body font-medium ${textMuted}`}>Toplam</span>
          <span className={`font-mono font-bold text-lg ${textPrimary}`}>
            {totalUsage.toLocaleString("tr-TR")} L
          </span>
        </div>
        <div className={`w-full h-2 ${barTrack} rounded-full overflow-hidden`}>
          <div
            className="h-full rounded-full transition-all duration-1000"
            style={{
              width:      `${Math.min(usagePercent, 100)}%`,
              background: `linear-gradient(90deg, ${fill}99, ${fill})`,
            }}
          />
        </div>
        <div className={`flex justify-between text-[11px] font-mono ${isDark ? "text-water-700" : "text-water-500"}`}>
          <span>0</span>
          <span>{dailyLimit.toLocaleString("tr-TR")} L</span>
        </div>
      </div>
    </div>
  );
}
