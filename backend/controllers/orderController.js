import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const createOrder = async (req, res) => {
  try {
    const { phone, products, user_id } = req.body; // 🔥 ADD user_id

    if (!user_id || !phone || !products) {
      return res.status(400).json({ error: "Missing fields" });
    }

    let total = 0;
    let productDetails = [];

    for (let item of products) {
      const product = await Product.findOne({ product_id: item.product_id });

      if (!product) continue;

      const itemTotal = product.price * item.quantity;
      total += itemTotal;

      productDetails.push({
        product_id: product.product_id,
        name: product.product_name,
        price: product.price,
        quantity: item.quantity
      });
    }

    const newOrder = new Order({
      user_id,   // 🔥 IMPORTANT
      phone,
      products: productDetails,
      total_amount: total
    });

    await newOrder.save();

    res.status(201).json({ message: "Order Created", order: newOrder });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getMyOrders = async (req, res) => {
  try {
    const userId = req.user?.id;

    if (!userId) {
      return res.status(401).json({ error: "User not authenticated" });
    }

    const orders = await Order.aggregate([
      {
        $match: { user_id: userId }
      },
      {
        $unwind: "$products"
      },
      {
        $lookup: {
          from: "products", // collection name in MongoDB
          localField: "products.product_id",
          foreignField: "product_id",
          as: "productDetails"
        }
      },
      {
        $unwind: {
          path: "$productDetails",
          preserveNullAndEmptyArrays: true
        }
      },
      {
        $group: {
          _id: "$_id",
          user_id: { $first: "$user_id" },
          phone: { $first: "$phone" },
          total_amount: { $first: "$total_amount" },
          createdAt: { $first: "$createdAt" },
          products: {
            $push: {
              product_id: "$products.product_id",
              quantity: "$products.quantity",

              // 🔥 merged product data
              product_name: "$productDetails.product_name",
              product_brand: "$productDetails.product_brand",
              image_url: "$productDetails.image_url",
              price: "$productDetails.price",
                  category: "$productDetails.category",
                   nutrition_values: "$productDetails.nutrition_values",
  ingredients: "$productDetails.ingredients"

            }
          }
        }
      },
      {
        $sort: { createdAt: -1 }
      }
    ]);

    res.json(orders);
    console.log("USER ID:", userId);
console.log("ORDERS:", JSON.stringify(orders, null, 2));

  } catch (err) {
    console.error("Get Orders Error:", err);
    res.status(500).json({ error: err.message });
  }
};