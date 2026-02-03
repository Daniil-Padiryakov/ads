const s = "ab#c";
const t = "ad#c";

// const s = "ab##"
// const t = "c#d#"

// const s = "xywrrmp"
// const t = "xywrrmu#p"

// var backspaceCompare = function(s, t) {
//     const sArr = s.split("");
//     const tArr = t.split("");
//
//     const sStack = []
//     const tStack = []
//
//     for (let i = 0; i < sArr.length || i < tArr.length; i++) {
//         if (sArr[i] && sArr[i] !== "#") {
//             sStack.push(sArr[i])
//         } else if (sArr[i] && sArr[i] === "#") {
//             sStack.pop()
//         }
//
//         if (tArr[i] && tArr[i] !== "#") {
//             tStack.push(tArr[i])
//         } else if (tArr[i] && tArr[i] === "#") {
//             tStack.pop()
//         }
//     }
//
//     return sStack.join("") === tStack.join("")
// };

var backspaceCompare = function (s, t) {
  let i = s.length - 1;
  let j = t.length - 1;
  let sSkip = 0;
  let tSkip = 0;

  while (i >= 0 || j >= 0) {
    while (i >= 0) {
      if (s[i] && s[i] === "#") {
        sSkip++;
        i--;
      } else if (sSkip > 0) {
        sSkip--;
        i--;
      } else {
        break;
      }
    }

    while (j >= 0) {
      if (t[j] && t[j] === "#") {
        tSkip++;
        j--;
      } else if (tSkip > 0) {
        tSkip--;
        j--;
      } else {
        break;
      }
    }

    if ((i >= 0 ? s[i] : null) !== (j >= 0 ? t[j] : null)) return false;

    i--;
    j--;
  }

  return true;
};

// backspaceCompare(s, t)
console.log(backspaceCompare(s, t));
// console.log(['a', 'b'].join("") === ['a', 'b'].join(""))

// 38 минут

// решить за O(n) по времени и O(1) по памяти.
// splice
// два указателя с конца
// иногда нужен цикл while
