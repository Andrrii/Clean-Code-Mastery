// Return Duplicate Numbers

// https://edabit.com/challenge/WYNfvyd5NRfAgtcqZ

// Given an array nums where each integer is between 1 and 100, return a sorted array containing only duplicate numbers from the given nums array.

function duplicateNums(nums) {
  const duplicates = [];

  nums.toSorted((a, b) => {
    if (a === b) {
      duplicates.push(a);
    }
    return a - b;
  });

  return duplicates.length ? duplicates.sort() : null;
}

console.log(duplicateNums([1, 2, 3, 4, 3, 5, 6])); // [3]

console.log(duplicateNums([81, 72, 43, 72, 81, 99, 99, 100, 12, 54])); // [72, 81, 99]

console.log(duplicateNums([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // null
