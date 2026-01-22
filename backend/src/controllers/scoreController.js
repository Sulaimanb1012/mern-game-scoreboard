import Score from "../models/Score.js";

export const getGames = async (req, res) => {
  try {
    const games = await Score.distinct("game");
    games.sort((a, b) => a.localeCompare(b));
    res.json(games);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


export const getLeaderboard = async (req, res) => {
  try {
    const game = req.query.game || "default";
    const limit = Math.min(parseInt(req.query.limit || "10", 10), 50);

    const top = await Score.find({ game })
      .sort({ value: -1, createdAt: 1 }) 
      .limit(limit)
      .populate("user", "email");

    res.json(top);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
