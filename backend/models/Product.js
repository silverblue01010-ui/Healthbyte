import mongoose, { Model, model } from "mongoose";

const productSchema = new mongoose.Schema({
  product_id: { type: String, required: true, unique: true },
  product_name: String,
  product_brand: String,

  category: {
    type: { type: String },
    product_type: String,
  },

  ingredients: [String],

  nutrition_values: [
    {
      name: String,   // energy, protein, fiber, etc.
      value: Number,
      unit: String,
    },
  ],

  price: Number,
  net_quantity: String,
  barcode: String,
  dietary_info: [String],
  image_url: String,
  health_score: Number,
  tags: [String],
});

const Product= mongoose.model("products",productSchema)

export default Product