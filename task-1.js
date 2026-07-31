let words = ["cat", "elephant", "dog", "tiger"];
function longestWord(words) {
  if (!Array.isArray(words)) {
    return "Invalid";
  }
  if (words.length === 0) {
    return "Invalid";
  }

  let currentLongesWord = [];
  for (let word of words) {
    if (typeof word !== "string") {
      return "Invalid";
    }
    // console.log(word);
  }
  return words;
}
console.log(longestWord(words));
