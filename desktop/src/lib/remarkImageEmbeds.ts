/**
 * Turns Obsidian-style `![[filename]]` embeds into mdast image nodes with an
 * `attachment://filename` url (#153). Runs BEFORE remarkWikilinks so the inner
 * `[[filename]]` isn't consumed as a wikilink. A custom `img` renderer resolves
 * the url to the actual attachment for the current note.
 */

import { parseEmbed } from "./imageEmbed";

const EMBED_RE = /!\[\[([^[\]|#]+?)(?:\|([^\]]+?))?\]\]/g;

interface ImageNode {
  type: "image";
  url: string;
  alt: string;
  title: null;
  /** Reach the image component as data-* props: the width, and where the embed stands in the note. */
  data?: { hProperties: Record<string, string | number> };
}
interface TextNode {
  type: "text";
  value: string;
}
type MdastNode = {
  type: string;
  value?: string;
  children?: MdastNode[];
  position?: { start: { offset?: number } };
};

/**
 * Splits a text value into text/image nodes around `![[...]]` embeds. With the
 * note's `source` and the offset the text starts at, each image also knows its
 * own place, so the reading pane can change that embed and no other (#628).
 */
export function expandEmbeds(value: string, source = "", from?: number): Array<ImageNode | TextNode> {
  const out: Array<ImageNode | TextNode> = [];
  let last = 0;
  let cursor = from;
  EMBED_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = EMBED_RE.exec(value)) !== null) {
    if (m.index > last) out.push({ type: "text", value: value.slice(last, m.index) });
    const name = m[1].trim();
    const { caption, width } = parseEmbed(name, m[2] ?? "");
    const props: Record<string, string | number> = {};
    if (caption) props.dataCaption = caption;
    if (width !== null) props.dataWidth = width;
    const at = cursor === undefined ? -1 : source.indexOf(m[0], cursor);
    if (at >= 0) {
      props.dataOffset = at;
      props.dataRaw = m[0];
      cursor = at + m[0].length;
    }
    out.push({
      type: "image",
      url: `attachment://${encodeURIComponent(name)}`,
      alt: caption || name,
      title: null,
      ...(Object.keys(props).length > 0 ? { data: { hProperties: props } } : {}),
    });
    last = m.index + m[0].length;
  }
  if (last < value.length) out.push({ type: "text", value: value.slice(last) });
  return out;
}

function walk(node: MdastNode, source: string): void {
  if (!node.children) return;
  const next: MdastNode[] = [];
  for (const child of node.children) {
    if (child.type === "text" && typeof child.value === "string" && EMBED_RE.test(child.value)) {
      // A loop, not push(...): a spread overflows the call stack on huge text (#376).
      for (const n of expandEmbeds(child.value, source, child.position?.start.offset) as MdastNode[]) next.push(n);
    } else {
      walk(child, source);
      next.push(child);
    }
  }
  node.children = next;
}

export function remarkImageEmbeds() {
  return (tree: MdastNode, file?: unknown) => walk(tree, file ? String(file) : "");
}
