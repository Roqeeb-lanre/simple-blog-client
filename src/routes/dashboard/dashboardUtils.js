// Hooks, constants and helpers shared by the dashboard pages
import { useCallback, useEffect, useState } from "react";
import { API_URL } from "../../api.js";
import { useAuth } from "../../context/useAuth";

// Calls the API with the logged-in user's token and throws the server's message on failure
export function useApi() {
  const { token } = useAuth();
  return useCallback(
    async (path, { method = "GET", body } = {}) => {
      const res = await fetch(`${API_URL}${path}`, {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          ...(body ? { "Content-Type": "application/json" } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.message || "Something went wrong");
      return data;
    },
    [token]
  );
}

// Loads `path` once; returns { data, error, loading, setData, reload }
export function useApiData(path) {
  const api = useApi();
  const [state, setState] = useState({ path: null, data: null, error: "" });
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let ignore = false;
    api(path)
      .then((json) => !ignore && setState({ path, data: json.data, error: "" }))
      .catch((err) => !ignore && setState({ path, data: null, error: err.message }));
    return () => {
      ignore = true;
    };
  }, [api, path, version]);

  const loading = state.path !== path;
  const setData = useCallback(
    (update) =>
      setState((s) => ({ ...s, data: typeof update === "function" ? update(s.data) : update })),
    []
  );
  return {
    data: loading ? null : state.data,
    error: loading ? "" : state.error,
    loading,
    setData,
    reload: () => setVersion((v) => v + 1),
  };
}

export const ROLE_STYLES = {
  user: { label: "Reader", badge: "bg-slate-100 text-slate-700" },
  author: { label: "Author", badge: "bg-indigo-100 text-indigo-700" },
  admin: { label: "Admin", badge: "bg-amber-100 text-amber-700" },
};

export const formatDate = (d) =>
  d
    ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
    : "";

export const capitalize = (s = "") => s.charAt(0).toUpperCase() + s.slice(1);

export const primaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60";

export const secondaryButton =
  "inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60";
