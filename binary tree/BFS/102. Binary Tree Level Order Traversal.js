import { buildTree } from "../common.js";

const root = [3, 9, 20, null, null, 15, 7];

const tree = buildTree(root);
// console.log('tree', tree)
// printTree(tree)

var levelOrder = function (root) {
  if (!root) return;

  const queue = [root];
  const result = [];

  while (queue.length) {
    const levelCount = queue.length;
    const levelResult = [];

    for (let i = 0; i < levelCount; i++) {
      const node = queue.shift();

      levelResult.push(node.val);

      if (node.left) queue.push(node.left);
      if (node.right) queue.push(node.right);
    }

    result.push(levelResult);
  }

  return result;
};

console.log("levelOrder", levelOrder(tree));
