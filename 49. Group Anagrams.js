const strs = ["eat", "tea", "tan", "ate", "nat", "bat"];
// const strs = ["eat", "tea", "tan"]

var groupAnagrams = function (strs) {
  const map = {};

  for (let i = 0; i < strs.length; i++) {
    const count = Array(26).fill(0);
    for (const strElement of strs[i]) {
      count[strElement.charCodeAt(0) - "a".charCodeAt(0)]++;
    }
    const key = count.join("#");

    const value = map[key];
    map[key] = Array.isArray(value) ? [...value, strs[i]] : [strs[i]];
  }

  console.log("result", Object.values(map));
  // console.log('result', map)
};

// ["eat","tea"], ["tan"]

console.log(groupAnagrams(strs));

// 41 mins
