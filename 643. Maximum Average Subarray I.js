// const nums = [1,12,-5,-6,50,3], k = 4
const nums = [-1, -2, -3, -4],
  k = 2;

var findMaxAverage = function (nums, k) {
  let windowSum = 0;
  let maxAvg = 0;

  for (let i = 0; i < k; i++) {
    windowSum += nums[i];
  }

  maxAvg = windowSum / k;

  for (let i = k; i < nums.length; i++) {
    windowSum += nums[i];
    windowSum -= nums[i - k];
    maxAvg = Math.max(maxAvg, windowSum / k);
  }

  return maxAvg;
};

console.log(findMaxAverage(nums, k));

// 14 mins
