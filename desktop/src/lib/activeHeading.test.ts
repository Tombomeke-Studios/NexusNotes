import { describe, it, expect } from "vitest";
import { activeHeading } from "./activeHeading";

describe("activeHeading (#620)", () => {
  it("is the last heading at or above the reading line", () => {
    expect(activeHeading([-400, -20, 300], false)).toBe(1);
    expect(activeHeading([-400, -200, 60], false)).toBe(2);
  });
  it("is the first heading before any has been reached", () => {
    expect(activeHeading([120, 400], false)).toBe(0);
  });
  it("is the last heading at the end of the note, even when it never reached the line", () => {
    expect(activeHeading([-900, 100, 420], true)).toBe(2);
  });
  it("is null without headings", () => {
    expect(activeHeading([], true)).toBeNull();
  });
});
