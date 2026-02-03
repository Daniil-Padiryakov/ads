const nums1 = [4, 1, 2],
  nums2 = [1, 3, 4, 2];
// const nums1 = [2,4], nums2 = [1,2,3,4]
// const nums1 = [3,5,2,4], nums2 = [6,5,4,3,2,1,7]
// const nums1 = [-1], nums2 = [-1, 0]

var nextGreaterElement = function (nums1, nums2) {
  const stack = [];
  const map = new Map();
  const result = [];

  for (let i = 0; i < nums2.length; i++) {
    while (stack.length && nums2[i] > nums2[stack[stack.length - 1]]) {
      map.set(nums2[stack.pop()], nums2[i]);
    }

    stack.push(i);
  }

  for (let i = 0; i < nums1.length; i++) {
    result.push(map.has(nums1[i]) ?? -1);
  }

  return result;
};

console.log(nextGreaterElement(nums1, nums2));

// 22m brute force
// 50m
