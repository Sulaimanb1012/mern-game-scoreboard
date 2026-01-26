import Game from "../models/Game.js";
import mongoose from "mongoose";


export const getGames = async (req, res) => {
  try {
    const games = await Game.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });
    res.status(200).json(games);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};


export const createGame = async (req, res) => {
  const { gameName, score } = req.body;

  try {
    const game = await Game.create({
      gameName,
      score,
      userId: req.user._id,
    });

    res.status(201).json(game);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};


export const deleteGame = async (req, res) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: "Ongeldige ID" });
  }

  const game = await Game.findOneAndDelete({
    _id: id,
    userId: req.user._id,
  });

  if (!game) {
    return res.status(404).json({ error: "Niet gevonden" });
  }

  res.status(200).json(game);
};


export const getLeaderboard = async (req, res) => {
  try {
    const games = await Game.find({})
      .sort({ score: -1, createdAt: -1 }) 
      .limit(50)
      .populate("userId", "email"); 

    res.status(200).json(games);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
};
