import { buildTree } from "./common.js";

const root = [3, 9, 20, null, null, 15, 7];

const tree = buildTree(root);
// console.log('tree', tree)
// printTree(tree)

var isBalanced = function (node) {
  var maxDepth = function (root) {
    if (root === null) return 0;

    const leftDepth = maxDepth(root.left);
    const rightDepth = maxDepth(root.right);

    return Math.max(leftDepth, rightDepth) + 1;
  };

  if (!node) return true;

  const leftHeight = maxDepth(node.left);
  const rightHeight = maxDepth(node.right);

  return (
    Math.abs(leftHeight - rightHeight) <= 1 &&
    isBalanced(node.left) &&
    isBalanced(node.right)
  );
};

console.log("isBalanced", isBalanced(tree));
