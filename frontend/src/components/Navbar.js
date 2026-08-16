import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  if (!isAuthenticated) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const linkStyle = { marginRight: "1rem", color: "#1b5e20", textDecoration: "none" };

  return (
    <nav style={{ padding: "1rem", borderBottom: "1px solid #ccc", marginBottom: "1.5rem" }}>
      <Link to="/dashboard" style={linkStyle}>Dashboard</Link>
      <Link to="/profile" style={linkStyle}>Farmer Profile</Link>
      <Link to="/crops" style={linkStyle}>My Crops</Link>
      <Link to="/diseases" style={linkStyle}>Disease Info</Link>
      <Link to="/market-prices" style={linkStyle}>Market Prices</Link>
      <Link to="/notifications" style={linkStyle}>Notifications</Link>
      <button onClick={handleLogout} style={{ float: "right" }}>Logout</button>
    </nav>
  );
}
