const express  = require("express");
const mongoose = require("mongoose");
const cors     = require("cors");
const morgan   = require("morgan");
require("dotenv").config();

const productRoutes = require("./routes/products");
const cartRoutes    = require("./routes/cart");
const statsRoutes   = require("./routes/stats");
const userRoutes    = require("./routes/users");
const errorHandler  = require("./middleware/errorHandler");

const app  = express();
const PORT = process.env.PORT || 5000;

// ── Middleware ────────────────────────────────────────────────
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
app.use(express.json());
app.use(morgan("dev"));

// ── Routes ────────────────────────────────────────────────────
app.use("/api/products", productRoutes);
app.use("/api/cart",     cartRoutes);
app.use("/api/stats",    statsRoutes);
app.use("/api/users",    userRoutes);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// 404
app.use((_req, res) => {
  res.status(404).json({ success: false, error: "Endpoint bulunamadı" });
});

// Global error handler
app.use(errorHandler);

// ── DB + Start ────────────────────────────────────────────────
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/aquatrace")
  .then(() => {
    console.log("✅ MongoDB bağlantısı kuruldu");
    app.listen(PORT, () =>
      console.log(`🚀 AquaTrace API çalışıyor → http://localhost:${PORT}`)
    );
  })
  .catch((err) => {
    console.error("❌ MongoDB bağlantı hatası:", err.message);
    process.exit(1);
  });

module.exports = app;
