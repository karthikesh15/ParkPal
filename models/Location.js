const mongoose = require("mongoose");

const locationSchema = new mongoose.Schema({
  venue: { type: String, required: true },
  address: { type: String, required: true },
});

module.exports = mongoose.model("Location", locationSchema);
