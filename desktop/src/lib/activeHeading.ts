import { useEffect, useState } from "react";
import { rafThrottle } from "./rafThrottle";

/** Headings the outline lists, in the order parseOutline counts them. */
const HEADINGS = "h1, h2, h3, h4";
/** A heading counts as reached a little before it touches the top edge. */
const LEAD = 72;

/**
 * Which heading is being read (#620): the last one at or above the reading
 * line. `tops` are distances from the top of the pane. At the end of the note
 * it is the last heading, which may never scroll up to the line.
 */
export function activeHeading(tops: number[], atEnd: boolean): number | null {
  if (tops.length === 0) return null;
  if (atEnd) return tops.length - 1;
  let active = 0;
  tops.forEach((top, i) => {
    if (top <= LEAD) active = i;
  });
  return active;
}

function measure(preview: Element): number | null {
  const paneTop = preview.getBoundingClientRect().top;
  const tops = Array.from(preview.querySelectorAll(HEADINGS), (h) => h.getBoundingClientRect().top - paneTop);
  const scrolls = preview.scrollHeight > preview.clientHeight + 4;
  const atEnd = scrolls && preview.scrollTop + preview.clientHeight >= preview.scrollHeight - 2;
  return activeHeading(tops, atEnd);
}

/**
 * Follows the preview's scroll position; null while there is no preview (Edit
 * mode). `revision` is whatever changes the headings: the note and its text.
 */
export function useActiveHeading(enabled: boolean, revision: string): number | null {
  const [active, setActive] = useState<number | null>(null);
  useEffect(() => {
    if (!enabled) return;
    const update = rafThrottle<null>(() => {
      const preview = document.querySelector(".editor-preview");
      setActive(preview ? measure(preview) : null);
    });
    // Capturing: scroll does not bubble, and the preview comes and goes with the view mode.
    const onScroll = (e: Event) => {
      if (e.target instanceof Element && e.target.classList.contains("editor-preview")) update.push(null);
    };
    document.addEventListener("scroll", onScroll, true);
    update.push(null);
    return () => {
      document.removeEventListener("scroll", onScroll, true);
      update.cancel();
    };
  }, [enabled, revision]);
  return enabled ? active : null;
}
