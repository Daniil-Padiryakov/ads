const nums = [3, 30, 34, 5, 9];

var largestNumber = function (nums) {
  const sorted = nums.sort((a, b) =>
    String(a) + String(b) > String(b) + String(a) ? -1 : 1,
  );

  if (sorted[0] === 0) return "0";

  return sorted.join("");
};

console.log("largestNumber", largestNumber(nums));
