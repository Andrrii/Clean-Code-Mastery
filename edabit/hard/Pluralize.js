// Pluralize!

// https://edabit.com/challenge/ahAX627M3Y26tij9y

// Given a list of words in the singular form, return a set of those words in the plural form if they appear more than once in the list.

// Notes
// This is an oversimplification of the English language so no edge cases will appear.
// Only focus on whether or not to add an s to the ends of words.
// All tests will be valid.

function pluralize(arr) {
  return Object.entries(
    arr.reduce((acc, cur) => {
      if (acc[cur]) {
        acc[cur] += 1;
      } else {
        acc[cur] = 1;
      }
      return acc;
    }, {}),
  ).map(([key, value]) => (value > 1 ? key + "s" : key));
}

console.log(pluralize(["cow", "pig", "cow", "cow"])); // ["cows", "pig"]

console.log(pluralize(["table", "table", "table"])); // ["tables"]

console.log(pluralize(["chair", "pencil", "arm"])); // ["chair", "pencil", "arm"]
