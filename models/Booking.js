const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  user: { type: String, required: true },
  venue: { type: String, required: true },
  slot: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  status: { type: String, enum: ["active", "completed", "cancelled"], default: "active" },
});

module.exports = mongoose.model("Booking", bookingSchema);
