import analyzeArray from "../src/analyze-array.js";

test("devuelve el promedio, mínimo, máximo y longitud del array", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});
