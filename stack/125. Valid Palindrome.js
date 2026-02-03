const s = "A man, a plan, a canal: Panama";

// var isPalindrome = function (s) {
//     const formatedString = s.replace(/[^a-zA-Z0-9]/g, '').toLowerCase()
//     const initialString = formatedString.split("").join("");
//     const reverseString = formatedString.split("").reverse().join("");
//
//     console.log('formatedString', formatedString)
//     console.log('initialString', initialString)
//     console.log('reverseString', reverseString)
//
//     return initialString === reverseString;
// };

var isPalindrome = function (s) {
  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    while (left < right && !/[a-zA-Z0-9]/.test(s[left])) {
      left++;
    }

    while (left < right && !/[a-zA-Z0-9]/.test(s[right])) {
      right--;
    }

    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }

    left++;
    right--;
  }

  return true;
};

console.log(isPalindrome(s));

// 9 минут
// надо изучить работу со строками
// надо изучить регулярки
