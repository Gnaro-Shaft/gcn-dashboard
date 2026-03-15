import { useState } from "react";
import { login } from "../api"; // ← on importe notre fonction

function Login({ onLogin }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    setLoading(true); // affiche "Connexion..."
    setError(false);

    /*
      On appelle la vraie API maintenant.
      login() retourne true ou false.
    */
    const success = await login(password);

    if (success) {
      onLogin();
    } else {
      setError(true);
      setLoading(false);
    }
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleLogin();
  }

  return (
    <div style={styles.screen}>
      <div style={styles.grid}></div>
      <div style={styles.card}>
        <span style={styles.logo}>GCN.dev</span>
        <h1 style={styles.title}>Accès privé</h1>
        <p style={styles.subtitle}>// dashboard personnel</p>

        <label style={styles.label}>Mot de passe</label>

        <input
          style={{
            ...styles.input,
            borderColor: error ? "var(--danger)" : "var(--border)",
          }}
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError(false);
          }}
          onKeyDown={handleKeyDown}
          disabled={loading}
        />

        <button
          style={{
            ...styles.btn,
            opacity: loading ? 0.6 : 1,
            cursor: loading ? "not-allowed" : "pointer",
          }}
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Connexion..." : "Accéder au dashboard →"}
        </button>

        {error && (
          <p style={styles.error}>⚠ Mot de passe incorrect. Réessaie.</p>
        )}
      </div>
    </div>
  );
}

const styles = {
  screen: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "2rem",
    position: "relative",
    overflow: "hidden",
    background: "var(--bg)",
  },
  grid: {
    position: "absolute",
    inset: 0,
    backgroundImage: `
      linear-gradient(var(--border) 1px, transparent 1px),
      linear-gradient(90deg, var(--border) 1px, transparent 1px)
    `,
    backgroundSize: "60px 60px",
    opacity: 0.3,
    maskImage:
      "radial-gradient(ellipse 70% 70% at 50% 50%, black 30%, transparent 100%)",
  },
  card: {
    position: "relative",
    width: "100%",
    maxWidth: "420px",
    background: "var(--bg2)",
    border: "1px solid var(--border)",
    padding: "3rem",
  },
  logo: {
    fontFamily: "var(--font-mono)",
    fontSize: "0.85rem",
    color: "var(--accent)",
    letterSpacing: "0.1em",
    marginBottom: "2rem",
    display: "block",
  },
  title: {
    fontSize: "1.8rem",
    fontWeight: 300,
    letterSpacing: "-0.02em",
    marginBottom: "0.5rem",
  },
  subtitle: {
    fontFamily: "var(--font-mono)",
    fontSize: "0.78rem",
    color: "var(--muted)",
    marginBottom: "2.5rem",
  },
  label: {
    display: "block",
    fontFamily: "var(--font-mono)",
    fontSize: "0.72rem",
    color: "var(--muted)",
    textTransform: "uppercase",
    letterSpacing: "0.1em",
    marginBottom: "0.6rem",
  },
  input: {
    width: "100%",
    background: "var(--bg3)",
    border: "1px solid var(--border)",
    color: "var(--text)",
    fontFamily: "var(--font-mono)",
    fontSize: "0.95rem",
    padding: "0.85rem 1rem",
    outline: "none",
    marginBottom: "1.5rem",
    display: "block",
  },
  btn: {
    width: "100%",
    padding: "0.9rem",
    background: "var(--accent)",
    color: "#000",
    fontFamily: "var(--font-mono)",
    fontSize: "0.82rem",
    fontWeight: 500,
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    border: "none",
  },
  error: {
    fontFamily: "var(--font-mono)",
    fontSize: "0.78rem",
    color: "var(--danger)",
    marginTop: "1rem",
  },
};

export default Login;
