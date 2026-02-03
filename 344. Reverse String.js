// const s = ["h","e","l","l","o"]
const s = ["s", "p", "o", "r", "t", "s"];

var reverseString = function (s) {
  let j = s.length - 1;
  let temp = "";

  for (let i = 0; i < s.length; i++, j--) {
    if (i >= j) {
      return s;
    }

    temp = s[i];
    s[i] = s[j];
    s[j] = temp;
  }

  return s;
};

console.log(reverseString(s));

// 12 mins
