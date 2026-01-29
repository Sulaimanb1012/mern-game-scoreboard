import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { apiFetch, setToken } from "../api/client";
// Register pagina component
export default function Register() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const data = await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      // token opslaan
      setToken(data.token);

      // door naar dashboard
      navigate("/");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ maxWidth: 520, margin: "80px auto", padding: 20 }}>
      <h1>Register</h1>

      <form onSubmit={handleRegister} style={{ display: "grid", gap: 12 }}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          required
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: 12, borderRadius: 10, border: "1px solid #ddd" }}
        />

        <input
          type="password"
          placeholder="Wachtwoord (min 6)"
          value={password}
          required
          minLength={6}
          autoComplete="new-password"
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: 12, borderRadius: 10, border: "1px solid #ddd" }}
        />

        <button
          type="submit"
          style={{
            padding: 12,
            borderRadius: 10,
            border: 0,
            background: "#111",
            color: "white",
            cursor: "pointer",
          }}
        >
          Account maken
        </button>

        {error && <p style={{ color: "red" }}>{error}</p>}
      </form>

      <p style={{ marginTop: 12 }}>
        Al een account? <Link to="/login">Login</Link>
      </p>
    </div>
  );
}
