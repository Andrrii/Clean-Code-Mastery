// Grocery Store Prices

// https://edabit.com/challenge/fbTF9EksvFpq3wZaX

// You are given an array of strings consisting of grocery items, with prices in parentheses. Return an array of prices in float format.

function getPrices(arr) {
  return arr.reduce((acc, cur) => {
    const indexOfDollarSymbol = cur.match(/[$]/)?.index;
    if (indexOfDollarSymbol) {
      acc.push(parseFloat(cur.slice(indexOfDollarSymbol + 1, cur.length - 1)));
    }
    return acc;
  }, []);
}

console.log(
  getPrices([
    "ice cream ($5.99)",
    "banana ($0.20)",
    "sandwich ($8.50)",
    "soup ($1.99)",
    "dddd",
  ]),
); // [5.99, 0.2, 8.50, 1.99]

console.log(getPrices(["salad ($4.99)"])); // [4.99]
