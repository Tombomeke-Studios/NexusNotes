/**
 * `![[name|caption|width]]` image embeds, as Obsidian writes them (#628): the
 * part after the last bar is the width in pixels when it is a number (also
 * `400x300`; the height is ignored, images keep their shape).
 */
export interface ImageEmbed {
  name: string;
  caption: string;
  width: number | null;
}

export const MIN_IMAGE_WIDTH = 80;

export function parseEmbed(name: string, rest: string): ImageEmbed {
  const parts = rest ? rest.split("|").map((p) => p.trim()) : [];
  const size = /^(\d{1,5})(?:x\d{1,5})?$/.exec(parts[parts.length - 1] ?? "");
  if (size) parts.pop();
  return { name: name.trim(), caption: parts.join(" ").trim(), width: size ? Number(size[1]) : null };
}

export function formatEmbed({ name, caption, width }: ImageEmbed): string {
  // Bars and brackets would end the caption early.
  const text = caption.replace(/[[\]|\n]/g, " ").replace(/\s+/g, " ").trim();
  // A caption that is only a number would be read back as a width.
  const safe = /^\d+(x\d+)?$/.test(text) && width === null ? `${text}.` : text;
  return `![[${[name, ...(safe ? [safe] : []), ...(width !== null ? [String(Math.round(width))] : [])].join("|")}]]`;
}

/** Where an embed stands in the note's text, and its exact text there. */
export interface EmbedPlace {
  offset: number;
  raw: string;
}

/** Rewrites one embed; null when the text at that place has changed since it was rendered. */
export function replaceEmbed(content: string, place: EmbedPlace, next: string): string | null {
  const end = place.offset + place.raw.length;
  if (content.slice(place.offset, end) !== place.raw) return null;
  return content.slice(0, place.offset) + next + content.slice(end);
}
