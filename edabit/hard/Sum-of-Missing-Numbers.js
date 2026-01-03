// Sum of Missing Numbers

// https://edabit.com/challenge/8a2J9T4FM5fgSwn4w

// Create a function that returns the sum of missing numbers.

function sumMissingNumbers(arr) {
  let sum = 0;
  for (let num = Math.min(...arr); num <= Math.max(...arr); num++) {
    if (!arr.includes(num)) {
      sum += num;
    }
  }
  return sum;
}

console.log(sumMissingNumbers([1, 3, 5, 7, 10])); // 29
// 2 + 4 + 6 + 8 + 9

console.log(sumMissingNumbers([10, 7, 5, 3, 1])); // 29

console.log(sumMissingNumbers([10, 20, 30, 40, 50, 60])); // 1575
