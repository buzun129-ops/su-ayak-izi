/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  darkMode: "class",
  theme: {
    extend: {
      screens: { xs: "480px" },
      colors: {
        water: {
          50:  "#e8f4fd",
          100: "#c3e4f9",
          200: "#9dd4f5",
          300: "#5eb8ef",
          400: "#2fa3ea",
          500: "#0d8dd6",
          600: "#0a6fb0",
          700: "#07528a",
          800: "#053563",
          900: "#02183c",
        },
        danger: { 400: "#f87171", 500: "#ef4444", 600: "#dc2626" },
        safe:   { 400: "#34d399", 500: "#10b981", 600: "#059669" },
        warn:   { 400: "#fbbf24", 500: "#f59e0b" },
        ocean:  { dark: "#020b1a", mid: "#051530", light: "#0a2347" },
      },
      fontFamily: {
        display: ["'Syne'",       "sans-serif"],
        body:    ["'DM Sans'",    "sans-serif"],
        mono:    ["'Space Mono'", "monospace"],
      },
      animation: {
        "drop-fall":  "dropFall 2s ease-in-out infinite",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "wave":       "wave 6s linear infinite",
        "float":      "float 4s ease-in-out infinite",
        "glow":       "glow 2s ease-in-out infinite alternate",
      },
      keyframes: {
        dropFall: {
          "0%, 100%": { transform: "translateY(0) scale(1)",     opacity: "1"   },
          "50%":      { transform: "translateY(8px) scale(0.95)", opacity: "0.8" },
        },
        wave:  { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        float: { "0%, 100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-12px)" } },
        glow:  { "0%": { boxShadow: "0 0 10px rgba(13,141,214,0.3)" }, "100%": { boxShadow: "0 0 30px rgba(13,141,214,0.8)" } },
      },
      backdropBlur: { xs: "2px" },
      boxShadow: {
        "water-glow":  "0 0 20px rgba(13,141,214,0.4)",
        "danger-glow": "0 0 20px rgba(239,68,68,0.4)",
        "card":        "0 4px 24px rgba(0,0,0,0.35)",
        "card-light":  "0 2px 16px rgba(13,141,214,0.12)",
      },
      backgroundImage: {
        "ocean-gradient": "linear-gradient(180deg, #020b1a 0%, #051530 50%, #0a2347 100%)",
        "card-glass":     "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.02) 100%)",
        "light-gradient": "linear-gradient(180deg, #f0f7ff 0%, #e6f2ff 50%, #daeeff 100%)",
      },
    },
  },
  plugins: [],
};
