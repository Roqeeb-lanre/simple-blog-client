import { API_URL } from "../api.js";
import { useCallback, useState } from "react";
import { AuthContext } from "./auth-context.js";

const API = `${API_URL}/users`;

function readStoredUser() {
  try {
    return JSON.parse(localStorage.getItem("user"));
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  const save = (data) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
  };

  // Sends a request to the users API and throws the server's message if it fails
  const request = async (path, body, method = "POST") => {
    const res = await fetch(`${API}${path}`, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || "Something went wrong");
    return data;
  };

  // These three log the user in, so they save the token
  const login = async (email, password) => {
    const data = await request("/login", { email, password });
    save(data);
    return data.user;
  };

  const signup = async (name, email, password) => {
    const data = await request("/signup", { name, email, password });
    save(data);
    return data.user;
  };

  const resetPassword = async (resetToken, password) => {
    const data = await request(`/reset-password/${resetToken}`, { password }, "PATCH");
    save(data);
    return data.user;
  };

  // This one only sends the email; nobody is logged in yet
  const forgotPassword = async (email) => {
    const data = await request("/forgot-password", { email });
    return data.message;
  };

  // Re-reads the logged-in user from the server (e.g. after an admin changes their role)
  const refreshUser = useCallback(async () => {
    if (!token) return null;
    const res = await fetch(`${API}/me`, { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || "Could not load your profile");
    const fresh = data.data.user;
    localStorage.setItem("user", JSON.stringify(fresh));
    setUser(fresh);
    return fresh;
  }, [token]);

  // Saves or unsaves an article for the logged-in user; returns true if it is now saved
  const toggleSave = async (articleId) => {
    const isSaved = (user?.savedArticles || []).map(String).includes(String(articleId));
    const res = await fetch(`${API}/me/saved/${articleId}`, {
      method: isSaved ? "DELETE" : "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.message || "Could not update saved articles");

    const updated = { ...user, savedArticles: data.data };
    localStorage.setItem("user", JSON.stringify(updated));
    setUser(updated);
    return !isSaved;
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, token, saveSession: save, login, signup, forgotPassword, resetPassword, refreshUser, toggleSave, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
