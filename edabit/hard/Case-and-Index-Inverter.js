// Case and Index Inverter

// https://edabit.com/challenge/TYcMysG6yy4RKEQPP

// Write a function that takes a string input and returns the string in a reversed case and order.

function invert(s) {
  return s.split("").reduceRight((acc, cur) => {
    if (cur.trim().length) {
      const upperCase = cur.toUpperCase();
      const reversedCase = cur === upperCase ? cur.toLowerCase() : upperCase;

      return (acc += reversedCase);
    }
    return (acc += cur);
  }, "");
}

console.log(invert("dLROW YM sI HsEt")); // "TeSh iS my worlD"

console.log(invert("ytInIUgAsnOc")); // "CoNSaGuiNiTY"

console.log(invert("step on NO PETS")); // "step on NO PETS"

console.log(invert("XeLPMoC YTiReTXeD")); // "dExtErIty cOmplEx"
