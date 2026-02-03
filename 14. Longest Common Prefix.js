// const s = ["h","e","l","l","o"]
const strs = ["flower", "flow", "flight"];
// const strs = ["dog","racecar","car"]

// var longestCommonPrefix = function(strs) {
//     let prefix = ""
//     const arr = strs.sort()
//
//     console.log('arr', arr)
//
//     for (let i = 0; i < arr[0].length; i++) {
//         console.log('arr[0][i]', arr[0][i])
//         console.log('arr[arr.length - 1][i]', arr[arr.length - 1][i])
//         if (arr[0][i] === arr[arr.length - 1][i]) {
//             prefix = prefix + arr[0][i]
//         } else {
//             return prefix
//         }
//     }
//
//     return prefix
// };

// var longestCommonPrefix = function(strs) {
//     let prefix = strs[0]
//
//     for (let i = 1; i < strs.length; i++) {
//         while (strs[i].indexOf(prefix) !== 0) {
//             prefix = prefix.slice(0, -1)
//             if (prefix === "") return prefix
//         }
//     }
//
//     return prefix
// };

var longestCommonPrefix = function (strs) {
  let prefix = strs[0];

  for (let i = 1; i < strs.length; i++) {
    const current = strs[i];
    let j = 0;

    while (
      j < prefix.length &&
      j < current.length &&
      prefix[j] === current[j]
    ) {
      j++;
    }

    prefix = prefix.slice(0, j);

    if (prefix === "") return prefix;
  }

  return prefix;
};

console.log(longestCommonPrefix(strs));

// 41 mins
