import React, { useState } from "react";
import axiosInstance from "../api/axiosInstance";

export default function DiseaseInfo() {
  const [cropName, setCropName] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("");

  const handleSearch = async (e) => {
    e.preventDefault();
    setStatus("Searching...");
    try {
      const res = await axiosInstance.get(`/api/diseases/crop/${cropName}`);
      setResults(res.data);
      setStatus(res.data.length === 0 ? "No diseases found for that crop." : "");
    } catch (err) {
      setStatus("Search failed.");
    }
  };

  return (
    <div style={styles.page}>
      <style>{`
        @keyframes riseIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .di-card { animation: riseIn 0.4s ease both; }
        .di-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 24px rgba(27, 67, 50, 0.14);
        }
        .di-input:focus, .di-button:focus {
          outline: 2px solid #D4A24C;
          outline-offset: 2px;
        }
        .di-button:hover { background: #163A2A; }
      `}</style>

      <div style={styles.shell}>
        <header style={styles.header}>
          <p style={styles.eyebrow}>Crop health</p>
          <h1 style={styles.title}>Disease Information</h1>
        </header>

        <form onSubmit={handleSearch} style={styles.form}>
          <div style={styles.inputWrap}>
            <SearchIcon />
            <input
              className="di-input"
              placeholder="Crop name (e.g. Rice)"
              value={cropName}
              onChange={(e) => setCropName(e.target.value)}
              style={styles.input}
            />
          </div>
          <button className="di-button" type="submit" style={styles.button}>
            Search
          </button>
        </form>

        {status && (
          <p
            style={{
              ...styles.status,
              color: status === "Search failed." ? "#8C3B1B" : "#6B4226",
            }}
          >
            {status}
          </p>
        )}

        <div style={styles.list}>
          {results.map((d, i) => (
            <div
              key={d.id}
              className="di-card"
              style={{ ...styles.card, animationDelay: `${i * 0.06}s` }}
            >
              <div style={styles.cardHead}>
                <div style={styles.iconWrap}>
                  <LeafIcon />
                </div>
                <h3 style={styles.diseaseName}>{d.name}</h3>
              </div>
              <dl style={styles.dl}>
                <Row label="Symptoms" value={d.symptoms} />
                <Row label="Causes" value={d.causes} />
                <Row label="Treatment" value={d.treatment} accent />
                <Row label="Prevention" value={d.prevention} />
              </dl>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Row({ label, value, accent }) {
  return (
    <div style={styles.row}>
      <dt style={{ ...styles.rowLabel, color: accent ? "#1B4332" : "#7A7364" }}>
        {label}
      </dt>
      <dd style={styles.rowValue}>{value}</dd>
    </div>
  );
}

function SearchIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#9A9184" strokeWidth="2">
      <circle cx="11" cy="11" r="7" />
      <path d="m21 21-4.35-4.35" />
    </svg>
  );
}
function LeafIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#B3541E" strokeWidth="2">
      <path d="M12 22V12M12 12c0-4 2-7 6-8-1 4-2 7-6 8ZM12 12C12 8 10 5 6 4c1 4 2 7 6 8Z" />
    </svg>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #F7F5EF 0%, #F1EEE4 100%)",
    fontFamily: "'Work Sans', 'Segoe UI', system-ui, sans-serif",
    padding: "2.5rem 1.25rem",
  },
  shell: { maxWidth: 700, margin: "0 auto" },
  header: { marginBottom: "1.75rem" },
  eyebrow: {
    textTransform: "uppercase",
    letterSpacing: "0.14em",
    fontSize: 12,
    fontWeight: 600,
    color: "#6B4226",
    margin: 0,
  },
  title: {
    fontSize: "2rem",
    fontWeight: 700,
    color: "#1B4332",
    margin: "0.25rem 0 0",
    fontFamily: "'Fraunces', Georgia, serif",
  },
  form: {
    display: "flex",
    gap: "0.6rem",
    marginBottom: "1rem",
  },
  inputWrap: {
    flex: 1,
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    background: "#FFFFFF",
    border: "1px solid #E4DFD3",
    borderRadius: 10,
    padding: "0 0.85rem",
  },
  input: {
    flex: 1,
    border: "none",
    outline: "none",
    padding: "0.7rem 0",
    fontSize: 14.5,
    fontFamily: "inherit",
    background: "transparent",
    color: "#1B1B1B",
  },
  button: {
    background: "#1B4332",
    color: "#F7F5EF",
    border: "none",
    borderRadius: 10,
    padding: "0 1.4rem",
    fontSize: 14.5,
    fontWeight: 600,
    cursor: "pointer",
    transition: "background 0.2s ease",
  },
  status: {
    fontSize: 14,
    marginBottom: "1.25rem",
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  },
  card: {
    background: "#FFFFFF",
    borderRadius: 14,
    padding: "1.25rem 1.4rem",
    boxShadow: "0 2px 8px rgba(27, 67, 50, 0.06)",
    borderLeft: "3px solid #B3541E",
    transition: "transform 0.2s ease, box-shadow 0.2s ease",
  },
  cardHead: {
    display: "flex",
    alignItems: "center",
    gap: "0.6rem",
    marginBottom: "0.85rem",
  },
  iconWrap: {
    width: 32,
    height: 32,
    borderRadius: 8,
    background: "#B3541E1A",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  diseaseName: {
    fontSize: "1.15rem",
    fontWeight: 700,
    color: "#1B1B1B",
    margin: 0,
    fontFamily: "'Fraunces', Georgia, serif",
  },
  dl: { margin: 0 },
  row: {
    display: "flex",
    gap: "0.5rem",
    padding: "0.35rem 0",
    fontSize: 14,
    lineHeight: 1.5,
  },
  rowLabel: {
    minWidth: 90,
    fontWeight: 600,
    fontSize: 12.5,
    textTransform: "uppercase",
    letterSpacing: "0.03em",
    margin: 0,
    flexShrink: 0,
    paddingTop: 1,
  },
  rowValue: {
    margin: 0,
    color: "#3A362E",
  },
};