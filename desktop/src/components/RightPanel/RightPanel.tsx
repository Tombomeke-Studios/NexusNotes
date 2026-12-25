import { Tip } from "../Tip";
import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { useActiveHeading } from "../../lib/activeHeading";
import { spring } from "../../lib/motion-tokens";
import type { Note } from "../../lib/types";
import type { RightTab } from "../../lib/prefs";
import { parseOutline } from "../../lib/outline";
import { buildBacklinkCards } from "../../lib/backlinks";
import { extractTags } from "../../lib/tags";
import { wordCount, readingTimeMinutes } from "../../lib/stats";
import { buildGraphData, localGraph } from "../../lib/wikilinks";
import { GraphView } from "../Graph";
import { AttachmentsTab } from "./AttachmentsTab";
import type { VaultLike } from "../../lib/vaultKeys";
import "./RightPanel.css";

interface RightPanelProps {
  note: Note | null;
  content: string;
  notes: Note[];
  tab: RightTab;
  onTabChange: (tab: RightTab) => void;
  onNavigateToNote: (noteId: string) => void;
  /** Creates a note from a ghost node in the local graph (#147). */
  onCreateNote?: (title: string) => void;
  onTagClick: (tag: string) => void;
  /** The open note's vault, for its attachments (#238); null while unknown. */
  vault?: VaultLike | null;
  /** Owners and editors may upload and delete attachments. */
  canWrite?: boolean;
  /** Opens the full graph view (#267). */
  onOpenGraph?: () => void;
}

const TABS: RightTab[] = ["outline", "links", "graph", "files", "info"];
const TAB_LABELS: Record<RightTab, string> = {
  outline: "Outline",
  links: "Links",
  graph: "Graph",
  files: "Files",
  info: "Info",
};

function formatDate(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "—" : d.toLocaleDateString();
}

/**
 * Scrolls the markdown preview pane to the index-th heading. DOM-based so
 * the panel stays decoupled from the editor component tree.
 */
function scrollPreviewToHeading(index: number) {
  const preview = document.querySelector(".editor-preview");
  if (!preview) return;
  const el = preview.querySelectorAll("h1, h2, h3, h4")[index];
  if (!el) return;
  // No explicit behavior: the preview's CSS scroll-behavior makes it smooth,
  // or instant under reduced motion (#426).
  preview.scrollTo({
    top:
      preview.scrollTop +
      (el.getBoundingClientRect().top - preview.getBoundingClientRect().top) -
      14,
  });
}

export function RightPanel({
  note,
  content,
  notes,
  tab,
  onTabChange,
  onNavigateToNote,
  onCreateNote,
  onTagClick,
  vault = null,
  canWrite = false,
  onOpenGraph,
}: RightPanelProps) {
  const [depth, setDepth] = useState(1);
  const outline = useMemo(() => (note ? parseOutline(content) : []), [note, content]);
  const activeHeading = useActiveHeading(tab === "outline" && note !== null, `${note?.id} ${content}`);
  // Local graph (#144): the active note's neighbourhood, computed from the
  // LIVE editor content so it follows wiki-link edits before they are saved.
  const localData = useMemo(() => {
    if (!note || tab !== "graph") return null;
    const live = notes.map((n) => (n.id === note.id ? { ...n, content } : n));
    return localGraph(buildGraphData(live), note.id, depth);
  }, [note, notes, content, depth, tab]);
  const backlinks = useMemo(
    () => (note ? buildBacklinkCards(notes, note) : []),
    [notes, note],
  );
  const tags = useMemo(() => (note ? extractTags(content) : []), [note, content]);
  const words = wordCount(content);

  return (
    <div className="right-panel">
      <div className="right-panel-tabs">
        {TABS.map((t) => (
          <button
            key={t}
            className={`right-panel-tab${tab === t ? " right-panel-tab--active" : ""}`}
            onClick={() => onTabChange(t)}
          >
            {TAB_LABELS[t]}
          </button>
        ))}
        <span
          className="right-panel-indicator"
          style={{ left: `${TABS.indexOf(tab) * (100 / TABS.length)}%`, width: `${100 / TABS.length}%` }}
        />
      </div>

      {tab === "outline" && (
        <div className="right-panel-body right-panel-body--outline">
          {outline.length === 0 && (
            <div className="right-panel-empty">{note ? "No headings in this note" : "Open a note to see its outline"}</div>
          )}
          {outline.length > 0 && (
            <div className="outline-list">
              {outline.map((h) => {
                const active = h.index === activeHeading;
                return (
                  <button
                    key={h.index}
                    className={`outline-item${h.level === 1 ? " outline-item--top" : ""}${active ? " outline-item--active" : ""}`}
                    style={{ paddingLeft: 12 + (h.level - 1) * 14 }}
                    aria-current={active ? "location" : undefined}
                    onClick={() => scrollPreviewToHeading(h.index)}
                  >
                    {active && (
                      <motion.span layoutId="outline-marker" className="outline-marker" transition={spring.snappy} />
                    )}
                    <span className="outline-item-text">{h.text}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {tab === "links" && (
        <div className="right-panel-body right-panel-body--links">
          <Tip id="backlinks" className="right-panel-tip">
            Notes that link here with <code>[[{note?.title || "this note"}]]</code> show up below, with the line
            that mentions it.
          </Tip>
          <div className="right-panel-label">
            {backlinks.length} linked mention{backlinks.length === 1 ? "" : "s"}
          </div>
          {backlinks.length === 0 && (
            <div className="right-panel-empty right-panel-empty--left">
              Nothing links to this note yet.
            </div>
          )}
          <div className="backlink-cards">
            {backlinks.map((bl) => (
              <button key={bl.noteId} className="backlink-card" onClick={() => onNavigateToNote(bl.noteId)}>
                <span className="backlink-card-title">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M7 2H10V5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M10 2L5.5 6.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
                    <path d="M5 3H2v7h7V7" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {bl.title}
                </span>
                <span className="backlink-card-context">
                  {bl.pre}
                  <span className="backlink-card-match">{bl.match}</span>
                  {bl.post}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {tab === "graph" && (
        <div className="right-panel-body right-panel-body--graph">
          {!note || !localData ? (
            <div className="right-panel-empty">Open a note to see its local graph</div>
          ) : (
            <>
              <div className="local-graph-head">
                <span className="right-panel-label">
                  {localData.nodes.length - 1} neighbour{localData.nodes.length === 2 ? "" : "s"}
                </span>
                <label className="local-graph-depth">
                  <span>{depth} hop{depth === 1 ? "" : "s"}</span>
                  <input
                    type="range"
                    min={1}
                    max={4}
                    step={1}
                    value={depth}
                    onChange={(e) => setDepth(Number(e.target.value))}
                  />
                </label>
                {onOpenGraph && (
                  <button className="local-graph-open" onClick={onOpenGraph} title="Open the full graph (Ctrl+G)">
                    Full graph
                  </button>
                )}
              </div>
              <div className="local-graph-canvas">
                <GraphView
                  compact
                  data={localData}
                  activeNoteId={note.id}
                  onSelectNote={onNavigateToNote}
                  onCreateNote={onCreateNote}
                />
              </div>
            </>
          )}
        </div>
      )}

      {tab === "files" &&
        (note && vault ? (
          <AttachmentsTab key={note.id} noteId={note.id} vault={vault} canWrite={canWrite} />
        ) : (
          <div className="right-panel-body">
            <div className="right-panel-empty">Open a note to see its files.</div>
          </div>
        ))}

      {tab === "info" && (
        <div className="right-panel-body right-panel-body--info">
          <div className="info-table">
            <div className="info-row">
              <span>Folder</span>
              <span>{note ? note.path || "Vault root" : "—"}</span>
            </div>
            <div className="info-row">
              <span>Created</span>
              <span>{formatDate(note?.created_at ?? "")}</span>
            </div>
            <div className="info-row">
              <span>Modified</span>
              <span>{formatDate(note?.updated_at ?? "")}</span>
            </div>
            <div className="info-row">
              <span>Words</span>
              <span>{words}</span>
            </div>
            <div className="info-row">
              <span>Characters</span>
              <span>{content.length}</span>
            </div>
            <div className="info-row">
              <span>Reading time</span>
              <span>{readingTimeMinutes(words)} min</span>
            </div>
          </div>
          <div className="right-panel-label right-panel-label--spaced">Tags</div>
          {tags.length === 0 && (
            <div className="right-panel-empty right-panel-empty--left">No tags in this note.</div>
          )}
          <div className="info-tags">
            {tags.map((t) => (
              <button key={t} className="info-tag" onClick={() => onTagClick(t)}>
                #{t}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
