import { buildTree, printTree } from "./common.js";

const root = [4, 2, 7, 1, 3],
  val = 5;

const tree = buildTree(root);
console.log("tree", tree);
printTree(tree);

var insertIntoBST = function (root, val) {
  if (root === null) {
    return new TreeNode(val);
  }

  if (val < root.val) {
    root.left = insertIntoBST(root.left, val);
  } else if (val > root.val) {
    root.right = insertIntoBST(root.right, val);
  }

  return root;
};

console.log("insertIntoBST", insertIntoBST(tree, val));
