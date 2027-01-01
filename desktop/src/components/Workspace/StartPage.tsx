import { useMemo } from "react";
import type { Note } from "../../lib/types";
import { firstLine, greeting, notesToContinue } from "../../lib/startPage";
import { relativeTimeLabel } from "../../lib/stats";
import type { VaultLike } from "../../lib/vaultKeys";
import { coverOf } from "../../lib/noteCover";
import { NoteCover } from "../NoteCover";
import { Logo } from "../Logo";
import "./StartPage.css";

interface StartPageProps {
  vaultName: string;
  /** The open vault, to load cover photos from (#629). */
  vault?: VaultLike;
  notes: Note[];
  /** Recently opened note ids, most recent first. */
  recentIds: string[];
  loading: boolean;
  onOpenNote: (id: string) => void;
  onSearch: () => void;
  onCreateNote: () => void;
  onOpenDaily: () => void;
}

/** What the workspace shows while no note is open (#619): pick up where you left off, or start. */
export function StartPage({
  vaultName,
  vault,
  notes,
  recentIds,
  loading,
  onOpenNote,
  onSearch,
  onCreateNote,
  onOpenDaily,
}: StartPageProps) {
  const cards = useMemo(() => notesToContinue(notes, recentIds), [notes, recentIds]);
  const actions = [
    { label: "Search everything", keys: "Ctrl+P", run: onSearch },
    { label: "Create a note", keys: "Ctrl+N", run: onCreateNote },
    { label: "Open today’s daily note", keys: "Ctrl+D", run: onOpenDaily },
  ];
  // The light on a card follows the pointer; CSS reads the position.
  const light = (e: React.PointerEvent<HTMLElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - box.top}px`);
  };

  return (
    <div className="start-page">
      <div className="start-page-inner">
        <header className="start-page-head">
          <Logo size={44} variant="animated" />
          <div>
            <h1 className="start-page-title">{greeting(new Date())}</h1>
            <p className="start-page-sub">
              {loading
                ? `Opening ${vaultName}`
                : `${notes.length} note${notes.length === 1 ? "" : "s"} in ${vaultName}`}
            </p>
          </div>
        </header>

        {!loading && cards.length > 0 && (
          <section aria-label="Continue">
            <h2 className="start-page-label">Continue</h2>
            <div className="start-cards">
              {cards.map((note) => {
                const cover = coverOf(note.content);
                return (
                  <button key={note.id} className="start-card" onPointerMove={light} onClick={() => onOpenNote(note.id)}>
                    {cover && vault && <NoteCover noteId={note.id} name={cover} vault={vault} />}
                    <span className="start-card-title">{note.title || "Untitled"}</span>
                    <span className="start-card-text">{firstLine(note.content) || "No text yet"}</span>
                    <span className="start-card-meta">
                      <span className="start-card-folder">{note.path || "Vault root"}</span>
                      <span>{relativeTimeLabel(new Date(note.updated_at))}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        <section aria-label="Start">
          <h2 className="start-page-label">Start</h2>
          <div className="start-actions">
            {actions.map((a) => (
              <button key={a.label} className="start-action" onClick={a.run}>
                <span>{a.label}</span>
                <kbd className="workspace-empty-kbd">{a.keys}</kbd>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
