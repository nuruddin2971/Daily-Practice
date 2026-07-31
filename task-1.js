let words = ["cat", "elephant", "dog", "tiger"];
function longestWord(words) {
  if (!Array.isArray(words)) {
    return "Invalid";
  }
  if (words.length === 0) {
    return "Invalid";
  }

  let currentLongesWord = words[0];
  for (let word of words) {
    if (typeof word !== "string") {
      return "Invalid";
    }
    if (currentLongesWord.length < word.length) {
      currentLongesWord = word;
    }
  }
  return currentLongesWord;
}
console.log(longestWord(words));
