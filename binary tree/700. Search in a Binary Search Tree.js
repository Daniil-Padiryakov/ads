import { buildTree, printTree } from "./common.js";

const root = [4, 2, 7, 1, 3],
  val = 2;

const tree = buildTree(root);
console.log("tree", tree);
printTree(tree);

var searchBST = function (root, val) {
  if (root === null || root.val === val) {
    return root;
  }

  if (val < root.val) {
    return searchBST(root.left, val);
  } else {
    return searchBST(root.right, val);
  }
};

console.log("searchBST", searchBST(tree, val));
