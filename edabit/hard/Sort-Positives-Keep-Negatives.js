// Sort Positives, Keep Negatives

// https://edabit.com/challenge/PXdBA2Qoahd2xhNT5

// Write a function that sorts the positive numbers in ascending order, and keeps the negative numbers untouched.

// Notes
// If given an empty array, you should return an empty array.
// Integers will always be either positive or negative (0 isn't included in the tests).

function posNegSort(arr) {
  const sortedPositives = arr.filter((num) => num > 0).sort((a, b) => a - b);
  return arr.map((num) => (num > 0 ? sortedPositives.shift() : num));
}

console.log(posNegSort([6, 3, -2, 5, -8, 2, -2])); // [2, 3, -2, 5, -8, 6, -2]

console.log(posNegSort([6, 5, 4, -1, 3, 2, -1, 1])); // [1, 2, 3, -1, 4, 5, -1, 6]

console.log(posNegSort([-5, -5, -5, -5, 7, -5])); // [-5, -5, -5, -5, 7, -5]

console.log(posNegSort([])); // [])
