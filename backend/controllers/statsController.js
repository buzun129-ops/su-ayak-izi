const Product = require("../models/Product");

// GET /api/stats/overview
exports.getOverview = async (_req, res) => {
  try {
    const [total, byRisk, byCategory] = await Promise.all([
      Product.countDocuments(),
      Product.aggregate([
        { $group: { _id: "$risk", count: { $sum: 1 }, avgWater: { $avg: "$waterLiters" } } },
      ]),
      Product.aggregate([
        { $group: { _id: "$category", count: { $sum: 1 }, maxWater: { $max: "$waterLiters" } } },
        { $sort: { maxWater: -1 } },
      ]),
    ]);

    res.json({
      success: true,
      data: {
        totalProducts: total,
        byRisk,
        byCategory,
        dailyLimit:   3785,
        worldAverage: 5000,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// GET /api/stats/top?limit=10&order=desc
exports.getTopProducts = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const order = req.query.order === "asc" ? 1 : -1;

    const products = await Product.find()
      .sort({ waterLiters: order })
      .limit(limit)
      .lean();

    res.json({ success: true, data: products });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
