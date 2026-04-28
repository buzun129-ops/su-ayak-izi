const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, trim: true },
    category:    { type: String, required: true, trim: true },
    unit:        { type: String, required: true, default: "kg" },
    waterLiters: { type: Number, required: true, min: 0 },
    icon:        { type: String, default: "💧" },
    color:       { type: String, default: "#0d8dd6" },
    risk: {
      type:    String,
      enum:    ["low", "medium", "high"],
      default: "medium",
    },
    alt: { type: String, default: null },
  },
  { timestamps: true }
);

// Text search index
productSchema.index({ name: "text", category: "text" });

module.exports = mongoose.model("Product", productSchema);
