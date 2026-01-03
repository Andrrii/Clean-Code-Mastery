// Return the Most Expensive Piece of Jewellery

// https://edabit.com/challenge/x2LS9YvyK38uH8B7J

// You go to a jewelry shop and try to find the most expensive piece of jewelry.
// You write down the name of each piece of jewelry and its price.

// Create a function that gets the name of the piece of jewelry with the highest price and returns "The most expensive one is the {name of jewelry piece}".

function mostExpensive(obj) {
  const mostExpensiveTitle = Object.entries(obj).sort(
    ([, a], [, b]) => b - a,
  )[0][0];

  return `The most expensive one is the ${mostExpensiveTitle}`;
}

console.log(
  mostExpensive({
    "Diamond Earrings": 980,
    "Gold Watch": 250,
    "Pearl Necklace": 4650,
  }),
); //  "The most expensive one is the Pearl Necklace"

console.log(
  mostExpensive({
    "Silver Bracelet": 280,
    "Gemstone Earrings": 180,
    "Diamond Ring": 3500,
  }),
); // "The most expensive one is the Diamond Ring"
