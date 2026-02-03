// const nums = [0,1,0,3,12];
// const nums = [0]
const nums = [0, 0, 1];
// [0, 1, 0]
// const nums = [0,0,0,0,0,0,1,1,1]
// const nums = [1]
// const nums = [0, 1]
// const nums = [1, 0]
// const nums = [2, 1]

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
// var moveZeroes = function(nums) {
//     for (let i = 0; i < nums.length; i++) {
//         console.log('---------------------')
//         console.log('nums1', nums)
//         if (nums[i] === 0) {
//             console.log('nums2', nums)
//             // let j = i;
//             while (nums[i] === 0) {
//                 nums.splice(i, 1);
//                 nums.push(0);
//                 // j++
//             }
//             console.log('nums3', nums)
//         }
//         console.log('nums4', nums)
//     }
//     console.log('end', nums)
// };

var moveZeroes = function (nums) {
  let j = 0;
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] !== 0) {
      if (i !== j) nums[j] = nums[i];
      j++;
    }
  }

  for (let i = j; i < nums.length; i++) {
    nums[i] = 0;
  }
  console.log("end", nums);
};

moveZeroes(nums);
