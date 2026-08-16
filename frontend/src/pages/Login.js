import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { startLogin } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    try {
      await startLogin();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.page}>
      <style>{`
        @keyframes riseIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .lg-card { animation: riseIn 0.45s ease both; }
        .lg-button:hover:not(:disabled) { background: #163A2A; }
        .lg-button:disabled { opacity: 0.7; cursor: default; }
      `}</style>

      <div className="lg-card" style={styles.card}>
        <div style={styles.badge}><LeafIcon /></div>
        <p style={styles.eyebrow}>Welcome to</p>
        <h1 style={styles.title}>AgriConnect</h1>
        <p style={styles.description}>
          Sign in securely using OAuth 2.0 Authorization Code + PKCE.
        </p>

        <button
          className="lg-button"
          type="button"
          disabled={loading}
          onClick={handleLogin}
          style={styles.button}
        >
          {loading ? "Redirecting..." : "Continue with OAuth 2.0"}
        </button>

        <p style={styles.hint}>
          Demo account: <code style={styles.code}>farmer1 / password123</code>
        </p>
      </div>
    </div>
  );
}

function LeafIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#F7F5EF" strokeWidth="2">
      <path d="M12 22V12M12 12c0-4 2-7 6-8-1 4-2 7-6 8ZM12 12C12 8 10 5 6 4c1 4 2 7 6 8Z" />
    </svg>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #F7F5EF 0%, #F1EEE4 100%)",
    fontFamily: "'Work Sans', 'Segoe UI', system-ui, sans-serif",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "1.5rem",
  },
  card: {
    width: "100%",
    maxWidth: 360,
    background: "#FFFFFF",
    borderRadius: 16,
    padding: "2rem 1.75rem",
    boxShadow: "0 8px 28px rgba(27, 67, 50, 0.1)",
    textAlign: "center",
  },
  badge: {
    width: 48,
    height: 48,
    borderRadius: 12,
    background: "#1B4332",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 1rem",
  },
  eyebrow: {
    textTransform: "uppercase",
    letterSpacing: "0.14em",
    fontSize: 11.5,
    fontWeight: 600,
    color: "#6B4226",
    margin: 0,
  },
  title: {
    fontSize: "1.75rem",
    fontWeight: 700,
    color: "#1B4332",
    margin: "0.2rem 0 0.75rem",
    fontFamily: "'Fraunces', Georgia, serif",
  },
  description: {
    fontSize: 13.5,
    lineHeight: 1.6,
    color: "#7A7364",
    margin: "0 0 1.5rem",
  },
  button: {
    width: "100%",
    background: "#1B4332",
    color: "#F7F5EF",
    border: "none",
    borderRadius: 8,
    padding: "0.75rem",
    fontSize: 14.5,
    fontWeight: 600,
    cursor: "pointer",
    transition: "background 0.2s ease",
  },
  hint: {
    fontSize: 12.5,
    color: "#9A9184",
    marginTop: "1.25rem",
    marginBottom: 0,
  },
  code: {
    background: "#F1EEE4",
    padding: "0.1rem 0.4rem",
    borderRadius: 4,
    color: "#1B4332",
    fontSize: 12,
  },
};
