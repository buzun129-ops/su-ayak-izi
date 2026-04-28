const User = require("../models/User");

// GET /api/users/:sessionId
exports.getUser = async (req, res) => {
  try {
    let user = await User.findOne({ sessionId: req.params.sessionId });
    if (!user) {
      user = await User.create({ sessionId: req.params.sessionId });
    }
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// PATCH /api/users/:sessionId
exports.updateUser = async (req, res) => {
  try {
    const { name, dailyLimit, dailyUsed } = req.body;
    const update = {};
    if (name       !== undefined) update.name       = name;
    if (dailyLimit !== undefined) update.dailyLimit = dailyLimit;
    if (dailyUsed  !== undefined) update.dailyUsed  = dailyUsed;

    const user = await User.findOneAndUpdate(
      { sessionId: req.params.sessionId },
      { $set: update },
      { new: true, upsert: true }
    );
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};

// POST /api/users/:sessionId/history  — günlük kullanım geçmişi ekle
exports.addHistory = async (req, res) => {
  try {
    const { usage } = req.body;
    const user = await User.findOneAndUpdate(
      { sessionId: req.params.sessionId },
      { $push: { weeklyHistory: { date: new Date(), usage } } },
      { new: true, upsert: true }
    );
    res.json({ success: true, data: user });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
