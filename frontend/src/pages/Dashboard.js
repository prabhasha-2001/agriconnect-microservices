import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { DEMO_FARMER_ID } from "../config";

export default function Dashboard() {
  const [farmer, setFarmer] = useState(null);
  const [cropCount, setCropCount] = useState(0);
  const [unreadCount, setUnreadCount] = useState(0);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [farmerRes, cropsRes, notifsRes] = await Promise.all([
          axiosInstance.get(`/api/farmers/${DEMO_FARMER_ID}`),
          axiosInstance.get(`/api/crops/farmer/${DEMO_FARMER_ID}`),
          axiosInstance.get(`/api/notifications/farmer/${DEMO_FARMER_ID}`),
        ]);

        setFarmer(farmerRes.data);
        setCropCount(cropsRes.data.length);
        setUnreadCount(
          notifsRes.data.filter((n) => !n.isRead).length
        );
      } catch (err) {
        setError(
          "Could not load dashboard data. Make sure demo data exists (farmer id " +
            DEMO_FARMER_ID +
            ")."
        );
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  return (
    <div style={styles.page}>
      <style>{`
        @keyframes riseIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .db-card {
          animation: riseIn 0.5s ease both;
        }

        .db-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 24px rgba(27, 67, 50, 0.14);
        }

        .db-skeleton {
          background: linear-gradient(
            90deg,
            #eee 25%,
            #f5f5f5 37%,
            #eee 63%
          );
          background-size: 400px 100%;
          animation: shimmer 1.4s infinite linear;
          border-radius: 6px;
        }

        @keyframes shimmer {
          0% {
            background-position: -200px 0;
          }
          100% {
            background-position: 200px 0;
          }
        }
      `}</style>

      <div style={styles.shell}>
        <header style={styles.header}>
          <div>
            <p style={styles.eyebrow}>Farm overview</p>

            <h1 style={styles.title}>
              {loading
                ? "Welcome back"
                : farmer
                ? `Welcome back, ${farmer.name.split(" ")[0]}`
                : "Dashboard"}
            </h1>
          </div>

          <div style={styles.badge}>ID #{DEMO_FARMER_ID}</div>
        </header>

        {error && (
          <div style={styles.errorBanner}>
            <span style={styles.errorDot} />
            {error}
          </div>
        )}

        <div style={styles.grid}>
          <StatCard
            className="db-card"
            style={{ animationDelay: "0.05s" }}
            icon={<FarmerIcon />}
            label="Farmer"
            loading={loading}
            value={farmer ? farmer.name : null}
            accent="#D4A24C"
          />

          <StatCard
            className="db-card"
            style={{ animationDelay: "0.15s" }}
            icon={<CropIcon />}
            label="My Crops"
            loading={loading}
            value={cropCount}
            hint="active plots"
            accent="#1B4332"
          />

          <StatCard
            className="db-card"
            style={{ animationDelay: "0.25s" }}
            icon={<BellIcon />}
            label="Unread Notifications"
            loading={loading}
            value={unreadCount}
            hint={
              unreadCount > 0
                ? "needs attention"
                : "all caught up"
            }
            accent="#B3541E"
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  hint,
  accent,
  loading,
  className,
  style,
}) {
  return (
    <div
      className={className}
      style={{
        ...styles.card,
        ...style,
        borderTop: `3px solid ${accent}`,
      }}
    >
      <div
        style={{
          ...styles.iconWrap,
          background: `${accent}1A`,
          color: accent,
        }}
      >
        {icon}
      </div>

      <p style={styles.cardLabel}>{label}</p>

      {loading ? (
        <div
          className="db-skeleton"
          style={{
            height: 28,
            width: "70%",
            marginTop: 6,
          }}
        />
      ) : (
        <>
          <p style={styles.cardValue}>{value ?? "—"}</p>

          {hint && (
            <p style={styles.cardHint}>{hint}</p>
          )}
        </>
      )}
    </div>
  );
}

function FarmerIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21v-1a8 8 0 0 1 16 0v1" />
    </svg>
  );
}

function CropIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 22V12M12 12c0-4 2-7 6-8-1 4-2 7-6 8ZM12 12C12 8 10 5 6 4c1 4 2 7 6 8Z" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
    </svg>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background:
      "linear-gradient(180deg, #F7F5EF 0%, #F1EEE4 100%)",
    fontFamily:
      "'Work Sans', 'Segoe UI', system-ui, sans-serif",
    padding: "2.5rem 1.25rem",
  },

  shell: {
    maxWidth: 880,
    margin: "0 auto",
  },

  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginBottom: "2rem",
    flexWrap: "wrap",
    gap: "1rem",
  },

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

  badge: {
    background: "#1B4332",
    color: "#F7F5EF",
    padding: "0.4rem 0.85rem",
    borderRadius: 999,
    fontSize: 13,
    fontWeight: 600,
    letterSpacing: "0.02em",
  },

  errorBanner: {
    display: "flex",
    alignItems: "center",
    gap: "0.6rem",
    background: "#FBEAE5",
    color: "#8C3B1B",
    border: "1px solid #F0C7B8",
    padding: "0.75rem 1rem",
    borderRadius: 10,
    fontSize: 14,
    marginBottom: "1.5rem",
  },

  errorDot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: "#B3541E",
    flexShrink: 0,
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "1.1rem",
  },

  card: {
    background: "#FFFFFF",
    borderRadius: 14,
    padding: "1.25rem 1.4rem",
    boxShadow:
      "0 2px 8px rgba(27, 67, 50, 0.06)",
    transition:
      "transform 0.2s ease, box-shadow 0.2s ease",
  },

  iconWrap: {
    width: 36,
    height: 36,
    borderRadius: 10,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "0.85rem",
  },

  cardLabel: {
    fontSize: 13,
    color: "#7A7364",
    fontWeight: 600,
    margin: 0,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
  },

  cardValue: {
    fontSize: "1.6rem",
    fontWeight: 700,
    color: "#1B1B1B",
    margin: "0.35rem 0 0",
    fontFamily: "'Fraunces', Georgia, serif",
  },

  cardHint: {
    fontSize: 12.5,
    color: "#9A9184",
    margin: "0.3rem 0 0",
  },
};