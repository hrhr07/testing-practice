function shiftChar(char, shift) {
  const code = char.charCodeAt(0);

  if (code >= 65 && code <= 90) {
    const base = 65;
    return String.fromCharCode(((code - base + shift) % 26) + base);
  }

  if (code >= 97 && code <= 122) {
    const base = 97;
    return String.fromCharCode(((code - base + shift) % 26) + base);
  }

  return char;
}

export default function caesarCipher(string, shift) {
  return string
    .split("")
    .map((char) => shiftChar(char, shift))
    .join("");
}
