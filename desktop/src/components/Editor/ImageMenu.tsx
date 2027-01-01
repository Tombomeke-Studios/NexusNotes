import { useEffect, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { OverlayMotion } from "../motion/OverlayMotion";

/** The image button in the note's title bar (#626, #629): insert images, set the cover. */
export function ImageMenu({
  hasCover,
  onPick,
  onRemoveCover,
}: {
  hasCover: boolean;
  /** Called with the chosen image files. */
  onPick: (target: "note" | "cover", files: File[]) => void;
  onRemoveCover: () => void;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const noteInput = useRef<HTMLInputElement>(null);
  const coverInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside, true);
    return () => document.removeEventListener("pointerdown", outside, true);
  }, [open]);

  const choose = (action: () => void) => {
    setOpen(false);
    action();
  };
  const picked = (target: "note" | "cover") => (e: React.ChangeEvent<HTMLInputElement>) => {
    // Copied first: clearing the input empties its FileList.
    const files = Array.from(e.target.files ?? []);
    e.target.value = "";
    if (files.length > 0) onPick(target, files);
  };

  return (
    <div
      ref={rootRef}
      className="image-menu"
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        e.stopPropagation();
        setOpen(false);
        buttonRef.current?.focus();
      }}
    >
      <button
        ref={buttonRef}
        className={`image-menu-button${open ? " image-menu-button--open" : ""}`}
        onClick={() => setOpen((v) => !v)}
        aria-label="Images"
        aria-expanded={open}
        title="Insert an image or set a cover"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect x="2" y="3" width="12" height="10" rx="2" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="5.6" cy="6.4" r="1.1" stroke="currentColor" strokeWidth="1.2" />
          <path d="M2.6 11.6l3.1-2.7 2 1.6 2.9-3 2.9 2.8" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <AnimatePresence>
        {open && (
          <OverlayMotion key="menu" preset="popover" className="image-menu-list">
            <button onClick={() => choose(() => noteInput.current?.click())}>Insert image…</button>
            <button onClick={() => choose(() => coverInput.current?.click())}>{hasCover ? "Change cover…" : "Add cover…"}</button>
            {hasCover && <button onClick={() => choose(onRemoveCover)}>Remove cover</button>}
          </OverlayMotion>
        )}
      </AnimatePresence>
      <input ref={noteInput} type="file" accept="image/*" multiple hidden onChange={picked("note")} data-testid="insert-image" />
      <input ref={coverInput} type="file" accept="image/*" hidden onChange={picked("cover")} data-testid="cover-image" />
    </div>
  );
}
