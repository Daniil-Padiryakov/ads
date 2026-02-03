const isConnected = [
  [1, 1, 0],
  [1, 1, 0],
  [0, 0, 1],
];

// var findCircleNum = function (isConnected) {
//   let adj = {};
//
//   for (let i = 0; i < isConnected.length; i++) {
//     for (let j = 0; j < isConnected[0].length; j++) {
//       let val = isConnected[i][j];
//
//       if (val === 1) {
//         if (!adj[i]) {
//           adj[i] = [j];
//         } else {
//           adj[i].push(j);
//         }
//       }
//     }
//   }
//
//   let visited = new Set();
//   let count = 0;
//
//   for (let key in adj) {
//     let keyNum = parseInt(key);
//     count += dfs(keyNum);
//   }
//
//   function dfs(currNode) {
//     if (visited.has(currNode)) return 0;
//     visited.add(currNode);
//
//     let neighbours = adj[currNode];
//
//     for (const neighbour of neighbours) {
//       dfs(n);
//     }
//
//     return 1;
//   }
//
//   return count;
// };

var findCircleNum = function (isConnected) {
  const n = isConnected.length;
  const visited = new Set();
  let count = 0;

  function dfs(node) {
    visited.add(node);
    console.log("visited", visited);
    for (let neighbor = 0; neighbor < n; neighbor++) {
      if (isConnected[node][neighbor] === 1 && !visited.has(neighbor)) {
        dfs(neighbor);
      }
    }
  }

  for (let i = 0; i < n; i++) {
    if (!visited.has(i)) {
      dfs(i);
      count++;
    }
  }

  return count;
};

console.log("findCircleNum", findCircleNum(isConnected));
