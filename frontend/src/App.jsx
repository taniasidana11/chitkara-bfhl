import React, { useState } from "react";
import InputPanel from "./components/InputPanel";
import ResponseViewer from "./components/ResponseViewer";
import { postBFHL } from "./services/api";

export default function App() {
  const [response, setResponse] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiError, setApiError] = useState(null);

  async function handleSubmit(data) {
    setLoading(true);
    setApiError(null);
    setResponse(null);
    try {
      const result = await postBFHL(data);
      setResponse(result);
    } catch (err) {
      const msg =
        err?.response?.data?.error ||
        err?.message ||
        "Unknown error. Check that the backend is running.";
      setApiError(msg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ minHeight: "100vh", background: "#060914", color: "#e2e8f0" }}>
      <div style={{
        position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0,
        background: `
          radial-gradient(ellipse 80% 40% at 20% 0%, #7c3aed18 0%, transparent 70%),
          radial-gradient(ellipse 60% 30% at 80% 0%, #0284c718 0%, transparent 70%),
          radial-gradient(ellipse 40% 60% at 50% 100%, #05966914 0%, transparent 70%)
        `
      }} />

      <div style={{ position: "relative", zIndex: 1 }}>
        <header style={{
          borderBottom: "1px solid #1e3a5f44",
          background: "rgba(6,9,20,0.85)",
          backdropFilter: "blur(12px)",
          position: "sticky", top: 0, zIndex: 100,
          padding: "0 24px"
        }}>
          <div style={{
            maxWidth: 900, margin: "0 auto",
            display: "flex", alignItems: "center", justifyContent: "space-between",
            height: 64
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 18, boxShadow: "0 4px 12px rgba(124,58,237,0.4)"
              }}>
                🌐
              </div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 800, color: "#e2e8f0" }}>
                  BFHL Hierarchy Explorer
                </div>
                <div style={{ fontSize: 11, color: "#6366f1" }}>
                  Chitkara Full Stack Engineering Challenge
                </div>
              </div>
            </div>

            <div style={{
              padding: "5px 14px", borderRadius: 20,
              background: "#059669" + "18", border: "1px solid #059669" + "44",
              fontSize: 12, color: "#34d399", fontWeight: 600,
              display: "flex", alignItems: "center", gap: 6
            }}>
              <span style={{
                width: 7, height: 7, borderRadius: "50%",
                background: "#34d399",
                boxShadow: "0 0 8px #34d399",
                display: "inline-block"
              }} />
              API Live
            </div>
          </div>
        </header>

        <main style={{ maxWidth: 900, margin: "0 auto", padding: "32px 24px" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <h1 style={{
              fontSize: "clamp(26px, 5vw, 42px)", fontWeight: 900, margin: "0 0 10px 0",
              background: "linear-gradient(135deg, #a78bfa 0%, #60a5fa 50%, #34d399 100%)",
              WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
              backgroundClip: "text"
            }}>
              Hierarchy Tree Builder
            </h1>
            <p style={{ fontSize: 15, color: "#64748b", margin: 0, maxWidth: 520, marginInline: "auto" }}>
              Enter edge relationships in <code style={{ color: "#7c3aed" }}>X→Y</code> format and
              visualise multi-root hierarchies, detect cycles, and analyze tree structures.
            </p>
          </div>

          <InputPanel onSubmit={handleSubmit} loading={loading} />

          <ResponseViewer response={response} error={apiError} />
        </main>

        <footer style={{
          borderTop: "1px solid #1e3a5f44", textAlign: "center",
          padding: "20px 24px", color: "#374151", fontSize: 12
        }}>
          Built for the Chitkara Full Stack Engineering Challenge · POST /bfhl
        </footer>
      </div>
    </div>
  );
}
