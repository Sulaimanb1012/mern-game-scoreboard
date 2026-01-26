import express from "express";
import {
  getGames,
  createGame,
  deleteGame,
  getLeaderboard,
} from "../controllers/gameController.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = express.Router();

// 🌍 PUBLIC leaderboard (geen token)
router.get("/leaderboard", getLeaderboard);

// 🔒 alles hieronder heeft token nodig
router.use(requireAuth);

router.get("/", getGames);
router.post("/", createGame);
router.delete("/:id", deleteGame);

export default router;
