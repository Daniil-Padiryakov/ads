// const nums = [-4,-1,0,3,10];
const nums = [-7, -3, 2, 3, 11];

var sortedSquares = function (nums) {
  const result = [];
  let index = nums.length - 1;

  for (let i = 0, j = nums.length - 1; i <= j; ) {
    const first = nums[i] * nums[i];
    const second = nums[j] * nums[j];

    if (first > second) {
      result[index] = first;
      i++;
      index--;
    } else {
      result[index] = second;
      j--;
      index--;
    }
  }

  return result;
};

console.log(sortedSquares(nums));
