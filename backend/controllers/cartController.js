const Cart    = require("../models/Cart");
const Product = require("../models/Product");

const DAILY_LIMIT   = 3785;
const WORLD_AVERAGE = 5000;

// GET /api/cart/:sessionId
exports.getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ sessionId: req.params.sessionId });
    if (!cart) {
      cart = await Cart.create({ sessionId: req.params.sessionId, items: [], dailyUsed: 2150 });
    }
    res.json({ success: true, data: enrichCart(cart) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// POST /api/cart/:sessionId/items
exports.addItem = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const product = await Product.findById(productId).lean();
    if (!product)
      return res.status(404).json({ success: false, error: "Ürün bulunamadı" });

    let cart = await Cart.findOne({ sessionId: req.params.sessionId });
    if (!cart)
      cart = await Cart.create({ sessionId: req.params.sessionId, items: [], dailyUsed: 2150 });

    const existing = cart.items.find((i) => i.productId.toString() === productId);
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.items.push({
        productId:   product._id,
        name:        product.name,
        waterLiters: product.waterLiters,
        unit:        product.unit,
        icon:        product.icon,
        risk:        product.risk,
        alt:         product.alt,
        quantity,
      });
    }

    await cart.save();
    res.json({ success: true, data: enrichCart(cart) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// PATCH /api/cart/:sessionId/items/:itemId
exports.updateItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const cart = await Cart.findOne({ sessionId: req.params.sessionId });
    if (!cart) return res.status(404).json({ success: false, error: "Sepet bulunamadı" });

    const item = cart.items.id(req.params.itemId);
    if (!item) return res.status(404).json({ success: false, error: "Ürün sepette yok" });

    if (quantity <= 0) {
      item.deleteOne();
    } else {
      item.quantity = quantity;
    }

    await cart.save();
    res.json({ success: true, data: enrichCart(cart) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// DELETE /api/cart/:sessionId/items/:itemId
exports.removeItem = async (req, res) => {
  try {
    const cart = await Cart.findOne({ sessionId: req.params.sessionId });
    if (!cart) return res.status(404).json({ success: false, error: "Sepet bulunamadı" });

    cart.items.id(req.params.itemId)?.deleteOne();
    await cart.save();
    res.json({ success: true, data: enrichCart(cart) });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// DELETE /api/cart/:sessionId
exports.clearCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ sessionId: req.params.sessionId });
    if (cart) { cart.items = []; await cart.save(); }
    res.json({ success: true, message: "Sepet temizlendi" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// ── Helpers ──────────────────────────────────────────────────
function enrichCart(cart) {
  const cartTotal   = cart.items.reduce((s, i) => s + i.waterLiters * i.quantity, 0);
  const totalUsage  = cart.dailyUsed + cartTotal;
  const usagePercent = Math.min((totalUsage / DAILY_LIMIT) * 100, 150);

  const status =
    usagePercent <= 70  ? "safe"   :
    usagePercent <= 100 ? "warn"   : "danger";

  const suggestions = cart.items
    .filter((i) => i.risk === "high" && i.alt)
    .map((i) => ({
      from:   i.name,
      to:     i.alt,
      saving: Math.round(i.waterLiters * i.quantity * 0.6),
    }));

  return {
    sessionId: cart.sessionId,
    items:     cart.items,
    dailyUsed: cart.dailyUsed,
    cartTotal,
    totalUsage,
    usagePercent: Math.round(usagePercent),
    status,
    suggestions,
    itemCount: cart.items.reduce((s, i) => s + i.quantity, 0),
  };
}
