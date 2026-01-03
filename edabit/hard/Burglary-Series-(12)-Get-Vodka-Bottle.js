// Burglary Series (12): Get Vodka Bottle

// https://edabit.com/challenge/paMpZoEJ6gr4feMS3

// The insurance guy laughs, he's just kidding. He just needs an updated list. You just need one of those Rammstein Vodka bottles.

// Given an object with alcoholic drinks and a number, return a string with the name of the Rammstein bottle that matches the given number.

function getVodkaBottle(obj, num) {
  for (const el in obj) {
    if (obj[el] === num && el.startsWith("Rammstein")) return el;
  }
}

console.log(
  getVodkaBottle({whiskey: 100, "Rammstein A": 100, "Rammstein B": 50}, 100),
); // "Rammstein A"
// number = 100

console.log(
  getVodkaBottle({whiskey: 100, "Rammstein A": 100, "Rammstein B": 50}, 50),
); // "Rammstein B"
// number = 50

console.log(
  getVodkaBottle(
    {whiskey: 100, "Rammstein A": 100, "Rammstein D": 70, beer: 70},
    70,
  ),
); // "Rammstein D"
// number = 70
