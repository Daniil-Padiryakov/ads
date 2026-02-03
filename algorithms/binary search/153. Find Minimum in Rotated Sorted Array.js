const nums = [4, 5, 6, 7, 0, 1, 2];
// const nums = [3, 4, 5, 6, 7, 8, 9, 0, 1];
// const nums = [8, 0, 1, 2, 3, 4, 5, 6, 7];
// const nums = [3, 4, 0, 1, 2];

var findMin = function (nums) {
  let left = 0;
  let right = nums.length - 1;

  while (left < right) {
    const mid = left + Math.floor((right - left) / 2);
    const midValue = nums[mid];

    if (midValue > nums[right]) {
      left = mid + 1;
    } else if (midValue <= nums[right]) {
      right = mid;
    }
  }

  return nums[left];
};

console.log(findMin(nums));
