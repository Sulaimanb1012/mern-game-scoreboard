import { useEffect, useState } from "react";

const API = "http://localhost:4000";

export default function Leaderboard() {
  const [games, setGames] = useState([]);
  const [game, setGame] = useState("");
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);

 
  useEffect(() => {
    const loadGames = async () => {
      try {
        const res = await fetch(`${API}/api/scores/games`);
        const data = await res.json();

        if (!res.ok) throw new Error(data?.error || "Kon games niet laden");

        setGames(data);
        setGame(data[0] || "");
      } catch (e) {
        console.error(e);
        setGames([]);
        setGame("");
      }
    };

    loadGames();
  }, []);

  useEffect(() => {
    const loadLeaderboard = async () => {
      if (!game) {
        setScores([]);
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const res = await fetch(
          `${API}/api/scores/leaderboard?game=${encodeURIComponent(game)}&limit=10`
        );
        const data = await res.json();
        if (!res.ok) throw new Error(data?.error || "Kon leaderboard niet laden");
        setScores(Array.isArray(data) ? data : []);
      } catch (e) {
        console.error(e);
        setScores([]);
      } finally {
        setLoading(false);
      }
    };

    loadLeaderboard();
  }, [game]);

  return (
    <div style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <h2>🏆 Leaderboard</h2>

      <div style={{ margin: "12px 0 16px", display: "flex", gap: 10, alignItems: "center" }}>
        <b>Game:</b>
        {games.length === 0 ? (
          <span>Geen games</span>
        ) : (
          <select
            value={game}
            onChange={(e) => setGame(e.target.value)}
            style={{ padding: 10, borderRadius: 8, border: "1px solid #ddd" }}
          >
            {games.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        )}
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : scores.length === 0 ? (
        <p style={{ opacity: 0.8 }}>Geen scores gevonden</p>
      ) : (
        <ol>
          {scores.map((s, i) => (
            <li key={s._id} style={{ marginBottom: 8 }}>
              <b>#{i + 1}</b> {s.user?.email ?? "Unknown"} — <b>{s.value}</b>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
