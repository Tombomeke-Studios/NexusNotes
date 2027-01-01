import { describe, it, expect, beforeEach } from "vitest";
import { loadPrefs, savePrefs, DEFAULT_PREFS, PREFS_STORAGE_KEY } from "./prefs";

describe("prefs", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("returns defaults when storage is empty", () => {
    expect(loadPrefs()).toEqual(DEFAULT_PREFS);
  });

  it("round-trips saved preferences", () => {
    savePrefs({ fontSize: 16, motion: "reduce", leftOpen: false });
    const prefs = loadPrefs();
    expect(prefs.fontSize).toBe(16);
    expect(prefs.motion).toBe("reduce");
    expect(prefs.leftOpen).toBe(false);
    expect(prefs.showStatusBar).toBe(DEFAULT_PREFS.showStatusBar);
  });

  it("keeps the graph link style, ignoring non-boolean values", () => {
    expect(loadPrefs().graphCurved).toBe(false);
    expect(loadPrefs().graphArrows).toBe(false);
    savePrefs({ graphCurved: true, graphArrows: true });
    expect(loadPrefs()).toMatchObject({ graphCurved: true, graphArrows: true });
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify({ graphCurved: "yes", graphArrows: 1 }));
    expect(loadPrefs()).toMatchObject({ graphCurved: false, graphArrows: false });
  });

  it("keeps auto-lock off by default and only takes the offered idle times (#545)", () => {
    expect(loadPrefs().autoLockMinutes).toBe(0);
    savePrefs({ autoLockMinutes: 15 });
    expect(loadPrefs().autoLockMinutes).toBe(15);
    for (const bad of [7, -5, "15", null]) {
      localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify({ autoLockMinutes: bad }));
      expect(loadPrefs().autoLockMinutes).toBe(0);
    }
  });

  it("keeps spell check off by default and remembers turning it on (#572)", () => {
    expect(loadPrefs().spellCheck).toBe(false);
    expect(savePrefs({ spellCheck: true }).spellCheck).toBe(true);
    expect(loadPrefs().spellCheck).toBe(true);
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify({ spellCheck: "yes" }));
    expect(loadPrefs().spellCheck).toBe(false);
  });

  it("defaults motion to following the system setting", () => {
    expect(loadPrefs().motion).toBe("system");
  });

  it("migrates the legacy reduceMotion boolean to the motion setting", () => {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify({ reduceMotion: true }));
    expect(loadPrefs().motion).toBe("reduce");
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify({ reduceMotion: false }));
    expect(loadPrefs().motion).toBe("system");
  });

  it("ignores an unknown motion value", () => {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify({ motion: "wild" }));
    expect(loadPrefs().motion).toBe("system");
  });

  it("merges partial saves without dropping earlier keys", () => {
    savePrefs({ fontSize: 18 });
    savePrefs({ viewMode: "preview" });
    const prefs = loadPrefs();
    expect(prefs.fontSize).toBe(18);
    expect(prefs.viewMode).toBe("preview");
  });

  it("falls back to defaults on corrupted storage", () => {
    localStorage.setItem(PREFS_STORAGE_KEY, "{not json");
    expect(loadPrefs()).toEqual(DEFAULT_PREFS);
  });

  it("clamps out-of-range numeric values", () => {
    savePrefs({ fontSize: 99, leftWidth: 10, rightWidth: 9999, splitPct: 5 });
    const prefs = loadPrefs();
    expect(prefs.fontSize).toBe(20);
    expect(prefs.leftWidth).toBe(200);
    expect(prefs.rightWidth).toBe(400);
    expect(prefs.splitPct).toBe(25);
  });

  it("ignores invalid enum values", () => {
    localStorage.setItem(
      PREFS_STORAGE_KEY,
      JSON.stringify({ viewMode: "banana", rightTab: 42 }),
    );
    const prefs = loadPrefs();
    expect(prefs.viewMode).toBe(DEFAULT_PREFS.viewMode);
    expect(prefs.rightTab).toBe(DEFAULT_PREFS.rightTab);
  });
});

describe("periodic note templates (#240)", () => {
  it("default to the built-in weekly and monthly templates and keep custom ones", () => {
    localStorage.clear();
    const prefs = loadPrefs();
    expect(prefs.weeklyTemplate).toContain("{{title}}");
    expect(prefs.monthlyTemplate).toContain("#monthly");
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify({ weeklyTemplate: "# Week {{title}}", monthlyTemplate: "   " }));
    const loaded = loadPrefs();
    expect(loaded.weeklyTemplate).toBe("# Week {{title}}");
    expect(loaded.monthlyTemplate).toContain("#monthly");
  });
});

describe("appearance (#617, #618)", () => {
  it("keeps a known accent and line spacing, and falls back on anything else", () => {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify({ accent: "teal", lineSpacing: "relaxed" }));
    expect(loadPrefs()).toMatchObject({ accent: "teal", lineSpacing: "relaxed" });
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify({ accent: "url(x)", lineSpacing: 3 }));
    expect(loadPrefs()).toMatchObject({ accent: "mauve", lineSpacing: "normal" });
  });
});
