
import express from "express";
const router=express.Router()
import Product from "../models/Product.js";
import axios from "axios";
import { imageUploadMiddleware } from "../middleware/imagekitservice.js";



import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";



router.post("/add",imageUploadMiddleware, createProduct);
router.get("/", getProducts);
router.get("/:id", getProductById);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);
router.post("/by-ids", async (req, res) => {
  const { ids } = req.body;

  const products = await Product.find({
    product_id: { $in: ids }
  });

  res.json(products);
});


router.post("/recommend", async (req, res) => {
  try {
    console.log("REQ BODY:", req.body);

    const products = await Product.find({});
    console.log("PRODUCTS COUNT:", products.length);

    if (!req.body.target) {
      return res.status(400).json({ error: "Target product required" });
    }

    const cleanProducts = products.map(p => ({
      product_name: p.product_name || "",
      product_brand: p.product_brand || "",
      image_url: p.image_url || "",
      price: p.price || 0,
      tags: p.tags || [],
      category: p.category || {},
      ingredients: p.ingredients || [],
      nutrition_values: p.nutrition_values || {}
    }));

    const response = await axios.post(
      "http://127.0.0.1:8000/recommend",
      {
        target: req.body.target,
        products: cleanProducts
      },
      {
        timeout: 5000 // avoid hanging
      }
    );

    res.json(response.data);

  } catch (err) {
    console.error("FULL ERROR:", err.response?.data || err.message || err);

    res.status(500).json({
      error: err.response?.data || err.message || "Unknown error"
    });
  }
});


router.post("/recipe-recommend", async (req, res) => {
  try {
    console.log("Recipe Request Body:", req.body);

    // ✅ Fetch all products (or user-specific later)
    const products = await Product.find({});
    console.log("Products Count:", products.length);

    // ✅ Clean data for ML service
    const cleanProducts = products.map(p => ({
      product_name: p.product_name || "",
      category: p.category || {},
      ingredients: p.ingredients || []
    }));

    // ✅ Call FastAPI
    const response = await axios.post(
      "http://127.0.0.1:8000/recipe-recommend",
      {
        target: req.body.target || "", // optional
        products: cleanProducts
      },
      {
        timeout:15000
      }
    );

    console.log("ML Recipe Response:", response.data);

    res.json(response.data);

  } catch (err) {
    console.error("FULL ERROR:", err.response?.data || err.message);

    res.status(500).json({
      error: err.response?.data || err.message || "Recipe API failed"
    });
  }
});

export default router;