import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";

import Login from "./pages/Login";
import OAuthCallback from "./pages/OAuthCallback";
import Dashboard from "./pages/Dashboard";
import FarmerProfile from "./pages/FarmerProfile";
import MyCrops from "./pages/MyCrops";
import DiseaseInfo from "./pages/DiseaseInfo";
import MarketPrices from "./pages/MarketPrices";
import Notifications from "./pages/Notifications";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/oauth/callback" element={<OAuthCallback />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><FarmerProfile /></ProtectedRoute>} />
          <Route path="/crops" element={<ProtectedRoute><MyCrops /></ProtectedRoute>} />
          <Route path="/diseases" element={<ProtectedRoute><DiseaseInfo /></ProtectedRoute>} />
          <Route path="/market-prices" element={<ProtectedRoute><MarketPrices /></ProtectedRoute>} />
          <Route path="/notifications" element={<ProtectedRoute><Notifications /></ProtectedRoute>} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
