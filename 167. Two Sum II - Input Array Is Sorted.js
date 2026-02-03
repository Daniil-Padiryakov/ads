// const numbers = [2,7,11,15], target = 9;
// const numbers = [2,3,4], target = 6
const numbers = [-1, 0],
  target = -1;

var twoSum = function (numbers, target) {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = (numbers[left] = numbers[right]);

    if (sum < target) {
      left++;
    } else if (sum > target) {
      right--;
    } else {
      return [left + 1, right + 1];
    }
  }
};

console.log(twoSum(numbers, target));

// 6 mins
