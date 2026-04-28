const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  stock: Number,
  images: [{ url: String }],
  isDeleted: { type: Boolean, default: false }
});

module.exports = mongoose.model("Product", productSchema);