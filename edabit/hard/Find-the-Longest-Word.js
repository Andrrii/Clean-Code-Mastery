// Find the Longest Word

// https://edabit.com/challenge/cq8taH4P7NkTm3hL2

// Write a function that will return the longest word in a sentence. In cases where more than one word is found, return the first one.

// Notes
// Special characters and symbols don't count as part of the word.
// Return the longest word found in lowercase letters.
// A recursive version of this challenge can be found in here.

function findLongest(sentence) {
  return sentence
    .toLowerCase()
    .split(" ")
    .map((word) => {
      const possessive = /'s/;

      const newWord = word.match(possessive)
        ? word.replace(possessive, "")
        : word;

      return newWord
        .split("")
        .filter((char) => {
          const charCode = char.charCodeAt();
          return charCode >= 97 && charCode <= 122;
        })
        .join("");
    })
    .sort((a, b) => b.length - a.length)[0];
}

console.log(findLongest("A thing's of beauty is a joy forever.")); // "forever"

console.log(findLongest("Forgetfulness is by all means powerless!")); // "forgetfulness"

console.log(
  findLongest(
    '"Strengths" is the longest and most commonly used word that contains only a single vowel.',
  ),
); // "strengths"
