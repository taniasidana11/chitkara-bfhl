"use strict";

function buildTreeObject(root, adjacencyList) {
  const visited = new Set();

  function dfs(node) {
    if (visited.has(node)) return {};
    visited.add(node);

    const children = adjacencyList.get(node) || [];
    const childObj = {};

    for (const child of children) {
      childObj[child] = dfs(child);
    }

    visited.delete(node);
    return childObj;
  }

  return { [root]: dfs(root) };
}

module.exports = { buildTreeObject };
