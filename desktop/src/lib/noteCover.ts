/**
 * A note's cover photo (#629), kept in its front matter as an Obsidian-style
 * link (`cover: "[[beach.jpg]]"`) to one of the note's attachments. It is part
 * of the note's text, so it syncs, exports and encrypts with it.
 */
const BLOCK_RE = /^---\n([\s\S]*?)\n---(?=\n|$)/;
const COVER_LINE = /^cover:.*$/;

/** The front-matter block, when the note starts with one that holds properties. */
function block(content: string): { text: string; inner: string } | null {
  const m = BLOCK_RE.exec(content);
  if (!m) return null;
  // `---` is also a horizontal rule: text between two rules is not front matter.
  const properties = m[1].split("\n").every((l) => /^\s*$|^\s*#|^\s+\S|^- |^[\w-][\w .-]*:(\s|$)/.test(l));
  return properties ? { text: m[0], inner: m[1] } : null;
}

export function coverOf(content: string): string | null {
  if (!content.startsWith("---\n")) return null;
  const line = block(content)?.inner.split("\n").find((l) => COVER_LINE.test(l));
  if (!line) return null;
  const value = line.slice("cover:".length).trim().replace(/^(["'])(.*)\1$/, "$2");
  const name = value.replace(/^!?\[\[([^\]|]+)(?:\|[^\]]*)?\]\]$/, "$1").trim();
  return name || null;
}

/** Sets, replaces or (with null) removes the cover; other properties stay as they are. */
export function withCover(content: string, name: string | null): string {
  const line = name === null ? [] : [`cover: "[[${name}]]"`];
  const fm = block(content);
  if (!fm) return name === null ? content : `---\n${line[0]}\n---\n${content}`;
  const lines = fm.inner.split("\n");
  const at = lines.findIndex((l) => COVER_LINE.test(l));
  if (at >= 0) lines.splice(at, 1, ...line);
  else lines.push(...line);
  const rest = content.slice(fm.text.length);
  // Removing the only property removes the block it made.
  if (lines.every((l) => l.trim() === "")) return rest.replace(/^\n/, "");
  return `---\n${lines.join("\n")}\n---${rest}`;
}

/**
 * The note's text with its front matter blanked out, for the reading pane:
 * Markdown would show the block as a rule and a heading. Every character keeps
 * its place, so positions in the preview still point into the note.
 */
export function hideFrontmatter(content: string): string {
  if (!content.startsWith("---\n")) return content;
  const fm = block(content);
  return fm ? "\n".repeat(fm.text.length) + content.slice(fm.text.length) : content;
}
