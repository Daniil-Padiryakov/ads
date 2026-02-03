// const nums = [3, 2, 3];
const nums = [-1, 1, 1, 1, 2, 1];

var majorityElement = function (nums) {
  const hashMap = {};
  let maxPrev = 0;
  let major = 0;

  for (let i = 0; i < nums.length; i++) {
    hashMap[nums[i]] = hashMap[nums[i]] ? hashMap[nums[i]] + 1 : 1;
  }

  for (const hashMapKey in hashMap) {
    console.log("hashMap[hashMapKey]", hashMap[hashMapKey]);
    console.log("major", major);
    if (hashMap[hashMapKey] > maxPrev) {
      maxPrev = hashMap[hashMapKey];
      major = hashMapKey;
    }
  }

  console.log("hashMap", hashMap);
  return major;
};

console.log(majorityElement(nums));
