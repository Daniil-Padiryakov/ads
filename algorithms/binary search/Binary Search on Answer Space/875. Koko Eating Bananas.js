const piles = [3, 6, 7, 11],
  h = 8;

function canFinish(piles, speed, h) {
  let totalHours = 0;

  for (const pile of piles) {
    totalHours += Math.ceil(pile / speed);
  }

  return totalHours <= h;
}

var minEatingSpeed = function (piles, h) {
  let left = 1;
  let right = Math.max(piles);

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);

    if (canFinish(piles, mid, h)) {
      right = mid;
    } else {
      left = mid + 1;
    }
  }

  return left;
};

console.log(minEatingSpeed(piles, h));
