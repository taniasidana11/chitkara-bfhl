"use strict";

const { validateAndPartition } = require("../validators/inputValidator");
const { buildGraph, findConnectedComponents, findRootForComponent } = require("../utils/graphUtils");
const { hasCycle } = require("../utils/cycleDetector");
const { buildTreeObject } = require("../utils/treeBuilder");
const { calculateDepth } = require("../utils/depthCalculator");
const IDENTITY = require("../config/constants");

function processBFHL(data) {
  const { validEdges, invalidEntries, duplicateEdges } = validateAndPartition(data);

  const { adjacencyList, allNodes, childSet } = buildGraph(validEdges);

  const components = findConnectedComponents(adjacencyList, allNodes);

  const cyclicHierarchies = [];
  const acyclicHierarchies = [];

  for (const component of components) {
    const root = findRootForComponent(component, childSet);
    const cyclic = hasCycle(root, adjacencyList, component);

    if (cyclic) {
      cyclicHierarchies.push({
        root,
        tree: {},
        has_cycle: true,
      });
    } else {
      const tree = buildTreeObject(root, adjacencyList);
      const depth = calculateDepth(root, adjacencyList);
      acyclicHierarchies.push({ root, tree, depth });
    }
  }

  acyclicHierarchies.sort((a, b) => a.root.localeCompare(b.root));
  cyclicHierarchies.sort((a, b) => a.root.localeCompare(b.root));
  const hierarchies = [...acyclicHierarchies, ...cyclicHierarchies];

  const summary = buildSummary(acyclicHierarchies, cyclicHierarchies);

  return {
    user_id: IDENTITY.user_id,
    email_id: IDENTITY.email_id,
    college_roll_number: IDENTITY.college_roll_number,
    hierarchies,
    invalid_entries: invalidEntries,
    duplicate_edges: duplicateEdges,
    summary,
  };
}

function buildSummary(acyclicHierarchies, cyclicHierarchies) {
  const total_trees = acyclicHierarchies.length;
  const total_cycles = cyclicHierarchies.length;

  let largest_tree_root = "";

  if (acyclicHierarchies.length > 0) {
    let maxDepth = -1;

    for (const h of acyclicHierarchies) {
      if (
        h.depth > maxDepth ||
        (h.depth === maxDepth && h.root < largest_tree_root)
      ) {
        maxDepth = h.depth;
        largest_tree_root = h.root;
      }
    }
  }

  return { total_trees, total_cycles, largest_tree_root };
}

module.exports = { processBFHL };
