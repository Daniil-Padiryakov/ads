export function TreeNode(val, left, right) {
  this.val = val === undefined ? 0 : val;
  this.left = left === undefined ? null : left;
  this.right = right === undefined ? null : right;
}

export function buildTree(arr) {
  if (!arr || arr.length === 0) return null;

  // Создаем корневой узел
  const root = new TreeNode(arr[0]);
  const queue = [root];
  let i = 1;

  // Используем очередь для обхода в ширину
  while (i < arr.length && queue.length > 0) {
    const currentNode = queue.shift();

    // Создаем левого потомка
    if (i < arr.length && arr[i] !== null) {
      currentNode.left = new TreeNode(arr[i]);
      queue.push(currentNode.left);
    }
    i++;

    // Создаем правого потомка
    if (i < arr.length && arr[i] !== null) {
      currentNode.right = new TreeNode(arr[i]);
      queue.push(currentNode.right);
    }
    i++;
  }

  return root;
}

// Вспомогательная функция для проверки дерева
export function printTree(node, prefix = "", isLeft = true) {
  if (node === null) return;

  console.log(prefix + (isLeft ? "├── " : "└── ") + node.val);

  if (node.left !== null || node.right !== null) {
    printTree(node.left, prefix + (isLeft ? "│   " : "    "), true);
    printTree(node.right, prefix + (isLeft ? "│   " : "    "), false);
  }
}

// Пример использования:
// const root = [5, 1, 4, null, null, 3, 6];
// const tree = buildTree(root);

// Выводим дерево
// console.log("Структура дерева:");
// printTree(tree);
