// Got Enough Money?

// https://edabit.com/challenge/Qifo5G2hgWXWXLegi

// Create a function that returns any of the items you can afford in the store with the money you have in your wallet. Sort the list in alphabetical order.

const getAmountOfMoneyAsNumber = (str) => +str.replace(/[$,]/g, "");

function itemsPurchased(store, wallet) {
  const walletNum = getAmountOfMoneyAsNumber(wallet);

  const affordableItems = Object.entries(store)
    .reduce((acc, [key, value]) => {
      if (getAmountOfMoneyAsNumber(value) <= walletNum) {
        acc.push(key);
      }
      return acc;
    }, [])
    .sort();

  return affordableItems.length ? affordableItems : "Nothing";
}

console.log(
  itemsPurchased(
    {
      Water: "$1",
      Bread: "$3",
      TV: "$1,000",
      Fertilizer: "$20",
    },
    "$300",
  ),
); // ["Bread", "Fertilizer", "Water"]

console.log(
  itemsPurchased(
    {
      Apple: "$4",
      Honey: "$3",
      Fan: "$14",
      Bananas: "$4",
      Pan: "$100",
      Spoon: "$2",
    },
    "$100",
  ),
); // ["Apple", "Bananas", "Fan", "Honey", "Pan", "Spoon"]

console.log(
  itemsPurchased(
    {
      Phone: "$999",
      Speakers: "$300",
      Laptop: "$5,000",
      PC: "$1200",
    },
    "$1",
  ),
); // "Nothing"
