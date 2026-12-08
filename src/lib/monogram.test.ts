import { describe, expect, it } from "vitest";
import { monogram } from "./monogram";

describe("monogram", () => {
  it.each([
    ["OTA Travel Tours", "OT"],
    ["CareerForge AI — Resume Builder", "CA"],
    ["notes", "N"],
    ["  (Beta) app  ", "BA"],
    ["محصول تازه", "مت"],
    ["— —", "•"],
  ])("%s → %s", (title, expected) => expect(monogram(title)).toBe(expected));
});
