"use strict";

function calculateDepth(root, adjacencyList) {
  if (!adjacencyList.has(root)) return 1;

  let depth = 0;
  const visited = new Set();
  const queue = [{ node: root, level: 1 }];
  visited.add(root);

  while (queue.length > 0) {
    const { node, level } = queue.shift();
    if (level > depth) depth = level;

    const children = adjacencyList.get(node) || [];
    for (const child of children) {
      if (!visited.has(child)) {
        visited.add(child);
        queue.push({ node: child, level: level + 1 });
      }
    }
  }

  return depth;
}

module.exports = { calculateDepth };
