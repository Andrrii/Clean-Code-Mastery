// Who Left the Array?

// https://edabit.com/challenge/yQGTggivy7eadXwBN

// You are given two arrays. The elements in arr1 threw a party and started to mix around.
// However, one of the elements got lost! Your task is to return the element which was lost.

function missing(arr1, arr2) {
  const baseArr = arr1.slice();
  const mixedAroundArr = arr2.slice();

  while (baseArr.length > 0) {
    const firstElFromBase = baseArr.shift();
    const firstElFromMixAround = mixedAroundArr.shift();
    if (
      typeof firstElFromMixAround === "undefined" ||
      firstElFromBase !== firstElFromMixAround
    ) {
      return firstElFromBase;
    }
  }
}

console.log(missing([1, 2, 3, 4, 5, 6, 7, 8], [1, 3, 4, 5, 6, 7, 8])); // 2

console.log(
  missing([true, true, false, false, true], [false, true, false, true]),
); // true

console.log(
  missing(["Jane", "is", "pretty", "ugly"], ["Jane", "is", "pretty"]),
); // "ugly"
