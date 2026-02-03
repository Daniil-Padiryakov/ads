import { buildTree, printTree } from "./common.js";

const root = [3, 9, 20, null, null, 15, 7];

const tree = buildTree(root);
// console.log('tree', tree)
// printTree(tree)

var maxDepth = function (root) {
  if (root === null) return 0;

  const leftDepth = maxDepth(root.left);
  const rightDepth = maxDepth(root.right);

  return Math.max(leftDepth, rightDepth) + 1;
};

console.log("maxDepth", maxDepth(tree));
