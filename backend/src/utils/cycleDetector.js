"use strict";

const WHITE = 0;
const GRAY = 1;
const BLACK = 2;

function hasCycle(root, adjacencyList, componentNodes) {
  const color = new Map();

  for (const node of componentNodes) {
    color.set(node, WHITE);
  }

  for (const startNode of componentNodes) {
    if (color.get(startNode) !== WHITE) continue;

    const stack = [];
    stack.push({ node: startNode, childIndex: 0 });
    color.set(startNode, GRAY);

    while (stack.length > 0) {
      const frame = stack[stack.length - 1];
      const { node } = frame;
      const children = adjacencyList.get(node) || [];

      if (frame.childIndex < children.length) {
        const child = children[frame.childIndex];
        frame.childIndex++;

        const childColor = color.get(child);
        if (childColor === GRAY) {
          return true;
        }
        if (childColor === WHITE) {
          color.set(child, GRAY);
          stack.push({ node: child, childIndex: 0 });
        }
      } else {
        color.set(node, BLACK);
        stack.pop();
      }
    }
  }

  return false;
}

module.exports = { hasCycle };
