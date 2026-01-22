import express from "express";
import requireAuth from "../middleware/requireAuth.js";
import { submitScore, getLeaderboard, getGames } from "../controllers/scoreController.js";

const router = express.Router();


router.get("/games", getGames);
router.get("/leaderboard", getLeaderboard);


router.post("/", requireAuth, submitScore);

export default router;
