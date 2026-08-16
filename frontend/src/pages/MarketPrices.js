import React, { useState } from "react";
import axiosInstance from "../api/axiosInstance";

export default function MarketPrices() {
  const [cropName, setCropName] = useState("");
  const [location, setLocation] = useState("");
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState("");

  const searchByCrop = async () => {
    setStatus("Searching...");
    try {
      const res = await axiosInstance.get(`/api/market-prices/crop/${cropName}`);
      setResults(res.data);
      setStatus(res.data.length === 0 ? "No prices found for that crop." : "");
    } catch (err) {
      setStatus("Search failed.");
    }
  };

  const searchByLocation = async () => {
    setStatus("Searching...");
    try {
      const res = await axiosInstance.get(`/api/market-prices/location/${location}`);
      setResults(res.data);
      setStatus(res.data.length === 0 ? "No prices found for that location." : "");
    } catch (err) {
      setStatus("Search failed.");
    }
  };

  return (
    <div style={styles.page}>
      <style>{`
        @keyframes riseIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .mp-panel { animation: riseIn 0.4s ease both; }
        .mp-input:focus {
          outline: none;
          border-color: #1B4332;
          box-shadow: 0 0 0 3px rgba(27, 67, 50, 0.1);
        }
        .mp-button:hover { background: #163A2A; }
        .mp-row:hover { background: #F7F5EF; }
      `}</style>

      <div style={styles.shell}>
        <header style={styles.header}>
          <p style={styles.eyebrow}>Sell smarter</p>
          <h1 style={styles.title}>Market Prices</h1>
        </header>

        <div className="mp-panel" style={styles.searchPanel}>
          <div style={styles.searchRow}>
            <input
              className="mp-input"
              placeholder="Crop name (e.g. Rice)"
              value={cropName}
              onChange={(e) => setCropName(e.target.value)}
              style={styles.input}
            />
            <button className="mp-button" onClick={searchByCrop} style={styles.button}>
              Search by Crop
            </button>
          </div>
          <div style={styles.searchRow}>
            <input
              className="mp-input"
              placeholder="Location (e.g. Kandy)"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              style={styles.input}
            />
            <button className="mp-button" onClick={searchByLocation} style={styles.button}>
              Search by Location
            </button>
          </div>
        </div>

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

        {results.length > 0 && (
          <div className="mp-panel" style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Crop</th>
                  <th style={styles.th}>Market</th>
                  <th style={styles.th}>Location</th>
                  <th style={styles.th}>Price/kg</th>
                  <th style={styles.th}>Date</th>
                </tr>
              </thead>
              <tbody>
                {results.map((p) => (
                  <tr key={p.id} className="mp-row" style={styles.tr}>
                    <td style={styles.td}>{p.crop}</td>
                    <td style={styles.td}>{p.market}</td>
                    <td style={{ ...styles.td, color: "#7A7364" }}>{p.location}</td>
                    <td style={styles.priceCell}>Rs. {p.pricePerKg}</td>
                    <td style={{ ...styles.td, color: "#9A9184" }}>{p.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "linear-gradient(180deg, #F7F5EF 0%, #F1EEE4 100%)",
    fontFamily: "'Work Sans', 'Segoe UI', system-ui, sans-serif",
    padding: "2.5rem 1.25rem",
  },
  shell: { maxWidth: 760, margin: "0 auto" },
  header: { marginBottom: "1.5rem" },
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
  searchPanel: {
    background: "#FFFFFF",
    borderRadius: 14,
    padding: "1.25rem",
    boxShadow: "0 2px 8px rgba(27, 67, 50, 0.06)",
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
    marginBottom: "1.25rem",
  },
  searchRow: {
    display: "flex",
    gap: "0.6rem",
    flexWrap: "wrap",
  },
  input: {
    flex: "1 1 200px",
    padding: "0.6rem 0.75rem",
    fontSize: 14.5,
    fontFamily: "inherit",
    border: "1px solid #E4DFD3",
    borderRadius: 8,
    boxSizing: "border-box",
    color: "#1B1B1B",
    transition: "border-color 0.15s ease, box-shadow 0.15s ease",
  },
  button: {
    background: "#1B4332",
    color: "#F7F5EF",
    border: "none",
    borderRadius: 8,
    padding: "0 1.1rem",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    whiteSpace: "nowrap",
    transition: "background 0.2s ease",
  },
  status: {
    fontSize: 14,
    marginBottom: "1rem",
  },
  tableWrap: {
    background: "#FFFFFF",
    borderRadius: 14,
    boxShadow: "0 2px 8px rgba(27, 67, 50, 0.06)",
    overflow: "hidden",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    textAlign: "left",
    fontSize: 12,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    color: "#7A7364",
    fontWeight: 600,
    padding: "0.85rem 1rem",
    background: "#F7F5EF",
    borderBottom: "1px solid #E4DFD3",
  },
  tr: {
    transition: "background 0.15s ease",
  },
  td: {
    padding: "0.75rem 1rem",
    fontSize: 14,
    color: "#1B1B1B",
    borderBottom: "1px solid #F1EEE4",
  },
  priceCell: {
    padding: "0.75rem 1rem",
    fontSize: 14.5,
    fontWeight: 700,
    color: "#1B4332",
    borderBottom: "1px solid #F1EEE4",
  },
};