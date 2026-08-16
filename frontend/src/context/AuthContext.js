import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);
const AUTH_SERVER_URL = process.env.REACT_APP_AUTH_SERVER_URL || "http://localhost:9000";
const CLIENT_ID = "agriconnect-web";
const REDIRECT_URI = `${window.location.origin}/oauth/callback`;

function base64UrlEncode(bytes) {
  let binary = "";
  bytes.forEach((byte) => (binary += String.fromCharCode(byte)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function randomString(length = 64) {
  const bytes = new Uint8Array(length);
  window.crypto.getRandomValues(bytes);
  return base64UrlEncode(bytes);
}

async function createCodeChallenge(verifier) {
  const data = new TextEncoder().encode(verifier);
  const digest = await window.crypto.subtle.digest("SHA-256", data);
  return base64UrlEncode(new Uint8Array(digest));
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(sessionStorage.getItem("agriconnect_access_token"));

  const startLogin = async () => {
    const state = randomString(32);
    const codeVerifier = randomString(64);
    const codeChallenge = await createCodeChallenge(codeVerifier);

    sessionStorage.setItem("oauth_state", state);
    sessionStorage.setItem("oauth_code_verifier", codeVerifier);

    const params = new URLSearchParams({
      response_type: "code",
      client_id: CLIENT_ID,
      redirect_uri: REDIRECT_URI,
      scope: "openid profile",
      state,
      code_challenge: codeChallenge,
      code_challenge_method: "S256",
    });

    window.location.href = `${AUTH_SERVER_URL}/oauth2/authorize?${params.toString()}`;
  };

  const login = (accessToken) => {
    sessionStorage.setItem("agriconnect_access_token", accessToken);
    setToken(accessToken);
  };

  const logout = () => {
    sessionStorage.removeItem("agriconnect_access_token");
    sessionStorage.removeItem("oauth_state");
    sessionStorage.removeItem("oauth_code_verifier");
    setToken(null);
  };

  return (
    <AuthContext.Provider value={{ token, isAuthenticated: !!token, startLogin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
