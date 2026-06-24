import React, { useState } from "react";
import TreeView from "./TreeView";

export default function HierarchyCard({ hierarchy, index }) {
  const { root, tree, depth, has_cycle } = hierarchy;
  const [showRaw, setShowRaw] = useState(false);

  return (
    <div style={{
      background: has_cycle
        ? "linear-gradient(135deg, #1a0505 0%, #1c0a1a 100%)"
        : "linear-gradient(135deg, #0d1117 0%, #0f172a 100%)",
      border: has_cycle ? "1px solid #7f1d1d44" : "1px solid #1e3a5f44",
      borderRadius: 16,
      padding: "20px 24px",
      marginBottom: 16,
      boxShadow: has_cycle
        ? "0 4px 24px rgba(220,38,38,0.10)"
        : "0 4px 24px rgba(14,165,233,0.08)",
      transition: "transform 0.2s",
    }}
    onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
    onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 30, height: 30, borderRadius: 8,
            background: has_cycle ? "#991b1b33" : "#1e3a8a33",
            color: has_cycle ? "#f87171" : "#60a5fa",
            fontSize: 12, fontWeight: 700
          }}>
            #{index + 1}
          </span>

          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{
                fontSize: 20, fontWeight: 800,
                color: has_cycle ? "#f87171" : "#e2e8f0",
                letterSpacing: 2
              }}>
                {root}
              </span>
              <span style={{
                padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
                background: has_cycle ? "#7f1d1d" : "#1e3a8a",
                color: has_cycle ? "#fca5a5" : "#93c5fd",
                border: has_cycle ? "1px solid #991b1b" : "1px solid #1d4ed8",
                letterSpacing: 0.5
              }}>
                {has_cycle ? "⚠ CYCLIC" : "✓ TREE"}
              </span>
            </div>
            <div style={{ fontSize: 11, color: "#6b7280", marginTop: 2 }}>
              Root node · {has_cycle ? "Cycle detected" : `Depth: ${depth}`}
            </div>
          </div>
        </div>

        <button
          onClick={() => setShowRaw(r => !r)}
          style={{
            padding: "5px 12px", borderRadius: 8, fontSize: 11, fontWeight: 600,
            background: "transparent", border: "1px solid #374151",
            color: "#9ca3af", cursor: "pointer",
            transition: "all 0.15s"
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "#1f2937"; e.currentTarget.style.color = "#e5e7eb"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#9ca3af"; }}
        >
          {showRaw ? "Tree View" : "Raw JSON"}
        </button>
      </div>

      {!has_cycle && (
        <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
          <Badge label="Root" value={root} color="#7c3aed" />
          <Badge label="Depth" value={depth} color="#0284c7" />
          <Badge label="Status" value="Acyclic" color="#059669" />
        </div>
      )}
      {has_cycle && (
        <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
          <Badge label="Root" value={root} color="#dc2626" />
          <Badge label="Cycle" value="Detected" color="#d97706" />
          <Badge label="Tree" value="Empty" color="#6b7280" />
        </div>
      )}

      {showRaw ? (
        <pre style={{
          background: "#0a0a12", borderRadius: 10, padding: 16,
          fontSize: 12, color: "#a5f3fc", overflowX: "auto",
          border: "1px solid #1e3a5f44", margin: 0
        }}>
          {JSON.stringify(hierarchy, null, 2)}
        </pre>
      ) : (
        <div style={{ background: "#0a0a12", borderRadius: 10, padding: 14, border: "1px solid #1e293b" }}>
          <TreeView tree={tree} />
        </div>
      )}
    </div>
  );
}

function Badge({ label, value, color }) {
  return (
    <span style={{
      padding: "3px 10px", borderRadius: 20, fontSize: 11,
      background: color + "18", border: `1px solid ${color}33`,
      color: color, fontWeight: 600
    }}>
      {label}: <strong>{value}</strong>
    </span>
  );
}
