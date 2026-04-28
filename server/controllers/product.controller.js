const Product = require("../models/product.model.js");

exports.getProducts = async (req, res) => {
  const products = await Product.find({ isDeleted: false });
  res.json(products);
};

exports.createProduct = async (req, res) => {
  const product = new Product(req.body);
  await product.save();
  res.json(product);
};