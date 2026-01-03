// White Spaces Between Lower and Uppercase Letters

// https://edabit.com/challenge/ew9dry9RzoaeiTzwX

// Write a function that inserts a white space between every instance of a lower character followed immediately by an upper character.

function insertWhitespace(s) {
  return s.split("").reduce((acc, cur, ind, arr) => {
    acc += cur;

    const nextElem = arr[ind + 1];
    if (
      cur === cur.toLowerCase() &&
      nextElem &&
      nextElem === nextElem.toUpperCase()
    ) {
      acc += " ";
    }
    return acc;
  }, "");
}

console.log(insertWhitespace("SheWalksToTheBeach")); // "She Walks To The Beach"

console.log(insertWhitespace("MarvinTalksTooMuch")); // "Marvin Talks Too Much"

console.log(insertWhitespace("TheGreatestUpsetInHistory")); // "The Greatest Upset In History"
