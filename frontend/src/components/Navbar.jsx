import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useTheme } from "../context/ThemeContext";
import { Droplets, Search, ShoppingCart, Info, Menu, X, Sun, Moon } from "lucide-react";

const navLinks = [
  { to: "/",       label: "Dashboard", icon: Droplets     },
  { to: "/search", label: "Ara",       icon: Search       },
  { to: "/cart",   label: "Sepet",     icon: ShoppingCart },
  { to: "/about",  label: "Hakkında",  icon: Info         },
];

export default function Navbar() {
  const location = useLocation();
  const { itemCount, status } = useCart();
  const { isDark, toggle } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const statusColors = {
    safe:   "text-safe-400",
    warn:   "text-warn-400",
    danger: "text-danger-400",
  };

  const navBg = scrolled
    ? isDark
      ? "bg-ocean-dark/90 backdrop-blur-md border-b border-water-900/50 shadow-card"
      : "bg-white/90 backdrop-blur-md border-b border-water-200/60 shadow-card-light"
    : "bg-transparent";

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300
                ${isDark
                  ? "bg-water-600/20 border border-water-500/40 group-hover:border-water-400/70"
                  : "bg-water-100 border border-water-300/60 group-hover:border-water-500/70"
                }`}>
                <Droplets size={22} className={`water-drop transition-colors duration-300 ${statusColors[status]}`} />
              </div>
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-water-500 rounded-full
                                 text-white text-[10px] font-mono font-bold flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </div>
            <div>
              <span className={`font-display font-bold text-xl tracking-tight ${isDark ? "text-white" : "text-ocean-light"}`}>
                Aqua<span className="text-water-500">Trace</span>
              </span>
              <div className="text-[10px] text-water-600 font-mono uppercase tracking-widest -mt-0.5">
                Su Ayak İzi Portalı
              </div>
            </div>
          </Link>

          {/* Desktop nav + theme toggle */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label, icon: Icon }) => {
              const active = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  className={`relative flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-body font-medium transition-all duration-200 ${
                    active
                      ? isDark
                        ? "text-water-300 bg-water-900/40 border border-water-700/40"
                        : "text-water-600 bg-water-100/80 border border-water-300/50"
                      : isDark
                        ? "text-water-500 hover:text-water-300 hover:bg-water-900/30"
                        : "text-water-600 hover:text-water-800 hover:bg-water-100/60"
                  }`}
                >
                  <Icon size={15} />
                  {label}
                  {to === "/cart" && itemCount > 0 && (
                    <span className="ml-0.5 bg-water-500 text-white text-[10px] font-mono font-bold
                                     px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                      {itemCount}
                    </span>
                  )}
                </Link>
              );
            })}

            {/* Theme toggle */}
            <button
              onClick={toggle}
              aria-label={isDark ? "Açık temaya geç" : "Koyu temaya geç"}
              className={`ml-2 flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-body
                          transition-all duration-200 border ${
                isDark
                  ? "border-water-800/50 text-water-400 hover:text-water-200 hover:bg-water-900/40 hover:border-water-600/50"
                  : "border-water-300/50 text-water-600 hover:text-water-800 hover:bg-water-100/70 hover:border-water-400/60"
              }`}
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
              <span className="hidden lg:inline">{isDark ? "Açık" : "Koyu"}</span>
            </button>
          </div>

          {/* Mobile buttons */}
          <div className="md:hidden flex items-center gap-2">
            <button
              onClick={toggle}
              aria-label="Tema değiştir"
              className={`p-2 rounded-lg transition-colors ${
                isDark ? "text-water-400 hover:text-white" : "text-water-600 hover:text-water-900"
              }`}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button
              className={`p-2 transition-colors ${isDark ? "text-water-400 hover:text-white" : "text-water-600 hover:text-water-900"}`}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className={`md:hidden border-t pb-4 pt-3 space-y-1 ${
            isDark ? "border-water-900/50" : "border-water-200/50"
          }`}>
            {navLinks.map(({ to, label, icon: Icon }) => {
              const active = location.pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-body font-medium transition-all duration-200 ${
                    active
                      ? isDark
                        ? "text-water-300 bg-water-900/40 border border-water-700/40"
                        : "text-water-600 bg-water-100 border border-water-300/50"
                      : isDark
                        ? "text-water-500 hover:text-water-300 hover:bg-water-900/30"
                        : "text-water-600 hover:text-water-800 hover:bg-water-100/60"
                  }`}
                >
                  <Icon size={16} />
                  {label}
                  {to === "/cart" && itemCount > 0 && (
                    <span className="ml-auto bg-water-500 text-white text-[10px] font-mono font-bold
                                     px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                      {itemCount}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </nav>
  );
}
