import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "framer-motion";
import { OverlayMotion } from "../motion/OverlayMotion";
import { overlayMotion, spring } from "../../lib/motion-tokens";
import { clampView, fitImage, FITTED, zoomAt, type View } from "../../lib/imageZoom";

export interface ViewerImage {
  src: string;
  alt: string;
  caption: string;
  /** Where the thumbnail is on screen, and the image's own size. */
  rect: { left: number; top: number; width: number; height: number };
  natural: { width: number; height: number };
}

const screenSize = () => ({ width: window.innerWidth, height: window.innerHeight });
/** What is left for the image: the button bar and the caption stay clear of it. */
const roomFor = (s: { width: number; height: number }, caption: string) => ({
  width: s.width - 120,
  height: s.height - (caption ? 200 : 150),
});

/**
 * Full-size image viewer (#627): the image grows out of its place in the note.
 * Wheel, buttons and + / - zoom, dragging pans, arrows go to the other images.
 * Render it under AnimatePresence with a key.
 */
export function ImageViewer({ images, start, onClose }: { images: ViewerImage[]; start: number; onClose: () => void }) {
  const [index, setIndex] = useState(start);
  const [view, setView] = useState<View>(FITTED);
  const [dragging, setDragging] = useState(false);
  const [screen, setScreen] = useState(screenSize);
  const drag = useRef<{ x: number; y: number; from: View; moved: boolean } | null>(null);
  const image = images[index];
  const fitted = fitImage(image.natural, roomFor(screen, image.caption));

  useEffect(() => {
    const onResize = () => {
      setScreen(screenSize());
      setView(FITTED);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const go = (step: number) => {
    if (images.length < 2) return;
    setIndex((i) => (i + step + images.length) % images.length);
    setView(FITTED);
  };
  const zoom = (factor: number, point = { x: 0, y: 0 }) => setView((v) => zoomAt(v, factor, point, fitted, screen));
  const fromCentre = (e: { clientX: number; clientY: number }) => ({
    x: e.clientX - screen.width / 2,
    y: e.clientY - screen.height / 2,
  });

  const onKeyDown = (e: React.KeyboardEvent) => {
    // The workspace's own shortcuts stay out of it while the viewer is open.
    e.stopPropagation();
    const action = {
      Escape: onClose,
      ArrowRight: () => go(1),
      ArrowLeft: () => go(-1),
      "+": () => zoom(1.4),
      "=": () => zoom(1.4),
      "-": () => zoom(1 / 1.4),
      "0": () => setView(FITTED),
    }[e.key];
    if (!action) return;
    e.preventDefault();
    action();
  };

  // The thumbnail's place, seen from where the fitted image will be.
  const origin = {
    x: image.rect.left + image.rect.width / 2 - screen.width / 2,
    y: image.rect.top + image.rect.height / 2 - screen.height / 2,
    scale: image.rect.width / (fitted.width || 1),
    opacity: 0.4,
  };

  return createPortal(
    <OverlayMotion
      preset="dialog"
      {...overlayMotion.backdrop}
      className="image-viewer"
      aria-label={image.alt}
      onKeyDown={onKeyDown}
      onContextMenu={(e) => e.stopPropagation()}
      onWheel={(e) => zoom(Math.exp(-e.deltaY * 0.0016), fromCentre(e))}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <motion.div
        key={index}
        className="image-viewer-stage"
        initial={index === start ? origin : { opacity: 0, scale: 0.97 }}
        animate={{ x: 0, y: 0, scale: 1, opacity: 1 }}
        exit={index === start ? { ...origin, opacity: 0 } : { opacity: 0, scale: 0.97 }}
        transition={spring.smooth}
      >
        <img
          src={image.src}
          alt={image.alt}
          draggable={false}
          className={`image-viewer-image${view.scale > 1 ? " image-viewer-image--zoomed" : ""}${dragging ? " image-viewer-image--dragging" : ""}`}
          style={{
            width: fitted.width,
            height: fitted.height,
            transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
          }}
          onPointerDown={(e) => {
            e.preventDefault();
            e.currentTarget.setPointerCapture?.(e.pointerId);
            drag.current = { x: e.clientX, y: e.clientY, from: view, moved: false };
          }}
          onPointerMove={(e) => {
            const d = drag.current;
            if (!d) return;
            if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 3) {
              d.moved = true;
              setDragging(true);
            }
            if (d.moved) {
              setView(clampView({ ...d.from, x: d.from.x + e.clientX - d.x, y: d.from.y + e.clientY - d.y }, fitted, screen));
            }
          }}
          onPointerUp={(e) => {
            const clicked = drag.current && !drag.current.moved;
            drag.current = null;
            setDragging(false);
            if (clicked) setView(view.scale > 1 ? FITTED : zoomAt(view, 2.5, fromCentre(e), fitted, screen));
          }}
          onPointerCancel={() => {
            drag.current = null;
            setDragging(false);
          }}
        />
      </motion.div>
      {image.caption && view.scale === 1 && <p className="image-viewer-caption">{image.caption}</p>}
      <div className="image-viewer-bar">
        {images.length > 1 && (
          <>
            <button onClick={() => go(-1)} aria-label="Previous image">‹</button>
            <span className="image-viewer-count">{index + 1} / {images.length}</span>
            <button onClick={() => go(1)} aria-label="Next image">›</button>
            <span className="image-viewer-sep" />
          </>
        )}
        <button onClick={() => zoom(1 / 1.4)} disabled={view.scale <= 1} aria-label="Zoom out">−</button>
        <button className="image-viewer-level" onClick={() => setView(FITTED)} aria-label="Fit to the window">
          {Math.round(view.scale * 100)}%
        </button>
        <button onClick={() => zoom(1.4)} aria-label="Zoom in">+</button>
      </div>
      <button className="image-viewer-close" onClick={onClose} aria-label="Close image">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path d="M3 3l8 8M11 3l-8 8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
    </OverlayMotion>,
    document.body,
  );
}
