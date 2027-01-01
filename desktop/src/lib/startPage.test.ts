import { describe, it, expect } from "vitest";
import { firstLine, greeting, notesToContinue } from "./startPage";
import type { Note } from "./types";

const n = (id: string, updated_at: string) => ({ id, updated_at, title: id, path: "", content: "" }) as Note;

describe("greeting", () => {
  it.each([[3, "Good night"], [8, "Good morning"], [12, "Good afternoon"], [18, "Good evening"]])("%i h: %s", (h, text) => {
    expect(greeting(new Date(2026, 0, 1, h))).toBe(text);
  });
});

describe("firstLine", () => {
  it("skips front matter, headings, rules and tag lines", () => {
    expect(firstLine("---\ntags: [a]\n---\n# Title\n\n---\n#home #plan\n\nReal text.")).toBe("Real text.");
  });
  it("drops Markdown marks and shows link names", () => {
    expect(firstLine("- [ ] Order **seeds** from [[Garden plan|the plan]], see [shop](https://x.test)")).toBe(
      "Order seeds from the plan, see shop",
    );
    expect(firstLine("> [!TIP] Try this")).toBe("Try this");
  });
  it("does not quote code, and shortens long lines", () => {
    expect(firstLine("```js\nlet a = 1;\n```\nAfter")).toBe("After");
    expect(firstLine("word ".repeat(60), 20)).toBe("word word word word…");
    expect(firstLine("# Only a title")).toBe("");
  });
});

describe("notesToContinue", () => {
  const notes = [n("old", "2026-01-01"), n("new", "2026-03-01"), n("mid", "2026-02-01")];
  it("puts recently opened notes first, then the latest edited, without repeats", () => {
    expect(notesToContinue(notes, ["old", "gone"]).map((x) => x.id)).toEqual(["old", "new", "mid"]);
  });
  it("stops at the count", () => {
    expect(notesToContinue(notes, [], 1).map((x) => x.id)).toEqual(["new"]);
  });
});
