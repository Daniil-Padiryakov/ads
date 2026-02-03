import { buildTree, printTree } from "./common.js";

const root = [5, 1, 4, null, null, 3, 6];

const tree = buildTree(root);
console.log("tree", tree);
printTree(tree);

var isValidBST = function (root) {
  const validate = (node, min, max) => {
    if (node === null) return true;

    if (node.val <= min || node.val >= max) {
      return false;
    }

    return (
      validate(node.left, min, node.val) && validate(node.right, node.val, max)
    );
  };

  return validate(root, -Infinity, Infinity);
};

console.log("isValidBST", isValidBST(tree));
