// const nums1 = [1,2,2,1]
// const nums2 = [2,2]

const nums2 = [9, 4, 9, 5, 8, 4];
const nums1 = [4, 9, 5];

// var intersection = function(nums1, nums2) {
//     const resultHash = {}
//     let slow = 0
//
//     while (slow < nums1.length) {
//         for (let fast = 0; fast < nums2.length; fast++) {
//             if (nums1[slow] === nums2[fast] && !resultHash[nums1[slow]]) {
//                 resultHash[nums1[slow]] = nums1[slow]
//                 break
//             }
//         }
//         slow++
//     }
//
//     return Object.values(resultHash)
// };

var intersection = function (nums1, nums2) {
  const longestNums = nums1.length >= nums2.length ? nums1 : nums2;
  const shortedNums = nums1.length >= nums2.length ? nums2 : nums1;
  const setNums = new Set(longestNums);
  const result = [];

  for (let i = 0; i < shortedNums.length; i++) {
    if (setNums.has(shortedNums[i])) {
      result.push(shortedNums[i]);
      setNums.delete(shortedNums[i]);
    }

    if (setNums.size === 0) return result;
  }

  return result;
};

console.log(intersection(nums1, nums2));

// 11 mins
