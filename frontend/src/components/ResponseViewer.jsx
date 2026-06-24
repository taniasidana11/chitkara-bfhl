import React, { useState } from "react";
import SummaryCard from "./SummaryCard";
import HierarchyCard from "./HierarchyCard";

export default function ResponseViewer({ response, error }) {
  const [showFullJson, setShowFullJson] = useState(false);

  if (error) {
    return (
      <div style={{
        background: "linear-gradient(135deg, #1a0505 0%, #1c0a0a 100%)",
        border: "1px solid #7f1d1d",
        borderRadius: 16, padding: "20px 24px",
      }}>
        <h3 style={{ margin: "0 0 8px 0", color: "#f87171", fontSize: 16 }}>
          ⚠ API Error
        </h3>
        <p style={{ margin: 0, color: "#fca5a5", fontSize: 14, fontFamily: "monospace" }}>
          {error}
        </p>
      </div>
    );
  }

  if (!response) return null;

  const {
    user_id, email_id, college_roll_number,
    hierarchies = [], invalid_entries = [], duplicate_edges = [], summary
  } = response;

  return (
    <div>
      <div style={{
        background: "linear-gradient(90deg, #0f172a 0%, #1e1b4b 100%)",
        border: "1px solid #312e81",
        borderRadius: 14, padding: "14px 20px", marginBottom: 20,
        display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center"
      }}>
        {[
          { label: "User ID", value: user_id },
          { label: "Email", value: email_id },
          { label: "Roll No.", value: college_roll_number },
        ].map(({ label, value }) => (
          <div key={label}>
            <div style={{ fontSize: 10, color: "#6366f1", textTransform: "uppercase", letterSpacing: 1 }}>{label}</div>
            <div style={{ fontSize: 13, color: "#c7d2fe", fontWeight: 600, fontFamily: "monospace" }}>{value}</div>
          </div>
        ))}

        <button
          id="raw-json-toggle"
          onClick={() => setShowFullJson(f => !f)}
          style={{
            marginLeft: "auto", padding: "6px 16px", borderRadius: 8,
            fontSize: 12, fontWeight: 600, background: "transparent",
            border: "1px solid #4338ca", color: "#a5b4fc", cursor: "pointer",
            transition: "all 0.15s"
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "#312e81"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "transparent"; }}
        >
          {showFullJson ? "📊 Structured View" : "{ } Full JSON"}
        </button>
      </div>

      {showFullJson ? (
        <pre style={{
          background: "#0a0a12", borderRadius: 14, padding: 20,
          fontSize: 12, color: "#a5f3fc", overflowX: "auto",
          border: "1px solid #1e3a5f44", lineHeight: 1.6,
          maxHeight: "70vh", overflowY: "auto"
        }}>
          {JSON.stringify(response, null, 2)}
        </pre>
      ) : (
        <>
          {summary && <SummaryCard summary={summary} />}

          <div style={{ marginBottom: 20 }}>
            <h3 style={{
              margin: "0 0 14px 0", fontSize: 14, fontWeight: 700,
              color: "#64748b", textTransform: "uppercase", letterSpacing: 1.5
            }}>
              🌐 Hierarchies ({hierarchies.length})
            </h3>
            {hierarchies.length === 0 ? (
              <EmptyState label="No hierarchies found" />
            ) : (
              hierarchies.map((h, i) => (
                <HierarchyCard key={h.root + i} hierarchy={h} index={i} />
              ))
            )}
          </div>

          <ListSection
            title="❌ Invalid Entries"
            id="invalid-entries-section"
            items={invalid_entries}
            emptyLabel="No invalid entries"
            chipColor="#dc2626"
          />

          <ListSection
            title="🔁 Duplicate Edges"
            id="duplicate-edges-section"
            items={duplicate_edges}
            emptyLabel="No duplicate edges"
            chipColor="#d97706"
          />
        </>
      )}
    </div>
  );
}

function ListSection({ title, id, items, emptyLabel, chipColor }) {
  return (
    <div id={id} style={{
      background: "linear-gradient(135deg, #0d1117 0%, #0f172a 100%)",
      border: "1px solid #1e3a5f44",
      borderRadius: 16, padding: "16px 20px", marginBottom: 16
    }}>
      <h3 style={{
        margin: "0 0 12px 0", fontSize: 14, fontWeight: 700,
        color: "#64748b", textTransform: "uppercase", letterSpacing: 1.5
      }}>
        {title} ({items.length})
      </h3>
      {items.length === 0 ? (
        <span style={{ fontSize: 13, color: "#374151", fontStyle: "italic" }}>
          {emptyLabel}
        </span>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
          {items.map((item, i) => (
            <span key={i} style={{
              padding: "4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600,
              background: chipColor + "18", border: `1px solid ${chipColor}44`,
              color: chipColor, fontFamily: "monospace"
            }}>
              {item}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

function EmptyState({ label }) {
  return (
    <div style={{
      padding: "20px", textAlign: "center",
      color: "#374151", fontSize: 13, fontStyle: "italic",
      background: "#0a0a12", borderRadius: 12
    }}>
      {label}
    </div>
  );
}
