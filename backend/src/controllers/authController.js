import User from "../models/User.js";
import jwt from "jsonwebtoken";

const createToken = (userId) => {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

// REGISTER
export const register = async (req, res) => {
  const { email, password } = req.body;

  try {
    if (!email || !password) {
      return res.status(400).json({ error: "Vul alle velden in" });
    }

    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ error: "Email bestaat al" });
    }

    const user = await User.create({ email, password });
    const token = createToken(user._id);

    res.status(201).json({ email: user.email, token });
  } catch (err) {
    console.log("AUTH ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};

// LOGIN
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ error: "Onjuiste gegevens" });
    }

    const match = await user.comparePassword(password);
    if (!match) {
      return res.status(400).json({ error: "Onjuiste gegevens" });
    }

    const token = createToken(user._id);
    res.status(200).json({ email: user.email, token });
  } catch (err) {
    console.log("AUTH ERROR:", err);
    res.status(500).json({ error: err.message });
  }
};
