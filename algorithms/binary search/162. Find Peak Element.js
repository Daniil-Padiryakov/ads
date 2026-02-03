const nums = [1, 2, 1, 3, 5, 6, 4];

var findPeakElement = function (nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    const midValue = nums[mid];

    if (midValue < nums[mid + 1]) {
      left = mid + 1;
    } else {
      right = mid;
    }
  }
  return left;
};

console.log(findPeakElement(nums));
