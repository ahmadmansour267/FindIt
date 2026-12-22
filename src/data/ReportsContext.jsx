import { createContext, useContext, useState, useEffect, useRef } from "react";
import { SessionContext } from "./SessionContext";
import { request } from "./api";
const Reports = createContext(null);
export const useReports = () => useContext(Reports);

export function ReportsProvider({ children }) {
  const { user, token, setSession } = useContext(SessionContext);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(!!token);
  const [loadError, setError] = useState("");
  const [revision, refresh] = useState(0);
  const active = useRef(true);
  useEffect(() => {
    active.current = true;
    let current = true;
    if (token) {
      setLoading(true);
      setError("");
      request("/reports", "GET", undefined, token)
        .then((data) => {
          if (current) setReports(data.reports);
        })
        .catch((e) => {
          if (!current) return;
          if (e.status === 401) setSession("login");
          else setError(e.message);
        })
        .finally(() => {
          if (current) setLoading(false);
        });
    }
    return () => {
      current = false;
      active.current = false;
    };
  }, [token, revision, setSession]);

  async function save(method, id = "", values = undefined) {
    try {
      const { report } = await request(
        "/reports" + (id ? "/" + id : ""),
        method,
        values,
        token,
      );
      if (!active.current) return "Session ended.";
      setReports((items) =>
        method === "POST"
          ? [report, ...items]
          : method === "DELETE"
            ? items.filter((r) => r.id !== id)
            : items.map((r) => (r.id === id ? report : r)),
      );
      return "";
    } catch (e) {
      if (active.current && e.status === 401) setSession("login");
      return e.message;
    }
  }
  return (
    <Reports.Provider
      value={{
        reports,
        loading,
        loadError,
        user,
        retryLoad: () => refresh((n) => n + 1),
        addReport: (values) => save("POST", "", values),
        editReport: (id, values) => save("PUT", id, values),
        deleteReport: (id) => save("DELETE", id),
      }}
    >
      {children}
    </Reports.Provider>
  );
}
