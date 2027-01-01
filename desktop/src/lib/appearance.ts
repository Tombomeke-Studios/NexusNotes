import { useLayoutEffect } from "react";

/**
 * Accent colours to choose from (#618). `color` is only the swatch in Settings;
 * the theme itself is the `[data-accent]` pair in index.css, which every accent
 * tint in the app is mixed from. appearance.test.ts keeps the two in step.
 */
export const ACCENTS = [
  { id: "mauve", label: "Mauve", color: "#cba6f7" },
  { id: "lavender", label: "Lavender", color: "#b4befe" },
  { id: "blue", label: "Blue", color: "#89b4fa" },
  { id: "teal", label: "Teal", color: "#94e2d5" },
  { id: "green", label: "Green", color: "#a6e3a1" },
  { id: "peach", label: "Peach", color: "#fab387" },
  { id: "pink", label: "Pink", color: "#f5c2e7" },
] as const;

export type AccentId = (typeof ACCENTS)[number]["id"];

/** Line spacing of the source and the preview (#617). */
export const LINE_SPACINGS = ["compact", "normal", "relaxed"] as const;
export type LineSpacing = (typeof LINE_SPACINGS)[number];

/** Puts the choices on <html>, so the sign-in screen and overlays follow too. */
export function useAppearance(accent: AccentId, lineSpacing: LineSpacing): void {
  useLayoutEffect(() => {
    document.documentElement.dataset.accent = accent;
    document.documentElement.dataset.leading = lineSpacing;
  }, [accent, lineSpacing]);
}
