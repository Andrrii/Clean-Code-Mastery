// Mutations Only: Zeroes to the End

// https://edabit.com/challenge/XR4suWJok9wdaNJ5j

// Write a function that moves all the zeroes to the end of an array. Do this without returning a copy of the input array.

function zeroesToEnd(arr) {
  if (!arr.includes(0)) return arr;

  const arrZeros = [];

  return arr
    .reduce((acc, cur) => {
      if (cur === 0) arrZeros.push(acc.splice(acc.indexOf(cur), 1)[0]);
      return acc;
    }, arr.slice())
    .concat(arrZeros);
}

console.log(zeroesToEnd([1, 2, 0, 0, 4, 0, 5])); // [1, 2, 4, 5, 0, 0, 0]

console.log(zeroesToEnd([0, 0, 2, 0, 5])); // [2, 5, 0, 0, 0]

console.log(zeroesToEnd([4, 4, 5])); // [4, 4, 5]

console.log(zeroesToEnd([0, 0])); // [0, 0]
