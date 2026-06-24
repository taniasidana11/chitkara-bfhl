"use strict";

function buildGraph(validEdges) {
  const adjacencyList = new Map();
  const childParentMap = new Map();
  const allNodes = new Set();
  const childSet = new Set();

  for (const edge of validEdges) {
    const [parent, child] = edge.split("->");

    allNodes.add(parent);
    allNodes.add(child);

    if (!adjacencyList.has(parent)) adjacencyList.set(parent, []);
    if (!adjacencyList.has(child)) adjacencyList.set(child, []);

    if (childParentMap.has(child)) {
      continue;
    }

    childParentMap.set(child, parent);
    adjacencyList.get(parent).push(child);
    childSet.add(child);
  }

  return { adjacencyList, allNodes, childSet };
}

function findConnectedComponents(adjacencyList, allNodes) {
  const parent = new Map();
  const rank = new Map();

  for (const node of allNodes) {
    parent.set(node, node);
    rank.set(node, 0);
  }

  function find(x) {
    if (parent.get(x) !== x) {
      parent.set(x, find(parent.get(x)));
    }
    return parent.get(x);
  }

  function union(x, y) {
    const px = find(x);
    const py = find(y);
    if (px === py) return;
    if (rank.get(px) < rank.get(py)) {
      parent.set(px, py);
    } else if (rank.get(px) > rank.get(py)) {
      parent.set(py, px);
    } else {
      parent.set(py, px);
      rank.set(px, rank.get(px) + 1);
    }
  }

  for (const [node, children] of adjacencyList.entries()) {
    for (const child of children) {
      union(node, child);
    }
  }

  const components = new Map();
  for (const node of allNodes) {
    const rep = find(node);
    if (!components.has(rep)) components.set(rep, new Set());
    components.get(rep).add(node);
  }

  return Array.from(components.values());
}

function findRootForComponent(component, childSet) {
  const candidates = [];
  for (const node of component) {
    if (!childSet.has(node)) candidates.push(node);
  }

  if (candidates.length > 0) {
    return candidates.sort()[0];
  }

  return Array.from(component).sort()[0];
}

module.exports = { buildGraph, findConnectedComponents, findRootForComponent };
