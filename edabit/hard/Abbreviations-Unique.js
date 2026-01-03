// Abbreviations Unique?

// https://edabit.com/challenge/H8JABWQfYFN4ZSAxE

// You are given two inputs:

//     An array of abbreviations.
//     An array of words.

// Write a function that returns true if each abbreviation uniquely identifies a word, and false otherwise.

function uniqueAbbrev(abbs, words) {
  for (const abb of abbs) {
    let uniqueCount = 0;
    for (const word of words) {
      if (abb === word.slice(0, abb.length)) {
        ++uniqueCount;
      }

      if (uniqueCount > 1) {
        return false;
      }
    }
  }

  return true;
}

console.log(
  uniqueAbbrev(["s", "t", "v"], ["stamina", "television", "vindaloo"]),
); //  true
console.log(uniqueAbbrev(["mo", "ma", "me"], ["moment", "many", "mean"])); //  true
console.log(uniqueAbbrev(["at", "o", "abe"], ["atom", "original", "abet"])); //  true
console.log(uniqueAbbrev(["rh", "par", "re"], ["rhino", "parry", "residue"])); //  true
console.log(uniqueAbbrev(["ho", "h", "ha"], ["house", "hope", "happy"])); // false
console.log(uniqueAbbrev(["bi", "ba", "bat"], ["big", "bard", "battery"])); // false
console.log(uniqueAbbrev(["b", "c", "ch"], ["broth", "chap", "cardigan"])); // false
console.log(uniqueAbbrev(["to", "too", "t"], ["topology", "took", "torrent"])); // false
