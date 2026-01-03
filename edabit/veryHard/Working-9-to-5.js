// Working 9 to 5

// https://edabit.com/challenge/kYwxQo9tqLpFYTMY6

// Write a function that calculates overtime and pay associated with overtime.

// Working 9 to 5: regular hours
// After 5pm is overtime
// Your function gets an array with 4 values:

// Start of working day, in decimal format, (24-hour day notation)
// End of working day. (Same format)
// Hourly rate
// Overtime multiplier
// Your function should spit out:

// $ + earned that day (rounded to the nearest hundreth)

const toFixed = (num) => "$" + num.toFixed(2);

function overTime(arr) {
  const regularEnd = 17;
  const [startH, endH, rateH, overM] = arr;

  const sum = (endH - startH) * rateH;

  if (startH > regularEnd) {
    return toFixed(sum * overM);
  }

  if (endH > regularEnd) {
    return toFixed(
      (regularEnd - startH) * rateH + (endH - regularEnd) * rateH * overM,
    );
  }

  return toFixed(sum);
}

console.log(overTime([9, 17, 30, 1.5])); // "$240.00"

console.log(overTime([16, 18, 30, 1.8])); // "$84.00"

console.log(overTime([13.25, 15, 30, 1.5])); // "$52.50"

console.log(overTime([18, 20, 32.5, 2])); //"$130.00"
