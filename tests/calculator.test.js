import calculator from "../src/calculator";

test("add", () => {
  expect(calculator.add(2, 3)).toBe(5);
});

test("subtract", () => {
  expect(calculator.subtract(5, 2)).toBe(3);
});

test("multiply", () => {
  expect(calculator.multiply(5, 2)).toBe(10);
});

test("divide", () => {
  expect(calculator.divide(10, 2)).toBe(5);
});
