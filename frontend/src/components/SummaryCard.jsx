import React from "react";

export default function SummaryCard({ summary }) {
  const { total_trees, total_cycles, largest_tree_root } = summary;

  const stats = [
    {
      label: "Total Trees",
      value: total_trees,
      icon: "🌳",
      color: "#059669",
      desc: "Non-cyclic hierarchies",
    },
    {
      label: "Total Cycles",
      value: total_cycles,
      icon: "🔄",
      color: "#dc2626",
      desc: "Cyclic groups",
    },
    {
      label: "Largest Tree Root",
      value: largest_tree_root || "—",
      icon: "🏆",
      color: "#f59e0b",
      desc: "Root with greatest depth",
    },
  ];

  return (
    <div style={{
      background: "linear-gradient(135deg, #0d1117 0%, #0f172a 100%)",
      border: "1px solid #1e3a5f44",
      borderRadius: 16,
      padding: "20px 24px",
      marginBottom: 24,
    }}>
      <h3 style={{
        margin: "0 0 16px 0", fontSize: 14, fontWeight: 700,
        color: "#64748b", textTransform: "uppercase", letterSpacing: 1.5
      }}>
        📊 Summary
      </h3>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
        gap: 16
      }}>
        {stats.map((stat) => (
          <div key={stat.label} style={{
            background: stat.color + "0d",
            border: `1px solid ${stat.color}33`,
            borderRadius: 12,
            padding: "14px 16px",
            textAlign: "center",
          }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>{stat.icon}</div>
            <div style={{
              fontSize: 28, fontWeight: 800, color: stat.color,
              letterSpacing: stat.label === "Largest Tree Root" ? 2 : 0
            }}>
              {stat.value}
            </div>
            <div style={{ fontSize: 11, color: "#6b7280", marginTop: 4 }}>
              {stat.label}
            </div>
            <div style={{ fontSize: 10, color: "#4b5563", marginTop: 2 }}>
              {stat.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
