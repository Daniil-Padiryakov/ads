import { buildTree } from "./common.js";

const root = [3, 5, 1, 6, 2, 0, 8, null, null, 7, 4],
  p = 5,
  q = 1;

const tree = buildTree(root);
// console.log('tree', tree)
// printTree(tree)

var lowestCommonAncestor = function (root, p, q) {};

console.log("lowestCommonAncestor", lowestCommonAncestor(root, p, q));
