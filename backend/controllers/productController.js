const Product = require("../models/Product");

// GET /api/products
exports.getAll = async (req, res) => {
  try {
    const { q, category, risk, sort = "name" } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (risk)     filter.risk     = risk;
    if (q)        filter.$text    = { $search: q };

    const sortMap = {
      name:        { name: 1 },
      water_asc:   { waterLiters: 1 },
      water_desc:  { waterLiters: -1 },
    };

    const products = await Product.find(filter)
      .sort(sortMap[sort] || { name: 1 })
      .lean();

    res.json({ success: true, count: products.length, data: products });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// GET /api/products/:id
exports.getOne = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).lean();
    if (!product)
      return res.status(404).json({ success: false, error: "Ürün bulunamadı" });
    res.json({ success: true, data: product });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// GET /api/products/categories
exports.getCategories = async (_req, res) => {
  try {
    const categories = await Product.distinct("category");
    res.json({ success: true, data: categories });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
