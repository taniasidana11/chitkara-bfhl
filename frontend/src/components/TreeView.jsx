import React, { useState } from "react";

const NODE_COLORS = [
  "#7c3aed",
  "#0284c7",
  "#0891b2",
  "#059669",
  "#d97706",
  "#dc2626",
];

function getColor(depth) {
  return NODE_COLORS[depth % NODE_COLORS.length];
}

function TreeNode({ label, subtree, depth }) {
  const [expanded, setExpanded] = useState(true);
  const children = Object.entries(subtree || {});
  const hasChildren = children.length > 0;
  const color = getColor(depth);

  return (
    <div style={{ marginLeft: depth === 0 ? 0 : 20, marginTop: 4 }}>
      <div
        style={{ display: "flex", alignItems: "center", gap: 6, cursor: hasChildren ? "pointer" : "default" }}
        onClick={() => hasChildren && setExpanded((e) => !e)}
        title={hasChildren ? (expanded ? "Click to collapse" : "Click to expand") : ""}
      >
        {depth > 0 && (
          <span style={{ color: "#4b5563", fontSize: 12, marginRight: 2 }}>
            └─
          </span>
        )}
        {hasChildren && (
          <span style={{
            display: "inline-flex", alignItems: "center", justifyContent: "center",
            width: 18, height: 18, borderRadius: 4, background: color + "22",
            color, fontSize: 10, fontWeight: 700, flexShrink: 0
          }}>
            {expanded ? "▾" : "▸"}
          </span>
        )}
        <span style={{
          display: "inline-flex", alignItems: "center", gap: 4,
          padding: "3px 10px", borderRadius: 20,
          background: color + "18", border: `1.5px solid ${color}44`,
          color, fontWeight: 700, fontSize: 13, letterSpacing: 1,
          transition: "all 0.15s"
        }}>
          {label}
          {!hasChildren && (
            <span style={{ fontSize: 9, opacity: 0.7, fontWeight: 400 }}>leaf</span>
          )}
        </span>
      </div>

      {hasChildren && expanded && (
        <div style={{
          borderLeft: `2px dashed ${color}33`,
          marginLeft: depth === 0 ? 9 : 29,
          paddingLeft: 4,
          marginTop: 2
        }}>
          {children.map(([childLabel, childSubtree]) => (
            <TreeNode
              key={childLabel}
              label={childLabel}
              subtree={childSubtree}
              depth={depth + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function TreeView({ tree }) {
  if (!tree || Object.keys(tree).length === 0) {
    return (
      <div style={{
        padding: "10px 14px", borderRadius: 8,
        background: "#1e1e2e", color: "#6b7280",
        fontSize: 13, fontStyle: "italic"
      }}>
        — empty tree (cyclic group) —
      </div>
    );
  }

  const [rootLabel, rootSubtree] = Object.entries(tree)[0];

  return (
    <div style={{ padding: "8px 0" }}>
      <TreeNode label={rootLabel} subtree={rootSubtree} depth={0} />
    </div>
  );
}
