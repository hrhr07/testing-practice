import reverse from "../src/reverse-string";

test("regresa el string en reversa", () => {
  expect(reverse("hello")).toBe("olleh");
});
