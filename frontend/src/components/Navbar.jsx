import { Link, useNavigate } from "react-router-dom";
import "../App.css";

export default function Navbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div style={styles.nav}>
      <Link to="/" style={styles.logo}>Game Scoreboard</Link>

      <div style={styles.right}>
        <Link to="/leaderboard" style={styles.link}>Leaderboard</Link>

        {!token ? (
          <>
            <Link to="/login" style={styles.link}>Login</Link>
            <Link to="/register" style={styles.link}>Register</Link>
          </>
        ) : (
          <button onClick={logout} style={styles.btn}>Logout</button>
        )}
      </div>
    </div>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottom: "1px solid #eee",
  },
  logo: { fontWeight: "bold", textDecoration: "none", color: "#111" },
  right: { display: "flex", gap: 12, alignItems: "center" },
  link: { textDecoration: "none", color: "#111" }, 
  btn: {
    padding: "8px 12px",
    borderRadius: 10,
    border: "none",
    background: "#111",
    color: "white",
    cursor: "pointer",
  },
};
