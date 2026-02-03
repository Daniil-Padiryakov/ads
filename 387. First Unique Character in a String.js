const s = "leetcode";

var firstUniqChar = function (s) {
  const map = {};

  for (let i = 0; i < s.length; i++) {
    map[s[i]] = map[s[i]] ? map[s[i]] + 1 : 1;
  }

  console.log("map", map);

  for (let i = 0; i < s.length; i++) {
    if (map[s[i]] === 1) return i;
  }

  return -1;
};

console.log(firstUniqChar(s));

// 17 mins
