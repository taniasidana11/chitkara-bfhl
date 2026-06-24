"use strict";

const VALID_EDGE_RE = /^[A-Z]->[A-Z]$/;

function validateAndPartition(data) {
  const validEdges = [];
  const invalidEntries = [];
  const duplicateEdges = [];

  const seenValidEdges = new Set();
  const pushedToDuplicates = new Set();

  for (const raw of data) {
    if (typeof raw !== "string") {
      invalidEntries.push(String(raw));
      continue;
    }

    const trimmed = raw.trim();

    if (trimmed === "") {
      invalidEntries.push(trimmed);
      continue;
    }

    if (!VALID_EDGE_RE.test(trimmed)) {
      invalidEntries.push(raw.trim());
      continue;
    }

    const [parent, child] = trimmed.split("->");
    if (parent === child) {
      invalidEntries.push(trimmed);
      continue;
    }

    if (seenValidEdges.has(trimmed)) {
      if (!pushedToDuplicates.has(trimmed)) {
        duplicateEdges.push(trimmed);
        pushedToDuplicates.add(trimmed);
      }
      continue;
    }

    seenValidEdges.add(trimmed);
    validEdges.push(trimmed);
  }

  return { validEdges, invalidEntries, duplicateEdges };
}

module.exports = { validateAndPartition };
