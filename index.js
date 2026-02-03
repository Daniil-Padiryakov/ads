// var twoSum = function(nums, target) {
//     const hashMap = {};
//
//     for (let i = 0; i < nums.length; i++) {
//
//         console.log('hashMap', hashMap)
//         if (hashMap[target - nums[i]] && hashMap[target - nums[i]][0] === nums[i]) {
//             return [hashMap[target - nums[i]][1], i]
//         }
//         hashMap[nums[i]] = [target - nums[i], i]
//     }
//
//     return null;
// };

var twoSum = function (nums, target) {
  const hashMap = {};

  for (let i = 0; i < nums.length; i++) {
    console.log("hashMap", hashMap);
    if (Number.isInteger(hashMap[target - nums[i]])) {
      return [hashMap[target - nums[i]], i];
    }
    hashMap[nums[i]] = i;
  }

  return null;
};

// {7: 0}

const nums = [2, 7, 11, 15];
const target = 9;
// const nums = [3, 2, 4]
// const target = 6;

console.log(twoSum(nums, target));
