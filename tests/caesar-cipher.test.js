import caesarCipher from "../src/caesar-cipher.js";

test("Caesar Cipher caso 1", () => {
  expect(caesarCipher("abc", 1)).toBe("bcd");
});

test("Caesar Cipher caso 2", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("Caesar Cipher caso 3", () => {
  expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test("Caesar Cipher caso 4", () => {
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});
