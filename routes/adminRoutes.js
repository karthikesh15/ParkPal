const express = require("express");
const router = express.Router();
const Admin = require("../models/Admin");

const Location = require("../models/Location");
const Slot = require("../models/Slot");
const Booking = require("../models/Booking");

// ✅ Admin Signup (optional)
router.post("/signup", async (req, res) => {
  try {
    const { adminId, password } = req.body;
    const existingAdmin = await Admin.findOne({ adminId });
    if (existingAdmin) return res.status(400).json({ message: "Admin already exists" });

    const newAdmin = new Admin({ adminId, password });
    await newAdmin.save();

    res.json({ message: "Admin registered successfully!" });
  } catch (error) {
    console.error("Admin Signup Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Admin Login
router.post("/login", async (req, res) => {
  try {
    const { adminId, password } = req.body;

    const admin = await Admin.findOne({ adminId });
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    if (admin.password !== password)
      return res.status(401).json({ message: "Invalid credentials" });

    res.json({ message: "Admin login successful" });
  } catch (error) {
    console.error("Admin Login Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

// --- LOCATIONS ---
router.get("/locations", async (req, res) => {
  try {
    const data = await Location.find();
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/locations", async (req, res) => {
  try {
    const loc = new Location(req.body);
    await loc.save();
    res.json({ message: "Location added successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/locations/:id", async (req, res) => {
  try {
    await Location.findByIdAndUpdate(req.params.id, req.body);
    res.json({ message: "Location updated successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/locations/:id", async (req, res) => {
  try {
    await Location.findByIdAndDelete(req.params.id);
    res.json({ message: "Location deleted!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// --- SLOTS ---
router.get("/slots", async (req, res) => {
  const data = await Slot.find();
  res.json(data);
});

router.post("/slots", async (req, res) => {
  const slot = new Slot(req.body);
  await slot.save();
  res.json({ message: "Slot added successfully!" });
});

router.put("/slots/:id", async (req, res) => {
  await Slot.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Slot updated successfully!" });
});

router.delete("/slots/:id", async (req, res) => {
  await Slot.findByIdAndDelete(req.params.id);
  res.json({ message: "Slot deleted!" });
});

// --- BOOKINGS ---
router.get("/bookings", async (req, res) => {
  const data = await Booking.find();
  res.json(data);
});

router.post("/bookings", async (req, res) => {
  const booking = new Booking(req.body);
  await booking.save();
  res.json({ message: "Booking created successfully!" });
});

router.put("/bookings/:id", async (req, res) => {
  await Booking.findByIdAndUpdate(req.params.id, req.body);
  res.json({ message: "Booking updated!" });
});

router.delete("/bookings/:id", async (req, res) => {
  await Booking.findByIdAndDelete(req.params.id);
  res.json({ message: "Booking deleted!" });
});


module.exports = router;
