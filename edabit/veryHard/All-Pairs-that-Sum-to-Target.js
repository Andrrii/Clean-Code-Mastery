// All Pairs that Sum to Target

// https://edabit.com/challenge/KYeCAfYxsvomapQg2

// Create a function that returns all pairs of numbers in an array that sum to a target.
// Sort the pairs in ascending order with respect to the smaller number, then order each pair in this order: [smaller, larger].

Array.prototype.sortF = function () {
  return this.sort((a, b) => a - b);
};

function allPairs(arr, target) {
  const baseArr = arr.slice();

  return arr
    .reduce((acc, cur) => {
      const targetNum = target - cur;
      if (baseArr.includes(targetNum)) {
        const curElInd = baseArr.indexOf(cur);
        if (curElInd >= 0) {
          const curEl = baseArr.splice(curElInd, 1)[0];
          const fitElInd = baseArr.indexOf(target - cur);
          if (fitElInd >= 0) {
            const fitEl = baseArr.splice(fitElInd, 1)[0];
            acc.push([curEl, fitEl].sortF());
          }
        }
      }

      return acc;
    }, [])
    .sortF();
}

//console.log(allPairs([2, 4, 5, 3], 7)); // [[2, 5], [3, 4]]
// 2 + 5 = 7, 3 + 4 = 7

//console.log(allPairs([5, 3, 9, 2, 1], 3)); // [[1, 2]]

//console.log(allPairs([4, 5, 1, 3, 6, 8], 9)); // [[1, 8], [3, 6], [4, 5]]
// Sorted: 1 < 3 < 4; each pair is ordered [smaller, larger]

console.log(allPairs([1, 3, 5, 4, 0, 2], 4));

// [
//     [0, 4],
//     [1, 3],
//   ]

//console.log(allPairs([8, 7, 7, 2, 4, 6], 14)); // [[6, 8], [7, 7]]
