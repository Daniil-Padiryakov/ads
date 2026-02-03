// const nums = [4,5,6,7,0,1,2], target = 0
// const nums = [7, 8, 9, 1, 2, 3, 4, 5, 6], target = 5
// const nums = [1, 3], target = 3
const nums = [3, 1],
  target = 1;

var search = function (nums, target) {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);

    if (nums[mid] === target) return mid;

    if (nums[left] <= nums[mid]) {
      if (nums[left] <= target && nums[mid] >= target) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      if (nums[mid] <= target && nums[right] >= target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return -1;
};

console.log(search(nums, target));
