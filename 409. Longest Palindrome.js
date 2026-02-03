const s = "abccccdd";

// dccabaccd

var longestPalindrome = function (s) {
  const hashMap = {};
  let result = 0;

  for (let i = 0; i < s.length; i++) {
    const value = hashMap[s[i]];
    hashMap[s[i]] = value ? value + 1 : 1;
  }

  const keys = Object.keys(hashMap);
  let hasOdd = false;

  for (let i = 0; i < keys.length; i++) {
    const value = hashMap[keys[i]];

    if (value % 2 === 0) {
      result = result + value;
    } else {
      result = result + value - 1;
      hasOdd = true;
    }
  }

  return hasOdd ? result + 1 : result;
};

console.log(longestPalindrome(s));

// 50 mins
