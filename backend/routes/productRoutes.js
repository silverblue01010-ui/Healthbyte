
import express from "express";
const router=express.Router()


import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";



router.post("/", createProduct);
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

export default router;