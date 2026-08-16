import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

const AUTH_SERVER_URL = process.env.REACT_APP_AUTH_SERVER_URL || "http://localhost:9000";
const CLIENT_ID = "agriconnect-web";

export default function OAuthCallback() {
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");

  useEffect(() => {
    const exchangeCode = async () => {
      const code = searchParams.get("code");
      const returnedState = searchParams.get("state");
      const expectedState = sessionStorage.getItem("oauth_state");
      const codeVerifier = sessionStorage.getItem("oauth_code_verifier");

      if (!code || !returnedState || returnedState !== expectedState || !codeVerifier) {
        setError("Invalid OAuth 2.0 callback. Please start the login again.");
        return;
      }

      try {
        const body = new URLSearchParams({
          grant_type: "authorization_code",
          client_id: CLIENT_ID,
          redirect_uri: `${window.location.origin}/oauth/callback`,
          code,
          code_verifier: codeVerifier,
        });

        const response = await axios.post(`${AUTH_SERVER_URL}/oauth2/token`, body, {
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
        });

        login(response.data.access_token);
        sessionStorage.removeItem("oauth_state");
        sessionStorage.removeItem("oauth_code_verifier");
        navigate("/dashboard", { replace: true });
      } catch (err) {
        setError("OAuth 2.0 token exchange failed. Please try logging in again.");
      }
    };

    exchangeCode();
  }, [login, navigate, searchParams]);

  if (error) {
    return (
      <div style={{ padding: "3rem", textAlign: "center" }}>
        <h2>Authentication failed</h2>
        <p>{error}</p>
        <button onClick={() => navigate("/login")}>Back to Login</button>
      </div>
    );
  }

  return <div style={{ padding: "3rem", textAlign: "center" }}>Completing OAuth 2.0 sign-in...</div>;
}
