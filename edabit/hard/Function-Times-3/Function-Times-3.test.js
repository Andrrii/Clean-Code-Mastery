import {product} from "./Function-Times-3";

test("moves uppercase letters to the front", () => {
  expect(product(1, 2)(1, 1)(2, 3)).toBe(8);
  expect(product(10, 2)(5, 0)(2, 3)).toBe(100);
  expect(product(1, 2)(2, 3)(3, 4)).toBe(30);
  expect(product(1, 2)(0, 3)(3, 0)).toBe(0);
});
