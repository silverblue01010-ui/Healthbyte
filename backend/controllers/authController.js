import User from "../models/User.js";
import jwt from "jsonwebtoken";

const JWT_SECRET = "bkasdasd4155adsas4d56a4sda";

export const register = async (req, res) => {
  try {
    const { username, email, phone, password,role } = req.body;

    const existingUser = await User.findOne({
      $or: [{ email }, { phone }]
    });

    if (existingUser) {
      return res.status(400).json({ msg: "User already exists" });
    }

    const user = new User({
      username,
      email,
      phone,
      password,
      role, // ⚠️ plain for now
    });

    await user.save();

    res.json({ msg: "User registered successfully",
      user:user
     });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};



export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user || user.password !== password) {
      return res.status(400).json({ msg: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.json({
      token,
      user: {
        id: user._id,
        role: user.role,
        username: user.username
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};