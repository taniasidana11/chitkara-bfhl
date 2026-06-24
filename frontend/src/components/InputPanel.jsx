import React, { useState } from "react";

const EXAMPLE = [
  "A->B", "A->C", "B->D", "C->E", "E->F",
  "X->Y", "Y->Z", "Z->X",
  "P->Q", "Q->R",
  "G->H", "G->H", "G->I",
  "hello", "1->2", "A->"
].join("\n");

export default function InputPanel({ onSubmit, loading }) {
  const [value, setValue] = useState("");
  const [error, setError] = useState("");

  function parseInput(text) {
    return text
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
  }

  function handleSubmit(e) {
    e.preventDefault();
    const entries = parseInput(value);
    if (entries.length === 0) {
      setError("Please enter at least one node edge.");
      return;
    }
    setError("");
    onSubmit(entries);
  }

  function loadExample() {
    setValue(EXAMPLE);
    setError("");
  }

  function clearAll() {
    setValue("");
    setError("");
  }

  return (
    <div style={{
      background: "linear-gradient(135deg, #0d1117 0%, #0f172a 100%)",
      border: "1px solid #1e3a5f44",
      borderRadius: 20,
      padding: "28px 32px",
      marginBottom: 28,
    }}>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{
          margin: 0, fontSize: 18, fontWeight: 800,
          color: "#e2e8f0", letterSpacing: 0.5
        }}>
          📥 Node Input
        </h2>
        <p style={{ margin: "6px 0 0 0", fontSize: 13, color: "#64748b" }}>
          Enter edges in <code style={{ color: "#7c3aed" }}>X-&gt;Y</code> format (one per line or comma-separated).
          Each side must be a single uppercase letter (A–Z).
        </p>
      </div>

      <div style={{
        display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16
      }}>
        {[
          { label: "✅ Valid", example: "A->B", color: "#059669" },
          { label: "❌ Self-loop", example: "A->A", color: "#dc2626" },
          { label: "❌ Multi-char", example: "AB->C", color: "#dc2626" },
          { label: "❌ Not alpha", example: "1->2", color: "#dc2626" },
          { label: "❌ Missing child", example: "A->", color: "#dc2626" },
        ].map(({ label, example, color }) => (
          <span key={example} style={{
            padding: "3px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
            background: color + "15", border: `1px solid ${color}44`, color
          }}>
            {label}: <code>{example}</code>
          </span>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <textarea
          id="node-input"
          value={value}
          onChange={(e) => { setValue(e.target.value); setError(""); }}
          placeholder={"A->B\nA->C\nB->D\nC->E\n..."}
          rows={9}
          style={{
            width: "100%", boxSizing: "border-box",
            background: "#0a0a12",
            border: error ? "1.5px solid #dc2626" : "1.5px solid #1e3a5f",
            borderRadius: 12, padding: "12px 16px",
            color: "#e2e8f0", fontSize: 14, fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
            lineHeight: 1.7, resize: "vertical", outline: "none",
            transition: "border-color 0.2s",
          }}
          onFocus={e => { if (!error) e.target.style.borderColor = "#7c3aed"; }}
          onBlur={e => { if (!error) e.target.style.borderColor = "#1e3a5f"; }}
        />

        {error && (
          <p style={{ color: "#f87171", fontSize: 12, margin: "6px 0 0 4px" }}>
            ⚠ {error}
          </p>
        )}

        <div style={{ display: "flex", gap: 10, marginTop: 14, flexWrap: "wrap" }}>
          <button
            id="submit-btn"
            type="submit"
            disabled={loading}
            style={{
              padding: "11px 28px", borderRadius: 10, fontSize: 14, fontWeight: 700,
              background: loading
                ? "#374151"
                : "linear-gradient(135deg, #7c3aed 0%, #4f46e5 100%)",
              color: "#fff", border: "none", cursor: loading ? "not-allowed" : "pointer",
              display: "flex", alignItems: "center", gap: 8,
              transition: "all 0.2s", boxShadow: loading ? "none" : "0 4px 15px rgba(124,58,237,0.35)"
            }}
          >
            {loading ? (
              <>
                <Spinner /> Processing…
              </>
            ) : (
              "🚀 Submit"
            )}
          </button>

          <button
            id="example-btn"
            type="button"
            onClick={loadExample}
            disabled={loading}
            style={{
              padding: "11px 20px", borderRadius: 10, fontSize: 13, fontWeight: 600,
              background: "transparent", border: "1.5px solid #1e3a5f",
              color: "#60a5fa", cursor: "pointer",
              transition: "all 0.2s"
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "#1e3a5f22"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
          >
            📋 Load Example
          </button>

          <button
            id="clear-btn"
            type="button"
            onClick={clearAll}
            disabled={loading}
            style={{
              padding: "11px 20px", borderRadius: 10, fontSize: 13, fontWeight: 600,
              background: "transparent", border: "1.5px solid #374151",
              color: "#9ca3af", cursor: "pointer",
              transition: "all 0.2s"
            }}
            onMouseEnter={e => { e.currentTarget.style.background = "#37415122"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
          >
            🗑 Clear
          </button>
        </div>
      </form>
    </div>
  );
}

function Spinner() {
  return (
    <span style={{
      display: "inline-block", width: 14, height: 14,
      border: "2px solid #ffffff44", borderTopColor: "#fff",
      borderRadius: "50%", animation: "spin 0.7s linear infinite"
    }} />
  );
}
