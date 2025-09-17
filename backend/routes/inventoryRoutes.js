const express = require("express");
const router = express.Router();
const Inventory = require("../models/Inventory");

// Add new inventory item
router.post("/", async (req, res) => {
  try {
    const newItem = new Inventory(req.body);
    await newItem.save();
    res.status(201).json(newItem);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get inventory with filters
router.get("/", async (req, res) => {
  try {
    const { vendorName, date } = req.query;
    let filter = {};

    if (vendorName) filter.vendorName = vendorName;
    if (date) filter.date = new Date(date);

    const items = await Inventory.find(filter);
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
