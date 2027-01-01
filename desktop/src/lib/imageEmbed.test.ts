import { describe, it, expect } from "vitest";
import { formatEmbed, parseEmbed, replaceEmbed } from "./imageEmbed";

describe("image embeds (#628)", () => {
  it.each([
    ["", { caption: "", width: null }],
    ["400", { caption: "", width: 400 }],
    ["400x300", { caption: "", width: 400 }],
    ["Our beds", { caption: "Our beds", width: null }],
    ["Our beds|400", { caption: "Our beds", width: 400 }],
  ])("reads %j", (rest, expected) => {
    expect(parseEmbed("a.png", rest)).toEqual({ name: "a.png", ...expected });
  });

  it("writes what it reads", () => {
    for (const raw of ["![[a.png]]", "![[a.png|400]]", "![[a.png|Our beds]]", "![[a.png|Our beds|400]]"]) {
      const [name, ...rest] = raw.slice(3, -2).split("|");
      expect(formatEmbed(parseEmbed(name, rest.join("|")))).toBe(raw);
    }
  });

  it("keeps a caption from breaking the embed or turning into a width", () => {
    expect(formatEmbed({ name: "a.png", caption: "a | b ]] c", width: null })).toBe("![[a.png|a b c]]");
    const year = formatEmbed({ name: "a.png", caption: "2026", width: null });
    expect(parseEmbed("a.png", year.slice(3, -2).split("|").slice(1).join("|"))).toMatchObject({ width: null, caption: "2026." });
  });

  it("replaces only the embed at its place, and not when the text has moved on", () => {
    const text = "![[a.png]] and ![[a.png]]";
    expect(replaceEmbed(text, { offset: 15, raw: "![[a.png]]" }, "![[a.png|90]]")).toBe("![[a.png]] and ![[a.png|90]]");
    expect(replaceEmbed("x" + text, { offset: 15, raw: "![[a.png]]" }, "new")).toBeNull();
  });
});
