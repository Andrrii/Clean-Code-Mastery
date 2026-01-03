// Dance for Cash

// https://edabit.com/challenge/5eCqrJ7ByYCweDbHg

// Your local bank has decided to upgrade its ATM machines by incorporating motion sensor technology.
// The machines now interpret a series of consecutive dance moves in place of a PIN number.

// Create a program that converts a customer's PIN number to its dance equivalent.
// There is one dance move per digit in the PIN number. A list of dance moves is given in the code.

const MOVES = [
  "Shimmy",
  "Shake",
  "Pirouette",
  "Slide",
  "Box Step",
  "Headspin",
  "Dosado",
  "Pop",
  "Lock",
  "Arabesque",
];

function danceConvert(pin) {
  if (pin.match(/[^0-9]/) || pin.length < 4) {
    return "Invalid input.";
  }

  return pin.split("").map((digit, ind) => {
    const nextDigitIndex = +digit + ind;
    if (nextDigitIndex >= MOVES.length) {
      return MOVES[nextDigitIndex - MOVES.length];
    }
    return MOVES[nextDigitIndex];
  });
}

console.log(danceConvert("0000")); // ["Shimmy", "Shake", "Pirouette", "Slide"]

console.log(danceConvert("3856")); // [ "Slide", "Arabesque", "Pop", "Arabesque" ]

console.log(danceConvert("9999")); // [ "Arabesque", "Shimmy", "Shake", "Pirouette" ]

console.log(danceConvert("32a1")); // "Invalid input."
