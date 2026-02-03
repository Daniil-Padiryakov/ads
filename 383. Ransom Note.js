// const ransomNote = "aa"
// const magazine = "baa"

const ransomNote = "bg";
const magazine = "efjbdfbdgfjhhaiigfhbaejahgfbbgbjagbddfgdiaigdadhcfcj";

var canConstruct = function (ransomNote, magazine) {
  const hashMagazine = {};

  for (let i = 0; i < magazine.length; i++) {
    hashMagazine[magazine[i]] = hashMagazine[magazine[i]]
      ? hashMagazine[magazine[i]] + 1
      : 1;
  }

  console.log("hashMagazine", hashMagazine);

  for (const letter of ransomNote) {
    if (!hashMagazine[letter] || hashMagazine[letter] === 0) return false;

    hashMagazine[letter] = hashMagazine[letter] - 1;
  }

  console.log("hashMagazine", hashMagazine);

  return true;
};

console.log(canConstruct(ransomNote, magazine));

// 11 mins
