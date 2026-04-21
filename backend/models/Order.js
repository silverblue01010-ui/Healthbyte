import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
  user_id: {type: String, required: true
   
  },

  phone: { 
    type: String   // optional (for display only)
  },

  products: [
    {
      product_id: String,
      name: String,
      price: Number,
      quantity: { type: Number, default: 1 }
    }
  ],

  total_amount: Number,

  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("Order", orderSchema);