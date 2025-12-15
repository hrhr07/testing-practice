export default function analyzeArray(array) {
  const sum = array.reduce((total, num) => total + num, 0);

  return {
    average: sum / array.length,
    min: Math.min(...array),
    max: Math.max(...array),
    length: array.length,
  };
}
