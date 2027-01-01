import { describe, it, expect } from "vitest";
import { coverOf, hideFrontmatter, withCover } from "./noteCover";

describe("note covers (#629)", () => {
  it("adds a cover to a note without front matter, and takes it away again", () => {
    const set = withCover("# Hi\n", "beach day.jpg");
    expect(set).toBe('---\ncover: "[[beach day.jpg]]"\n---\n# Hi\n');
    expect(coverOf(set)).toBe("beach day.jpg");
    expect(withCover(set, null)).toBe("# Hi\n");
  });

  it("keeps the other properties", () => {
    const text = "---\ntags: [a]\ncover: old.png\ntitle: T\n---\nBody";
    expect(coverOf(text)).toBe("old.png");
    expect(withCover(text, "new.png")).toBe('---\ntags: [a]\ncover: "[[new.png]]"\ntitle: T\n---\nBody');
    expect(withCover(text, null)).toBe("---\ntags: [a]\ntitle: T\n---\nBody");
    expect(withCover("---\ntags: [a]\n---\nBody", "n.png")).toBe('---\ntags: [a]\ncover: "[[n.png]]"\n---\nBody');
  });

  it("does not take text between two rules for front matter", () => {
    const text = "---\nJust a thought.\n---\nMore";
    expect(hideFrontmatter(text)).toBe(text);
    expect(withCover(text, "a.png")).toBe(`---\ncover: "[[a.png]]"\n---\n${text}`);
  });

  it("reads no cover from the body", () => {
    expect(coverOf("cover: x.png")).toBeNull();
    expect(coverOf("---\ntags: a\n---\ncover: x.png")).toBeNull();
  });
});

describe("hideFrontmatter", () => {
  it("blanks the block without moving the text after it", () => {
    const text = "---\ntags:\n  - a\n---\n# Title";
    const hidden = hideFrontmatter(text);
    expect(hidden.trim()).toBe("# Title");
    expect(hidden.indexOf("# Title")).toBe(text.indexOf("# Title"));
  });
});
