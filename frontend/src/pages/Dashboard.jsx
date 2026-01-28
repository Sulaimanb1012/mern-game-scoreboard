import { useEffect, useState } from "react";
import { apiFetch } from "../api/client";
import "../App.css";

export default function Dashboard() {
  const [games, setGames] = useState([]);
  const [gameName, setGameName] = useState("FIFA");
  const [score, setScore] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchGames = async () => {
    setError("");
    setLoading(true);
    try {
      // ✅ jouw backend: GET games
      const data = await apiFetch("/api/games");
      setGames(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGames();
  }, []);

  const handleAddGame = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // ✅ jouw backend verwacht: { gameName, score }
      await apiFetch("/api/games", {
        method: "POST",
        body: JSON.stringify({ gameName, score: Number(score) }),
      });

      setScore("");
      fetchGames();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = async (id) => {
    setError("");
    try {
      await apiFetch(`/api/games/${id}`, { method: "DELETE" });
      setGames((prev) => prev.filter((g) => g._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={styles.page}>
      <h1>Dashboard</h1>
      <p style={{ color: "#555" }}>
        Hier zie je alleen jouw games + scores (token verplicht).
      </p>

      <div style={styles.grid}>
        <section style={styles.card}>
          <h2>Game score toevoegen</h2>

          <form onSubmit={handleAddGame} style={styles.form}>
            <label style={styles.label}>Game naam</label>
            <input
              value={gameName}
              onChange={(e) => setGameName(e.target.value)}
              placeholder="Bijv. FIFA, Fortnite, Rocket League"
              style={styles.input}
              required
            />

            <label style={styles.label}>Score</label>
            <input
              value={score}
              onChange={(e) => setScore(e.target.value)}
              placeholder="Bijv. 1200"
              style={styles.input}
              required
              type="number"
            />

            <button style={styles.btn}>Opslaan</button>
          </form>

          {error && <p style={styles.error}>{error}</p>}
        </section>

        <section style={styles.card}>
          <h2>Mijn scores</h2>

          {loading ? (
            <p>Loading...</p>
          ) : games.length === 0 ? (
            <p>Geen games gevonden.</p>
          ) : (
            <ul style={styles.list}>
              {games.map((g) => (
                <li key={g._id} style={styles.item}>
                  <div>
                    <strong>{g.gameName}</strong>{" "}
                    <span style={{ color: "#555" }}>— {g.score} punten</span>

                    <div style={{ fontSize: 12, color: "#888" }}>
                      {g.createdAt ? new Date(g.createdAt).toLocaleString() : ""}
                    </div>
                  </div>

                  <button
                    onClick={() => handleDelete(g._id)}
                    style={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

const styles = {
  page: { maxWidth: 1000, margin: "30px auto", padding: 16 },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 },
  card: {
    border: "1px solid #e5e5e5",
    borderRadius: 14,
    padding: 16,
  },
  form: { display: "flex", flexDirection: "column", gap: 8 },
  label: { fontSize: 13, color: "#444" },
  input: { padding: 10, borderRadius: 10, border: "1px solid #ddd" },
  btn: {
    marginTop: 6,
    padding: 12,
    borderRadius: 10,
    border: "none",
    background: "#111",
    color: "white",
    cursor: "pointer",
  },
  list: {
    listStyle: "none",
    padding: 0,
    margin: 0,
    display: "flex",
    flexDirection: "column",
    gap: 10,
  },
  item: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    border: "1px solid #eee",
    borderRadius: 12,
    padding: 12,
  },
  deleteBtn: {
    padding: "8px 10px",
    borderRadius: 10,
    border: "1px solid crimson",
    background: "transparent",
    color: "crimson",
    cursor: "pointer",
  },
  error: { color: "crimson" },
};
