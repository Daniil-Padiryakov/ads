const nums = [1, 2, 3, 4];

var containsDuplicate = function (nums) {
  const hashMap = {};

  for (let i = 0; i < nums.length; i++) {
    const current = nums[i];
    hashMap[current] = hashMap[current] ? hashMap[current] + 1 : 1;
    if (hashMap[current] > 1) {
      return true;
    }
  }

  return false;
};

console.log(containsDuplicate(nums));
