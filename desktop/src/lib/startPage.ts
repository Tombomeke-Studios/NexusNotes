import type { Note } from "./types";
import { stripFrontmatter } from "./export";

export function greeting(now: Date): string {
  const h = now.getHours();
  if (h < 5) return "Good night";
  if (h < 12) return "Good morning";
  if (h < 18) return "Good afternoon";
  return "Good evening";
}

/** The first line of prose in a note, without its Markdown marks. */
export function firstLine(content: string, max = 140): string {
  let fenced = false;
  for (const raw of stripFrontmatter(content).split("\n")) {
    if (/^\s*(```|~~~)/.test(raw)) {
      fenced = !fenced;
      continue;
    }
    if (fenced || /^\s*(#{1,6}\s|\||[-*_]{3,}\s*$|!\[)/.test(raw)) continue;
    const text = raw
      .replace(/^\s*>?\s*(\[!\w+\][+-]?)?\s*/, "")
      .replace(/^([-*+]|\d+\.)\s+(\[[ xX]\]\s+)?/, "")
      .replace(/!?\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, (_m, target: string, alias?: string) => alias ?? target)
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .replace(/(\*\*|__|~~|==|`)/g, "")
      .trim();
    if (!text || /^(#[\p{L}\p{N}/_-]+\s*)+$/u.test(text)) continue;
    return text.length > max ? `${text.slice(0, max).trimEnd()}…` : text;
  }
  return "";
}

/** Notes to offer first: the ones opened last on this device, then the latest edited. */
export function notesToContinue(notes: Note[], recentIds: string[], count = 3): Note[] {
  const byId = new Map(notes.map((n) => [n.id, n]));
  const recent = recentIds.map((id) => byId.get(id)).filter((n): n is Note => n !== undefined);
  const taken = new Set(recent.map((n) => n.id));
  const rest = notes
    .filter((n) => !taken.has(n.id))
    .sort((a, b) => Date.parse(b.updated_at) - Date.parse(a.updated_at));
  return [...recent, ...rest].slice(0, count);
}
