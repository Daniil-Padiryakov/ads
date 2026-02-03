const grid = [
  [0, 1, 0, 0],
  [1, 1, 1, 0],
  [0, 1, 0, 0],
  [1, 1, 0, 0],
];

var islandPerimeter = function (grid) {
  if (!grid[0].length) return 0;

  const rows = grid.length;
  const cols = grid[0].length;
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  let result = 0;

  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (grid[i][j] === 1) {
        let sides = 4;

        for (const [dr, dc] of dirs) {
          const nr = i + dr;
          const nc = j + dc;

          if (
            nr >= 0 &&
            nc >= 0 &&
            nr < rows &&
            nc < cols &&
            grid[nr][nc] === 1
          ) {
            sides--;
          }
        }

        result += sides;
      }
    }
  }

  return result;
};

console.log("islandPerimeter", islandPerimeter(grid));
