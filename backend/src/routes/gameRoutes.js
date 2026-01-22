import express from "express";
import {
  getGames,
  createGame,
  deleteGame,
} from "../controllers/gameController.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = express.Router();

router.use(requireAuth);

router.get("/", getGames);
router.post("/", createGame);
router.delete("/:id", deleteGame);

export default router;
