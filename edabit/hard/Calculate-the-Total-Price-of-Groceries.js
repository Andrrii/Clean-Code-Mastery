// Calculate the Total Price of Groceries

// https://edabit.com/challenge/jRSST87NjECBzbwzL

// Create a function that takes an array of objects (groceries) which calculates the total price and returns it as a number.
// A grocery object has a product, a quantity and a price, for example:

// {
//   "product": "Milk",
//   "quantity": 1,
//   "price": 1.50
// }

function getTotalPrice(groceries) {
  return +groceries
    .reduce(
      (acc, cur) => (cur?.price ? acc + cur.price * cur.quantity : acc),
      0,
    )
    .toFixed(1);
}

// 1 bottle of milk:
console.log(getTotalPrice([{product: "Milk", quantity: 1, price: 1.5}])); // 1.5

// 1 bottle of milk & 1 box of cereals:
console.log(
  getTotalPrice([
    {product: "Milk", quantity: 1, price: 1.5},
    {product: "Cereals", quantity: 1, price: 2.5},
  ]),
); // 4

// 3 bottles of milk:
console.log(getTotalPrice([{product: "Milk", quantity: 3, price: 1.5}])); // 4.5

// Several groceries:
console.log(
  getTotalPrice([
    {product: "Milk", quantity: 1, price: 1.5},
    {product: "Eggs", quantity: 12, price: 0.1},
    {product: "Bread", quantity: 2, price: 1.6},
    {product: "Cheese", quantity: 1, price: 4.5},
  ]),
); // 10.4

// Some cheap candy:
console.log(
  getTotalPrice([
    {product: "Chocolate", quantity: 1, price: 0.1},
    {product: "Lollipop", quantity: 1, price: 0.2},
  ]),
); // 0.3
