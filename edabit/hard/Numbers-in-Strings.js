// Numbers in Strings;

// https://edabit.com/challenge/eCPim4XcssdZdvs32

// Create a function that takes an array of strings and returns an array with only the strings that have numbers in them.
// If there are no strings containing numbers, return an empty array.

function numInStr(arr) {
  return arr.filter((str) => str.split("").some(Number));
}

console.log(Number("av"));

console.log(numInStr(["1a", "a", "2b", "b"])); // ["1a", "2b"]

console.log(numInStr(["abc", "abc10"])); // ["abc10"]

console.log(numInStr(["abc", "ab10c", "a10bc", "bcd"])); // ["ab10c", "a10bc"]

console.log(numInStr(["this is a test", "test1"])); // ["test1"]//
