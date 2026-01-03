// Letters Formed from the Longest Word

// https://edabit.com/challenge/D4KLn64XNGdrxR63Z

// Write a function that returns true if all the strings in an array can be formed by using only the characters from the longest string.

function canForm(arr) {
  const longest = arr.sort((a, b) => b.length - a.length)[0];
  return arr.every((word) => {
    const longestToArr = longest.split("");
    return word.split("").every((char) => {
      if (longestToArr.includes(char)) {
        longestToArr.splice(longestToArr.indexOf(char), 1);
        return true;
      }
      return false;
    });
  });
}

console.log(canForm(["mast", "manifest", "met", "fan"])); // true

console.log(canForm(["may", "master", "same", "reams"])); // false

console.log(canForm(["may", "same", "reams", "mastery"])); // true

console.log(canForm(["monument", "momento", "moment", "tome"])); // false
