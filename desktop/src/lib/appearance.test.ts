import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { renderHook } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { ACCENTS, LINE_SPACINGS, useAppearance } from "./appearance";

const css = readFileSync(resolve(process.cwd(), "src/index.css"), "utf8");

function pair(id: string): { accent: string; hover: string } {
  const block =
    id === "mauve"
      ? css.match(/:root\s*\{([\s\S]*?)\n\}/)![1]
      : (css.match(new RegExp(`\\[data-accent="${id}"\\]\\s*\\{([^}]*)\\}`))?.[1] ?? "");
  return {
    accent: block.match(/--accent:\s*(#[0-9a-f]{6})/)?.[1] ?? "missing",
    hover: block.match(/--accent-hover:\s*(#[0-9a-f]{6})/)?.[1] ?? "missing",
  };
}

function luminance(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

describe("accent colours (#618)", () => {
  it.each(ACCENTS.map((a) => [a.id, a.color] as const))("%s: stylesheet and swatch agree, and it stays readable", (id, color) => {
    const { accent, hover } = pair(id);
    expect(accent).toBe(color);
    // Text in the accent on the editor surface, and dark text on a filled button.
    for (const c of [accent, hover]) {
      expect(contrast(c, "#1e1e2e")).toBeGreaterThanOrEqual(4.5);
      expect(contrast(c, "#11111b")).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("leaves no accent tint hard-coded in the shared stylesheet", () => {
    expect(css).not.toMatch(/203, ?166, ?247/);
  });
});

describe("useAppearance", () => {
  it("puts the accent and line spacing on <html> and follows changes", () => {
    const { rerender } = renderHook(({ a, l }) => useAppearance(a, l), {
      initialProps: { a: "teal", l: "compact" } as { a: (typeof ACCENTS)[number]["id"]; l: (typeof LINE_SPACINGS)[number] },
    });
    expect(document.documentElement.dataset).toMatchObject({ accent: "teal", leading: "compact" });
    rerender({ a: "mauve", l: "normal" });
    expect(document.documentElement.dataset).toMatchObject({ accent: "mauve", leading: "normal" });
  });
});
