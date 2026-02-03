// const s = "paper"
// const t = "title"

const s = "babc";
const t = "baba";

// const s = "egcd"
// const t = "adfd"

// const s = "abb"
// const t = "acq"

var isIsomorphic = function (s, t) {
  if (s.length !== t.length) return false;

  const mapS = {};
  const mapT = {};

  for (let i = 0; i < s.length; i++) {
    if (mapS[s[i]]) {
      if (mapS[s[i]] !== t[i]) return false;
    } else {
      mapS[s[i]] = t[i];
    }

    if (mapT[t[i]]) {
      if (mapT[t[i]] !== s[i]) return false;
    } else {
      mapT[t[i]] = s[i];
    }
  }

  return true;
};

console.log(isIsomorphic(s, t));

// 105 mins
