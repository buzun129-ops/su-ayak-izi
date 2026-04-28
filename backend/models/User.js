const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    sessionId:  { type: String, required: true, unique: true },
    name:       { type: String, default: "Misafir" },
    dailyLimit: { type: Number, default: 3785 },   // kişiselleştirilebilir limit
    dailyUsed:  { type: Number, default: 0 },
    weeklyHistory: [
      {
        date:  { type: Date,   default: Date.now },
        usage: { type: Number, default: 0 },
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
