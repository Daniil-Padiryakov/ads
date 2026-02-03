const nums = [0, 0, 1, 2, 2, 3, 4];
// const nums = [1,1,2]

// var removeDuplicates = function (nums) {
//     let currentNum = null
//
//     for (let i = 0; i < nums.length; i++) {
//         const value = nums[i]
//
//         if (currentNum === value) {
//             nums.splice(i, 1)
//             i--
//         }
//
//         currentNum = value
//     }
//
//     return nums
// };

var removeDuplicates = function (nums) {
  let slow = 0;

  for (let fast = 1; fast < nums.length; fast++) {
    if (nums[slow] !== nums[fast]) {
      slow++;
      nums[slow] = nums[fast];
    }
  }

  console.log(nums);

  return slow + 1;
};

console.log(removeDuplicates(nums));

// 33 mins
