import { expect, test } from "vitest";
import { libraryHomepage } from "./libraryHomepage";

test("the Swedish logo opens the Swedish library homepage", () => {
  expect(libraryHomepage("sv")).toBe("https://www.kth.se/biblioteket");
});

test("the English logo opens the English library homepage", () => {
  expect(libraryHomepage("en")).toBe("https://www.kth.se/en/biblioteket");
});