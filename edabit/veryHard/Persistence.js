// Persistence

// https://edabit.com/challenge/vHvu4Wis8RhmQbwXm

// The additive persistence of an integer, n, is the number of times you have to replace n with the sum of its digits until n becomes a single digit integer.

// The multiplicative persistence of an integer, n, is the number of times you have to replace n with the product of its digits until n becomes a single digit integer.

// Create two functions that take an integer as an argument and:

// Return its additive persistence.
// Return its multiplicative persistence.

function additivePersistence(n, p = 0) {
  const numToStr = n.toString();
  console.log(numToStr);
  console.log(p);
  console.log("----");
  if (numToStr.length <= 1) {
    return p;
  }
  const newNum = numToStr.split("").reduce((acc, cur) => acc + +cur, 0);
  return additivePersistence(newNum, (p += 1));
}

function multiplicativePersistence(n, p = 0) {
  const numToStr = n.toString();
  if (numToStr.length <= 1) {
    return p;
  }
  const newNum = numToStr.split("").reduce((acc, cur) => acc * +cur, 1);
  return multiplicativePersistence(newNum, (p += 1));
}

console.log(additivePersistence(1679583)); // 3
// 1 + 6 + 7 + 9 + 5 + 8 + 3 = 39
// 3 + 9 = 12
// 1 + 2 = 3
// It takes 3 iterations to reach a single-digit number.

console.log(additivePersistence(123456)); // 2
// 1 + 2 + 3 + 4 + 5 + 6 = 21
// 2 + 1 = 3

console.log(additivePersistence(6)); // 0
// Because 6 is already a single-digit integer.

console.log(multiplicativePersistence(77)); // 4
// 7 x 7 = 49
// 4 x 9 = 36
// 3 x 6 = 18
// 1 x 8 = 8
// It takes 4 iterations to reach a single-digit number.

console.log(multiplicativePersistence(123456)); // 2
// 1 x 2 x 3 x 4 x 5 x 6 = 720
// 7 x 2 x 0 = 0

console.log(multiplicativePersistence(4)); // 0
// Because 4 is already a single-digit integer.
