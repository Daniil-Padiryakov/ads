// const s = "pwwkew"
const s = "aab";

var lengthOfLongestSubstring = function (s) {
  const set = new Set();
  let longestSubstr = 0;

  for (let left = 0, right = 0; right < s.length; right++) {
    while (set.has(s[right])) {
      set.delete(s[left]);
      left++;
    }

    set.add(s[right]);

    longestSubstr = Math.max(longestSubstr, set.size);
  }

  return longestSubstr;
};

console.log(lengthOfLongestSubstring(s));

// 37 mins
