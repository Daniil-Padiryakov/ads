const s = "(){}()";
// const s = "({}(";

var isValid = function (s) {
  const stack = [];

  for (let i = 0; i < s.length; i++) {
    if (s[i] === "(") {
      stack.push(s[i]);
    }
    if (s[i] === "{") {
      stack.push(s[i]);
    }
    if (s[i] === "[") {
      stack.push(s[i]);
    }

    if (s[i] === ")") {
      if (stack.pop() !== "(") {
        return false;
      }
    }
    if (s[i] === "}") {
      if (stack.pop() !== "{") {
        return false;
      }
    }
    if (s[i] === "]") {
      if (stack.pop() !== "[") {
        return false;
      }
    }
  }
  return !!!stack.length;
};

// var isValid = function(s) {
//     const stack = []
//
//     for(let i = 0; i < s.length; i++) {
//         console.log('stack', stack)
//         if (stack.length && stack.length % 2 === 0 && stack.pop() !== ")") {
//             return false
//         }
//
//         stack.push(s[i]);
//         console.log('stack', stack)
//     }
//     return true
// };

console.log(isValid(s));
