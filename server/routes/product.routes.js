const express = require("express");
const { getProducts, createProduct } = require("../controllers/product.controller.js");

const router = express.Router();

router.get("/", getProducts);
router.post("/", createProduct);

module.exports = router;