import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import productRoutes from "./routes/productRoutes.js";
import userRoutes from "./routes/authRoutes.js"
import orderRoutes from "./routes/orderRoutes.js";


dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// routes
app.use("/api/products", productRoutes);
app.use("/api/user",userRoutes)
app.use("/api/orders", orderRoutes);

console.log("JWT_SECRET:", process.env.JWT_SECRET);
app.listen(5000, () => {
  console.log("Server running on port 5000");
});