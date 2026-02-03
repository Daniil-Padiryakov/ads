const nums = [5, 7, 7, 8, 8, 10],
  target = 8;

var searchRange = function (nums, target) {
  function binarySearch(nums, target, entry) {
    let left = 0;
    let right = nums.length - 1;
    let result = -1;

    while (left <= right) {
      const mid = left + Math.floor((right - left) / 2);
      const value = nums[mid];

      if (value === target) {
        result = mid;
        if (entry === "first") {
          right = mid - 1;
        } else {
          left = mid + 1;
        }
      } else if (value < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    return result;
  }

  return [
    binarySearch(nums, target, "first"),
    binarySearch(nums, target, "last"),
  ];
};

console.log(searchRange(nums, target));
