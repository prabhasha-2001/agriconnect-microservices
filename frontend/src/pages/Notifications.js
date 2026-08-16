import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { DEMO_FARMER_ID } from "../config";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [status, setStatus] = useState("");

  const load = async () => {
    try {
      const res = await axiosInstance.get(`/api/notifications/farmer/${DEMO_FARMER_ID}`);
      setNotifications(res.data);
    } catch (err) {
      setStatus("Could not load notifications.");
    }
  };

  useEffect(() => { load(); }, []);

  const markRead = async (id) => {
    try {
      await axiosInstance.put(`/api/notifications/${id}/read`);
      load();
    } catch (err) {
      setStatus("Failed to mark as read.");
    }
  };

  return (
    <div style={styles.page}>
      <style>{`
        @keyframes riseIn {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .nt-card { animation: riseIn 0.35s ease both; }
        .nt-mark:hover { background: #163A2A; }
      `}</style>

      <div style={styles.shell}>
        <header style={styles.header}>
          <p style={styles.eyebrow}>Stay updated</p>
          <h1 style={styles.title}>Notifications</h1>
        </header>

        {status && (
          <p style={{ ...styles.status, color: "#8C3B1B" }}>{status}</p>
        )}

        {notifications.length === 0 ? (
          <div style={styles.emptyCard}>
            <div style={styles.emptyIcon}>
              <BellIcon />
            </div>
            <h3 style={styles.emptyTitle}>No notifications yet</h3>
            <p style={styles.emptyText}>You're all caught up.</p>
          </div>
        ) : (
          <div style={styles.list}>
            {notifications.map((n, i) => (
              <div
                key={n.id}
                className="nt-card"
                style={{
                  ...styles.card,
                  animationDelay: `${i * 0.05}s`,
                  borderLeft: n.isRead ? "3px solid #E4DFD3" : "3px solid #1B4332",
                  background: n.isRead ? "#FFFFFF" : "#F3F8F5",
                }}
              >
                <div style={styles.cardTop}>
                  <div style={styles.titleRow}>
                    {!n.isRead && <span style={styles.unreadDot} />}
                    <strong style={styles.notifTitle}>{n.title}</strong>
                  </div>
                  <span style={styles.typeTag}>{n.type}</span>
                </div>
                <p style={styles.message}>{n.message}</p>
                {!n.isRead && (
                  <button
                    className="nt-mark"
                    onClick={() => markRead(n.id)}
                    style={styles.markButton}
                  >
                    Mark as read
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function BellIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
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
  status: {
    fontSize: 14,
    marginBottom: "1rem",
  },
  emptyCard: {
    background: "#FFFFFF",
    borderRadius: 14,
    padding: "2rem",
    textAlign: "center",
    boxShadow: "0 2px 8px rgba(27, 67, 50, 0.06)",
  },
  emptyIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    background: "#E9F2EC",
    color: "#1B4332",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    margin: "0 auto 0.75rem",
  },
  emptyTitle: {
    color: "#1B4332",
    fontFamily: "'Fraunces', Georgia, serif",
    margin: "0 0 0.3rem",
  },
  emptyText: {
    color: "#7A7364",
    fontSize: 14,
    margin: 0,
  },
  list: {
    display: "flex",
    flexDirection: "column",
    gap: "0.75rem",
  },
  card: {
    borderRadius: 12,
    padding: "0.9rem 1.1rem",
    boxShadow: "0 2px 8px rgba(27, 67, 50, 0.05)",
  },
  cardTop: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: "0.5rem",
    flexWrap: "wrap",
  },
  titleRow: {
    display: "flex",
    alignItems: "center",
    gap: "0.45rem",
  },
  unreadDot: {
    width: 7,
    height: 7,
    borderRadius: "50%",
    background: "#1B4332",
    flexShrink: 0,
  },
  notifTitle: {
    fontSize: 15,
    color: "#1B1B1B",
  },
  typeTag: {
    fontSize: 11.5,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
    color: "#7A7364",
    background: "#F1EEE4",
    padding: "0.15rem 0.5rem",
    borderRadius: 999,
    fontWeight: 600,
  },
  message: {
    margin: "0.5rem 0 0",
    fontSize: 14,
    color: "#3A362E",
    lineHeight: 1.5,
  },
  markButton: {
    marginTop: "0.7rem",
    background: "#1B4332",
    color: "#F7F5EF",
    border: "none",
    borderRadius: 7,
    padding: "0.4rem 0.85rem",
    fontSize: 12.5,
    fontWeight: 600,
    cursor: "pointer",
    transition: "background 0.2s ease",
  },
};