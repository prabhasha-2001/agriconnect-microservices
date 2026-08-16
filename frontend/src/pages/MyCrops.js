import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { DEMO_FARMER_ID } from "../config";

const emptyForm = {
  name: "",
  variety: "",
  plantingDate: "",
  fieldSize: "",
  status: "PLANTED",
};

const STATUS_STYLES = {
  PLANTED: { bg: "#FCF3E3", text: "#946522" },
  GROWING: { bg: "#E9F2EC", text: "#1B4332" },
  HARVESTED: { bg: "#F1EEE4", text: "#6B4226" },
};

export default function MyCrops() {
  const [crops, setCrops] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);

    try {
      const res = await axiosInstance.get(
        `/api/crops/farmer/${DEMO_FARMER_ID}`
      );

      setCrops(res.data);
      setStatus("");
    } catch (err) {
      setStatus("Could not load crops.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleAdd = async (e) => {
    e.preventDefault();

    setStatus("Adding crop...");

    try {
      const payload = {
        ...form,
        farmerId: DEMO_FARMER_ID,
        plantingDate: form.plantingDate || null,
        fieldSize: form.fieldSize || null,
      };

      await axiosInstance.post("/api/crops", payload);

      setForm(emptyForm);
      setStatus("Crop added successfully.");

      load();
    } catch (err) {
      setStatus("Failed to add crop.");
    }
  };

  const handleDelete = async (id) => {
    setStatus("Deleting crop...");

    try {
      await axiosInstance.delete(`/api/crops/${id}`);

      setStatus("Crop deleted successfully.");

      load();
    } catch (err) {
      setStatus("Failed to delete crop.");
    }
  };

  return (
    <div style={styles.page}>
      <style>{`
        @keyframes riseIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .mc-panel {
          animation: riseIn 0.4s ease both;
        }

        .mc-input:focus,
        .mc-select:focus {
          outline: none;
          border-color: #1B4332;
          box-shadow: 0 0 0 3px rgba(27, 67, 50, 0.1);
        }

        .mc-button:hover {
          background: #163A2A;
        }

        .mc-delete:hover {
          background: #FBEAE5;
          color: #8C3B1B;
          border-color: #F0C7B8;
        }

        .mc-row:hover {
          background: #F7F5EF;
        }
      `}</style>

      <div style={styles.shell}>
        <header style={styles.header}>
          <p style={styles.eyebrow}>Your fields</p>
          <h1 style={styles.title}>My Crops</h1>
        </header>

        <form
          onSubmit={handleAdd}
          className="mc-panel"
          style={styles.formPanel}
        >
          <div style={styles.formGrid}>
            <input
              className="mc-input"
              name="name"
              placeholder="Crop name"
              value={form.name}
              onChange={handleChange}
              required
              style={styles.input}
            />

            <input
              className="mc-input"
              name="variety"
              placeholder="Variety"
              value={form.variety}
              onChange={handleChange}
              style={styles.input}
            />

            <input
              className="mc-input"
              type="date"
              name="plantingDate"
              value={form.plantingDate}
              onChange={handleChange}
              style={styles.input}
            />

            <input
              className="mc-input"
              name="fieldSize"
              placeholder="Field size"
              value={form.fieldSize}
              onChange={handleChange}
              style={styles.input}
            />

            <select
              className="mc-select"
              name="status"
              value={form.status}
              onChange={handleChange}
              style={styles.input}
            >
              <option value="PLANTED">PLANTED</option>
              <option value="GROWING">GROWING</option>
              <option value="HARVESTED">HARVESTED</option>
            </select>
          </div>

          <button
            className="mc-button"
            type="submit"
            style={styles.addButton}
          >
            Add Crop
          </button>
        </form>

        {status && (
          <p
            style={{
              ...styles.status,
              color:
                status.startsWith("Failed") ||
                status.startsWith("Could not")
                  ? "#8C3B1B"
                  : "#1B4332",
            }}
          >
            {status}
          </p>
        )}

        {loading ? (
          <div style={styles.loadingCard}>
            <p style={styles.loadingText}>Loading crops...</p>
          </div>
        ) : crops.length === 0 ? (
          <div style={styles.emptyCard}>
            <div style={styles.emptyIcon}>
              <CropIcon />
            </div>

            <h3 style={styles.emptyTitle}>No crops yet</h3>

            <p style={styles.emptyText}>
              Add your first crop using the form above.
            </p>
          </div>
        ) : (
          <div className="mc-panel" style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Name</th>
                  <th style={styles.th}>Variety</th>
                  <th style={styles.th}>Planting Date</th>
                  <th style={styles.th}>Field Size</th>
                  <th style={styles.th}>Status</th>
                  <th style={styles.th}></th>
                </tr>
              </thead>

              <tbody>
                {crops.map((c) => {
                  const st =
                    STATUS_STYLES[c.status] ||
                    STATUS_STYLES.PLANTED;

                  return (
                    <tr
                      key={c.id}
                      className="mc-row"
                      style={styles.tr}
                    >
                      <td
                        style={{
                          ...styles.td,
                          fontWeight: 600,
                        }}
                      >
                        {c.name}
                      </td>

                      <td
                        style={{
                          ...styles.td,
                          color: "#7A7364",
                        }}
                      >
                        {c.variety || "—"}
                      </td>

                      <td
                        style={{
                          ...styles.td,
                          color: "#7A7364",
                        }}
                      >
                        {c.plantingDate || "—"}
                      </td>

                      <td
                        style={{
                          ...styles.td,
                          color: "#7A7364",
                        }}
                      >
                        {c.fieldSize || "—"}
                      </td>

                      <td style={styles.td}>
                        <span
                          style={{
                            ...styles.statusBadge,
                            background: st.bg,
                            color: st.text,
                          }}
                        >
                          {c.status}
                        </span>
                      </td>

                      <td style={styles.td}>
                        <button
                          className="mc-delete"
                          onClick={() => handleDelete(c.id)}
                          style={styles.deleteButton}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

function CropIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M12 22V12" />
      <path d="M12 12c0-4 2-7 6-8-1 4-2 7-6 8Z" />
      <path d="M12 12C12 8 10 5 6 4c1 4 2 7 6 8Z" />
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
    maxWidth: 780,
    margin: "0 auto",
  },

  header: {
    marginBottom: "1.5rem",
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

  formPanel: {
    background: "#FFFFFF",
    borderRadius: 14,
    padding: "1.25rem",
    boxShadow:
      "0 2px 8px rgba(27, 67, 50, 0.06)",
    marginBottom: "1.25rem",
  },

  formGrid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(140px, 1fr))",
    gap: "0.6rem",
    marginBottom: "0.85rem",
  },

  input: {
    padding: "0.6rem 0.75rem",
    fontSize: 14,
    fontFamily: "inherit",
    border: "1px solid #E4DFD3",
    borderRadius: 8,
    boxSizing: "border-box",
    color: "#1B1B1B",
    background: "#FFFFFF",
    transition:
      "border-color 0.15s ease, box-shadow 0.15s ease",
  },

  addButton: {
    background: "#1B4332",
    color: "#F7F5EF",
    border: "none",
    borderRadius: 8,
    padding: "0.65rem 1.3rem",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    transition: "background 0.2s ease",
  },

  status: {
    fontSize: 14,
    marginBottom: "1rem",
  },

  loadingCard: {
    background: "#FFFFFF",
    borderRadius: 14,
    padding: "2rem",
    textAlign: "center",
    boxShadow:
      "0 2px 8px rgba(27, 67, 50, 0.06)",
  },

  loadingText: {
    color: "#7A7364",
    fontSize: 14,
    margin: 0,
  },

  emptyCard: {
    background: "#FFFFFF",
    borderRadius: 14,
    padding: "2rem",
    textAlign: "center",
    boxShadow:
      "0 2px 8px rgba(27, 67, 50, 0.06)",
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

  tableWrap: {
    background: "#FFFFFF",
    borderRadius: 14,
    boxShadow:
      "0 2px 8px rgba(27, 67, 50, 0.06)",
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
    padding: "0.7rem 1rem",
    fontSize: 14,
    color: "#1B1B1B",
    borderBottom: "1px solid #F1EEE4",
  },

  statusBadge: {
    display: "inline-block",
    padding: "0.25rem 0.6rem",
    borderRadius: 999,
    fontSize: 12,
    fontWeight: 600,
  },

  deleteButton: {
    background: "transparent",
    border: "1px solid #E4DFD3",
    color: "#7A7364",
    borderRadius: 6,
    padding: "0.3rem 0.7rem",
    fontSize: 12.5,
    cursor: "pointer",
    transition: "all 0.15s ease",
  },
};