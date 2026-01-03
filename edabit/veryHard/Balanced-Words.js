// Balanced Words

// https://edabit.com/challenge/8QTBwLzAdaM8wkrXu

// We can assign a value to each character in a word, based on their position in the alphabet (a = 1, b = 2, ... , z = 26).
// A balanced word is one where the sum of values on the left-hand side of the word equals the sum of values on the right-hand side. For odd length words,
// the middle character (balance point) is ignored.

// Write a function that returns true if the word is balanced, and false if it's not.

function balanced(word) {
  const wordToArr = word.split("");
  if (word === wordToArr.slice().reverse().join("")) return true;
  let {length} = wordToArr;
  if (length % 2 !== 0) {
    wordToArr.splice((length - 1) / 2, 1);
    length--;
  }

  const [sumFirst, sumSecond] = wordToArr.reduce(
    (acc, cur, ind) => {
      const charCode = cur.charCodeAt();

      ind < length / 2 ? (acc[0] += charCode) : (acc[1] += charCode);

      return acc;
    },
    [0, 0],
  );

  return sumFirst === sumSecond;
}

console.log(balanced("zips")); // true
// "zips" = "zi|ps" = 26+9|16+19 = 35|35 = true

console.log(balanced("brake")); // false
// "brake" = "br|ke" = 2+18|11+5 = 20|16 = false

console.log(balanced("seasoning")); // true
