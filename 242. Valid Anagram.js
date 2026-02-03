const s = "anagram";
const t = "nagaram";

var isAnagram = function (s, t) {
  for (let i = 0; i < s.length; i++) {
    if (t.length === 0) return false;

    for (let j = 0; j < t.length; j++) {
      if (s[i] === t[j]) {
        t = t.replace(t[j], "");
        break;
      }
    }
  }

  return t.length === 0;
};

// var isAnagram = function (s, t) {
//     if (s.length !== t.length) return false;
//
//     const mapS = {}
//     const mapT = {}
//
//     for (let i = 0; i < s.length; i++) {
//         mapS[s[i]] = mapS[s[i]] ? mapS[s[i]] + 1 : 1;
//         mapT[t[i]] = mapT[t[i]] ? mapT[t[i]] + 1 : 1;
//     }
//
//     for (let i = 0; i < Object.keys(mapS).length; i++) {
//         console.log('s', mapS[Object.keys(mapS)[i]])
//         console.log('t', mapT[Object.keys(mapT)[i]])
//         if (mapS[Object.keys(mapS)[i]] !== mapT[Object.keys(mapS)[i]]) return false
//     }
//
//     return true
// };

console.log(isAnagram(s, t));

// 11 минут
// надо изучить работу со строками
// надо изучить регулярки
