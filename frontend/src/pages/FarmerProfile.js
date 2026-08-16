import React, { useEffect, useState } from "react";
import axiosInstance from "../api/axiosInstance";
import { DEMO_FARMER_ID } from "../config";

const emptyForm = { name: "", email: "", phone: "", location: "" };

export default function FarmerProfile() {
  const [farmer, setFarmer] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await axiosInstance.get(`/api/farmers/${DEMO_FARMER_ID}`);
      setFarmer(res.data);
      setForm(res.data);
    } catch (err) {
      setFarmer(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleCreate = async (e) => {
    e.preventDefault();
    setStatus("Saving...");
    try {
      await axiosInstance.post("/api/farmers", form);
      setStatus("Farmer created.");
      load();
    } catch (err) {
      setStatus("Failed to create farmer.");
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setStatus("Saving...");
    try {
      await axiosInstance.put(`/api/farmers/${DEMO_FARMER_ID}`, form);
      setStatus("Farmer updated.");
      load();
    } catch (err) {
      setStatus("Failed to update farmer.");
    }
  };

  if (loading) {
    return (
      <div style={styles.page}>
        <div style={{ ...styles.shell, textAlign: "center", paddingTop: "3rem" }}>
          <p style={{ color: "#7A7364", fontSize: 14 }}>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <style>{`
        @keyframes riseIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fp-card { animation: riseIn 0.4s ease both; }
        .fp-field input:focus {
          outline: none;
          border-color: #1B4332;
          box-shadow: 0 0 0 3px rgba(27, 67, 50, 0.1);
        }
        .fp-button:hover { background: #163A2A; }
      `}</style>

      <div style={styles.shell}>
        <header style={styles.header}>
          <p style={styles.eyebrow}>Account</p>
          <h1 style={styles.title}>Farmer Profile</h1>
        </header>

        {!farmer && (
          <div style={styles.noticeBanner}>
            <span style={styles.noticeDot} />
            No farmer found with id {DEMO_FARMER_ID} yet — create one below.
          </div>
        )}

        <div className="fp-card" style={styles.card}>
          <form onSubmit={farmer ? handleUpdate : handleCreate}>
            <Field label="Name" name="name" value={form.name} onChange={handleChange} />
            <Field label="Email" name="email" value={form.email} onChange={handleChange} />
            <Field label="Phone" name="phone" value={form.phone} onChange={handleChange} />
            <Field label="Location" name="location" value={form.location} onChange={handleChange} />
            <button className="fp-button" type="submit" style={styles.button}>
              {farmer ? "Update Profile" : "Create Profile"}
            </button>
          </form>

          {status && (
            <p
              style={{
                ...styles.status,
                color: status.startsWith("Failed") ? "#8C3B1B" : "#1B4332",
              }}
            >
              {status}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, name, value, onChange }) {
  return (
    <div className="fp-field" style={styles.field}>
      <label style={styles.label}>{label}</label>
      <input
        name={name}
        value={value || ""}
        onChange={onChange}
        style={styles.input}
      />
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
  shell: { maxWidth: 480, margin: "0 auto" },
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
  noticeBanner: {
    display: "flex",
    alignItems: "center",
    gap: "0.6rem",
    background: "#FCF3E3",
    color: "#6B4226",
    border: "1px solid #EED9AF",
    padding: "0.75rem 1rem",
    borderRadius: 10,
    fontSize: 13.5,
    marginBottom: "1.25rem",
  },
  noticeDot: {
    width: 8,
    height: 8,
    borderRadius: "50%",
    background: "#D4A24C",
    flexShrink: 0,
  },
  card: {
    background: "#FFFFFF",
    borderRadius: 14,
    padding: "1.5rem",
    boxShadow: "0 2px 8px rgba(27, 67, 50, 0.06)",
  },
  field: { marginBottom: "1.1rem" },
  label: {
    display: "block",
    fontSize: 12.5,
    fontWeight: 600,
    color: "#7A7364",
    textTransform: "uppercase",
    letterSpacing: "0.03em",
    marginBottom: "0.35rem",
  },
  input: {
    width: "100%",
    padding: "0.65rem 0.75rem",
    fontSize: 14.5,
    fontFamily: "inherit",
    border: "1px solid #E4DFD3",
    borderRadius: 8,
    boxSizing: "border-box",
    color: "#1B1B1B",
    transition: "border-color 0.15s ease, box-shadow 0.15s ease",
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
    marginTop: "0.4rem",
    transition: "background 0.2s ease",
  },
  status: {
    fontSize: 13.5,
    marginTop: "1rem",
    marginBottom: 0,
  },
};