import Product from "../models/Product.js";
import mongoose  from "mongoose";
// const Product=require('../models/Product')
// CREATE
export const createProduct = async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET ALL
export const getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// GET ONE


export const getProductById = async (req, res) => {
  try {
    const param = req.params.id.trim();

    const conditions = [];

    // 🔹 always match product_id as STRING
    conditions.push({ product_id: param.toString() });

    // 🔹 name search (case-insensitive)
    conditions.push({
      product_name: { $regex: param, $options: "i" }
    });

    // 🔹 _id only if valid
    if (mongoose.Types.ObjectId.isValid(param)) {
      conditions.push({ _id: param });
    }

    const product = await Product.findOne({
      $or: conditions
    });

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(product);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
export const updateProduct = async (req, res) => {
  const updated = await Product.findOneAndUpdate(
    { product_id: req.params.id },
    req.body,
    { new: true }
  );
  res.json(updated);
};

// DELETE
export const deleteProduct = async (req, res) => {
  await Product.findOneAndDelete({
    product_id: req.params.id,
  });
  res.json({ message: "Deleted" });
};