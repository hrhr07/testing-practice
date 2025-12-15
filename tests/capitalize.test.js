import capitalize from "../src/capitalize";

test("capitaliza la primera letra de una palabra", () => {
  expect(capitalize("hello")).toBe("Hello");
});
