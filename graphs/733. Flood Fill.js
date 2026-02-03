const image = [
    [1, 1, 1],
    [1, 1, 0],
    [1, 0, 1],
  ],
  sr = 1,
  sc = 1,
  color = 2;

var floodFill = function (image, sr, sc, color) {
  if (!image.length) return image;

  const originalColor = image[sr][sc];

  if (originalColor === color) return image;

  const rows = image.length;
  const cols = image[0].length;
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  const bfs = (row, cell) => {
    const queue = [[row, cell]];

    while (queue.length > 0) {
      const [r, c] = queue.shift();

      for (const [dr, dc] of dirs) {
        const nr = r + dr;
        const nc = c + dc;

        if (
          nr >= 0 &&
          nc >= 0 &&
          nr < rows &&
          nc < cols &&
          image[nr][nc] === originalColor
        ) {
          image[nr][nc] = color;
          queue.push([nr, nc]);
        }
      }
    }
  };

  image[sr][sc] = color;
  bfs(sr, sc);

  return image;
};

console.log("floodFill", floodFill(image, sr, sc, color));
