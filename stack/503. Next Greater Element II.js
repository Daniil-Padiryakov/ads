const nums = [1, 2, 1];
// const nums = [1,2,3,4,3]
// const nums = [5,4,3,2,1]
// const nums = [1,2,3]

// var nextGreaterElements = function (nums) {
//   const n = nums.length
//   const doubled = [...nums, ...nums]  // [1,2,3,1,2,3]
//   const stack = []
//   const result = new Array(n).fill(-1)
//
//   for (let i = 0; i < doubled.length; i++) {
//     while (stack.length && doubled[i] > doubled[stack[stack.length - 1]]) {
//       const index = stack.pop()
//       if (index < n) {  // только для оригинальных элементов
//         result[index] = doubled[i]
//       }
//     }
//
//     if (i < n) {  // push только оригинальные индексы
//       stack.push(i)
//     }
//   }
//
//   return result
// };

var nextGreaterElements = function (nums) {
  const stack = [];
  const result = new Array(nums.length).fill(-1);

  for (let i = 0; i < nums.length * 2; i++) {
    while (
      stack.length &&
      nums[i % nums.length] > nums[stack[stack.length - 1]]
    ) {
      result[stack.pop()] = nums[i % nums.length];
    }

    if (i < nums.length) {
      stack.push(i);
    }
  }

  return result;
};

console.log(nextGreaterElements(nums));

// 25m
