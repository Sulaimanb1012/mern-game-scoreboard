import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import authRoutes from "./src/routes/authRoutes.js";
import gameRoutes from "./src/routes/gameRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// middleware
app.use(cors());
app.use(express.json());

// routess
app.use("/api/auth", authRoutes);
app.use("/api/games", gameRoutes);

// test route
app.get("/", (req, res) => {
  res.json({ message: "Game Scoreboard API werkt ✅" });
});

// database
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(PORT, () =>
      console.log(`Server draait op http://localhost:${PORT}`)
    );
  })
  .catch((err) => console.log(err));
