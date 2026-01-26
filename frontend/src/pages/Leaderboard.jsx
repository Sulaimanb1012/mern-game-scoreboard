import { useEffect, useState } from "react";

const API = "http://localhost:4000";

export default function Leaderboard() {
  const [scores, setScores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadLeaderboard = async () => {
      try {
        setLoading(true);
        setError("");

       
        const res = await fetch(`${API}/api/games/leaderboard`);
        const data = await res.json();

        if (!res.ok) throw new Error(data?.error || "Kon leaderboard niet laden");

        setScores(Array.isArray(data) ? data : []);
      } catch (e) {
        setError(e.message);
        setScores([]);
      } finally {
        setLoading(false);
      }
    };

    loadLeaderboard();
  }, []);

  return (
    <div style={{ padding: 24, maxWidth: 900, margin: "0 auto" }}>
      <h2>🏆 Leaderboard (Top 50)</h2>

      {error && <p style={{ color: "crimson" }}>{error}</p>}

      {loading ? (
        <p>Loading...</p>
      ) : scores.length === 0 ? (
        <p style={{ opacity: 0.8 }}>Geen scores gevonden</p>
      ) : (
        <ol>
          {scores.map((s, i) => (
            <li key={s._id} style={{ marginBottom: 8 }}>
              <b>#{i + 1}</b>{" "}
              {s.userId?.email ?? "Unknown"} —{" "}
              <b>{s.gameName}</b> — Score: <b>{s.score}</b>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}
