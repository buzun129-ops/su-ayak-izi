const mongoose = require("mongoose");

const cartItemSchema = new mongoose.Schema({
  productId:   { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  name:        { type: String, required: true },
  waterLiters: { type: Number, required: true },
  unit:        { type: String, required: true },
  icon:        { type: String },
  risk:        { type: String, enum: ["low", "medium", "high"] },
  alt:         { type: String, default: null },
  quantity:    { type: Number, required: true, min: 1, default: 1 },
});

const cartSchema = new mongoose.Schema(
  {
    sessionId:  { type: String, required: true, unique: true },
    items:      [cartItemSchema],
    dailyUsed:  { type: Number, default: 0 },
  },
  { timestamps: true }
);

cartSchema.virtual("cartTotal").get(function () {
  return this.items.reduce((sum, i) => sum + i.waterLiters * i.quantity, 0);
});

module.exports = mongoose.model("Cart", cartSchema);
