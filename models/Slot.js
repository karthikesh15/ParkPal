const mongoose = require("mongoose");

const slotSchema = new mongoose.Schema({
  slotNo: { type: String, required: true },
  venue: { type: String, required: true },
  status: { type: String, default: "Free" },
});

module.exports = mongoose.model("Slot", slotSchema);
