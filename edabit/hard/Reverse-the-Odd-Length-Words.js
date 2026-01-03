// Reverse the Odd Length Words

// https://edabit.com/challenge/yYfQoo6rkMezauG77

// Given a string, reverse all the words which have odd length. The even length words are not changed.

// Notes
// There is exactly one space between each word and no punctuation is used.

function reverseOdd(str) {
  return str
    .split(" ")
    .map((word) =>
      word.length % 2 === 0 ? word : word.split("").reverse().join(""),
    )
    .join(" ");
}

console.log(reverseOdd("Bananas")); // "sananaB"

console.log(reverseOdd("One two three four")); // "enO owt eerht four"

console.log(reverseOdd("Make sure uoy only esrever sdrow of ddo length"));
// "Make sure you only reverse words of odd length"
