const mongoose = require("mongoose");

const InventorySchema = new mongoose.Schema({
  itemCode: { type: String, required: true },
  name1: String,
  name2: String,
  price: Number,
  vendorName: String,
  date: { type: Date, required: true }
});

module.exports = mongoose.model("Inventory", InventorySchema);
