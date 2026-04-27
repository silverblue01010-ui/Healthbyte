import Product from "../models/Product.js";
import mongoose  from "mongoose";
// const Product=require('../models/Product')
// CREATE
// export const createProduct = async (req, res) => {
//   try {
//     const product = new Product(req.body);
//     await product.save();
//     res.json(product);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

const safeParse = (data, fallback) => {
  try {
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
};

export const createProduct = async (req, res) => {
  try {
    const product = new Product({
      product_id: req.body.product_id,
      product_name: req.body.product_name,
      product_brand: req.body.product_brand,

      category: safeParse(req.body.category, {}),
      ingredients: safeParse(req.body.ingredients, []),
      nutrition_values: safeParse(req.body.nutrition_values, {}),
      tags: safeParse(req.body.tags, []),
      dietary_info: safeParse(req.body.dietary_info, []),

      price: req.body.price,
      barcode: req.body.barcode,
      net_quantity: req.body.net_quantity,
      health_score: req.body.health_score,

      image_url: req.imageUrl || "",
    });

    await product.save();
    res.json(product);

  } catch (err) {
    console.log("🔥 ERROR:", err);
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
  try {
    const deleted = await Product.findOneAndDelete({
      product_id: req.params.id,
    });

    if (!deleted) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json({ message: "Deleted successfully" });

  } catch (err) {
    console.error("DELETE ERROR:", err);
    res.status(500).json({ message: err.message });
  }
};