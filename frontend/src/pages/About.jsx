import React from "react";
import { Droplets, Globe, Users, Zap, TrendingDown, BookOpen } from "lucide-react";
import { useTheme } from "../context/ThemeContext";

const facts = [
  { icon: "🌾", label: "1 kg dana eti", value: "15,400 L", desc: "su tüketir" },
  { icon: "👖", label: "1 kot pantolon", value: "10,000 L", desc: "su harcar" },
  { icon: "☕", label: "1 fincan kahve", value: "140 L",    desc: "su gerektirir" },
  { icon: "🥑", label: "1 avokado",      value: "320 L",   desc: "su tüketir" },
];

const techStack = [
  { name: "React.js",    role: "Frontend Arayüzü",         color: "text-water-400"  },
  { name: "Tailwind CSS",role: "Stil & Tasarım",            color: "text-safe-400"   },
  { name: "Chart.js",    role: "Veri Görselleştirme",       color: "text-warn-400"   },
  { name: "Node.js",     role: "Backend Sunucu",            color: "text-water-300"  },
  { name: "Express.js",  role: "REST API",                  color: "text-water-400"  },
  { name: "MongoDB",     role: "Veritabanı",                color: "text-safe-400"   },
];

export default function About() {
  const { isDark } = useTheme();
  const h1Cls  = isDark ? "text-white"     : "text-gray-900";
  const h2Cls  = isDark ? "text-white"     : "text-gray-800";
  const subCls = isDark ? "text-water-400" : "text-water-500";
  const cardHover = isDark ? "hover:bg-water-900/20" : "hover:bg-water-50/70";
  const factBg    = isDark
    ? "bg-water-900/20 border-water-800/40 hover:border-water-600/50 hover:bg-water-900/35"
    : "bg-white/70 border-water-200/50 hover:border-water-400/60 hover:bg-white";
  const footerCls = isDark ? "border-water-900/50 text-water-700" : "border-water-200/50 text-water-400";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Hero */}
      <div className="text-center space-y-4">
        <div className={`w-20 h-20 rounded-2xl border flex items-center justify-center mx-auto ${
          isDark ? "bg-water-600/15 border-water-500/30" : "bg-water-100/80 border-water-300/50"
        }`}>
          <Droplets size={38} className="text-water-400 water-drop" />
        </div>
        <h1 className={`font-display font-extrabold text-4xl ${h1Cls}`}>
          Aqua<span className="text-water-500">Trace</span> Nedir?
        </h1>
        <p className={`text-lg font-body leading-relaxed max-w-2xl mx-auto ${subCls}`}>
          Çevre bilimini modern web teknolojisiyle harmanlayan bir{" "}
          <strong className={isDark ? "text-white" : "text-gray-800"}>veri görselleştirme portalı</strong>.
          Günlük tüketim alışkanlıklarınızın ardındaki gizli su maliyetlerini somutlaştırarak farkındalık yaratır.
        </p>
      </div>

      {/* Mission cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { icon: Globe,       title: "Farkındalık", desc: "Ürün bazlı su tüketim verilerini anlık olarak kullanıcıya sunar.", color: "text-water-400" },
          { icon: TrendingDown,title: "Tasarruf",    desc: "Sanal Sepet algoritmasıyla daha düşük su maliyetli alternatiflere yönlendirir.", color: "text-safe-400" },
          { icon: Users,       title: "Değişim",     desc: "Karmaşık verileri interaktif görsellerle anlaşılır kılarak tüketici alışkanlıklarını iyileştirir.", color: "text-warn-400" },
        ].map(({ icon: Icon, title, desc, color }) => (
          <div key={title} className={`glass-card p-6 space-y-3 group cursor-default transition-all duration-300 hover:-translate-y-1.5 hover:border-water-500/60 hover:shadow-water-glow ${cardHover}`}>
            <Icon size={24} className={`${color} transition-transform duration-300 group-hover:scale-125`} />
            <h3 className={`font-display font-bold text-lg transition-colors duration-200 ${h2Cls}`}>{title}</h3>
            <p className={`text-sm font-body leading-relaxed transition-colors duration-200 ${subCls}`}>{desc}</p>
          </div>
        ))}
      </div>

      {/* Did you know */}
      <div className="glass-card p-6 space-y-5">
        <h2 className={`font-display font-bold text-xl flex items-center gap-2 ${h2Cls}`}>
          <Zap size={20} className="text-warn-400" /> Biliyor muydunuz?
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {facts.map((f) => (
            <div key={f.label} className={`border rounded-xl p-4 flex items-center gap-4 group cursor-default transition-all duration-300 hover:-translate-y-1 hover:shadow-water-glow ${factBg}`}>
              <span className="text-3xl transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6">{f.icon}</span>
              <div>
                <p className={`text-xs font-body ${subCls}`}>{f.label}</p>
                <p className={`font-mono font-bold text-lg leading-tight ${h1Cls}`}>{f.value}</p>
                <p className={`text-xs ${isDark ? "text-water-600" : "text-water-400"}`}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="space-y-4">
        <h2 className={`font-display font-bold text-2xl ${h2Cls}`}>Özellikler</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            { emoji: "💧", title: "Dinamik Su Damlası",  desc: "Günlük limit aşıldıkça mavi→sarı→kırmızı renk değişimi ile sizi uyarır." },
            { emoji: "🔍", title: "Akıllı Arama",        desc: "Otomatik tamamlama ile ürün ismi yazarken anlık su maliyetini görün." },
            { emoji: "🛒", title: "Sanal Sepet",          desc: "Satın almayı düşündüğünüz ürünleri ekleyin, toplam maliyeti hesaplayın." },
            { emoji: "🤖", title: "Akıllı Öneriler",     desc: "Yüksek maliyetli ürünler için daha sürdürülebilir alternatifler önerir." },
            { emoji: "📊", title: "Haftalık Grafik",      desc: "Chart.js ile görselleştirilen haftalık su tüketim geçmişiniz." },
            { emoji: "📱", title: "Tam Mobil Uyumlu",    desc: "Tailwind CSS ile %100 responsive tasarım, markette mobilden kullanın." },
          ].map((f) => (
            <div key={f.title} className={`glass-card p-5 flex gap-4 group cursor-default transition-all duration-300 hover:-translate-y-1 hover:border-water-500/60 hover:shadow-water-glow ${cardHover}`}>
              <span className="text-2xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">{f.emoji}</span>
              <div>
                <h3 className={`font-display font-semibold text-sm transition-colors duration-200 ${h2Cls}`}>{f.title}</h3>
                <p className={`text-xs font-body mt-1 leading-relaxed transition-colors duration-200 ${subCls}`}>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Tech stack */}
      <div className="space-y-4">
        <h2 className={`font-display font-bold text-2xl flex items-center gap-2 ${h2Cls}`}>
          <BookOpen size={20} className="text-water-400" /> Teknoloji Yığını
        </h2>
        <div className="glass-card p-6 transition-all duration-300 hover:border-water-500/50 hover:shadow-water-glow">
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {techStack.map((t) => (
              <div key={t.name} className={`flex items-center gap-3 group cursor-default p-2 rounded-xl transition-all duration-200 hover:translate-x-1 ${isDark ? "hover:bg-water-900/40" : "hover:bg-water-50"}`}>
                <div className="w-2 h-2 rounded-full flex-shrink-0 bg-current transition-all duration-200 group-hover:scale-150" />
                <div>
                  <p className={`font-mono font-bold text-sm ${t.color} group-hover:brightness-125 transition-all duration-200`}>{t.name}</p>
                  <p className={`text-xs font-body transition-colors duration-200 ${isDark ? "text-water-700 group-hover:text-water-500" : "text-water-400 group-hover:text-water-600"}`}>{t.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className={`text-center py-4 border-t ${footerCls}`}>
        <p className="text-xs font-body">
          AquaTrace — Su Ayak İzi Farkındalık Projesi · AWEB Öğrenci Topluluğu
        </p>
      </div>
    </div>
  );
}
