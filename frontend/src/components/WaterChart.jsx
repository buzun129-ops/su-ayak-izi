import React from "react";
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, Title, Tooltip, Legend, Filler,
} from "chart.js";
import { Bar } from "react-chartjs-2";
import { useTheme } from "../context/ThemeContext";

ChartJS.register(
  CategoryScale, LinearScale, BarElement, LineElement,
  PointElement, Title, Tooltip, Legend, Filler
);

const DAYS = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"];
const WEEKLY_DATA = [3200, 4800, 2900, 5600, 3785, 4200, 3100];
const LIMIT_LINE  = Array(7).fill(3785);

export default function WaterChart() {
  const { isDark } = useTheme();

  const tickColor  = isDark ? "#5eb8ef" : "#0a6fb0";
  const gridColor  = isDark ? "rgba(13,141,214,0.08)" : "rgba(13,141,214,0.12)";
  const tooltipBg  = isDark ? "rgba(2,11,26,0.92)"    : "rgba(240,247,255,0.95)";
  const tooltipTitle = isDark ? "#c3e4f9" : "#07528a";
  const tooltipBody  = isDark ? "#9dd4f5" : "#0a6fb0";

  const chartData = {
    labels: DAYS,
    datasets: [
      {
        label: "Su Ayak İzi (L)",
        data: WEEKLY_DATA,
        backgroundColor: WEEKLY_DATA.map((v) =>
          v > 3785 ? "rgba(239,68,68,0.5)" : "rgba(13,141,214,0.5)"
        ),
        borderColor: WEEKLY_DATA.map((v) =>
          v > 3785 ? "rgba(239,68,68,0.9)" : "rgba(13,141,214,0.9)"
        ),
        borderWidth: 2,
        borderRadius: 8,
        borderSkipped: false,
      },
      {
        label: "Günlük Limit",
        data: LIMIT_LINE,
        type: "line",
        borderColor: "rgba(251,191,36,0.7)",
        borderWidth: 2,
        borderDash: [6, 3],
        pointRadius: 0,
        fill: false,
        tension: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: tickColor,
          font: { family: "DM Sans", size: 12 },
          boxWidth: 12,
          boxHeight: 12,
        },
      },
      tooltip: {
        backgroundColor: tooltipBg,
        borderColor: "rgba(13,141,214,0.3)",
        borderWidth: 1,
        titleColor: tooltipTitle,
        bodyColor: tooltipBody,
        titleFont: { family: "Syne", size: 13 },
        bodyFont: { family: "Space Mono", size: 12 },
        callbacks: {
          label: (ctx) => ` ${ctx.parsed.y?.toLocaleString("tr-TR") ?? ctx.parsed.toLocaleString("tr-TR")} litre`,
        },
      },
    },
    scales: {
      x: {
        grid: { color: gridColor },
        ticks: { color: tickColor, font: { family: "Space Mono", size: 11 } },
      },
      y: {
        grid: { color: gridColor },
        ticks: {
          color: tickColor,
          font: { family: "Space Mono", size: 11 },
          callback: (v) => `${(v / 1000).toFixed(1)}K`,
        },
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className={`font-display font-semibold text-base ${isDark ? "text-white" : "text-gray-800"}`}>
            Haftalık Su Tüketimi
          </h3>
          <p className={`text-xs font-body mt-0.5 ${isDark ? "text-water-600" : "text-water-500"}`}>
            Sarı çizgi = günlük hedef (3,785 L)
          </p>
        </div>
        <div className="badge badge-safe">Bu Hafta</div>
      </div>
      <div className="h-56">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
}
