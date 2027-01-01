import { useRef, useState, type ReactNode } from "react";
import { startDownload } from "../../lib/export";
import { isInlineImageType } from "../../lib/api";
import { attachmentObjectUrl } from "../../lib/attachmentClient";
import { useAttachmentUrl } from "../../lib/useAttachmentUrl";
import { MIN_IMAGE_WIDTH } from "../../lib/imageEmbed";
import type { Attachment } from "../../lib/api";

interface AttachmentImageProps {
  /** Filename referenced by an `![[filename]]` embed. */
  name: string;
  alt: string;
  /** The current note's attachments, used to resolve the filename to an id. */
  list: Attachment[];
  caption?: string;
  /** Width in pixels from the embed; null = as large as it fits. */
  width?: number | null;
  /** Opens the image in the viewer. */
  onOpen?: (img: HTMLImageElement) => void;
  /** Write the change into the note; absent while the note can't be edited. */
  onChange?: (change: { width?: number | null; caption?: string }) => void;
  onUseAsCover?: () => void;
}

/**
 * Renders an `![[image]]` embed (#153): resolves the filename to one of the
 * note's attachments and loads its bytes with authentication as an object URL
 * (an <img src> can't send the bearer token itself). Only raster images are
 * shown inline; anything else (an SVG, a PDF, opaque bytes) or an image that
 * fails to decode is shown as a download link instead of a broken image.
 *
 * With onChange it can be resized by its edge and captioned (#628). Everything
 * is a span: an embed sits inside a paragraph, which can't hold block elements.
 */
export function AttachmentImage({
  name,
  alt,
  list,
  caption = "",
  width = null,
  onOpen,
  onChange,
  onUseAsCover,
}: AttachmentImageProps) {
  const match = list.find((a) => a.filename === name);
  const inline = !!match && isInlineImageType(match.mime_type);
  const { url, failed } = useAttachmentUrl(match);
  const [undecodable, setUndecodable] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [dragWidth, setDragWidth] = useState<number | null>(null);
  const [captioning, setCaptioning] = useState(false);
  const figureRef = useRef<HTMLSpanElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const drag = useRef<{ x: number; start: number } | null>(null);

  if (!match || failed) {
    return <span className="attachment-missing">📎 {name}</span>;
  }
  if (!inline || undecodable) {
    return <AttachmentFileLink attachment={match} />;
  }

  const room = () => figureRef.current?.parentElement?.clientWidth || 2000;
  const fit = (w: number) => Math.round(Math.min(room(), Math.max(MIN_IMAGE_WIDTH, w)));
  const shown = () => imgRef.current?.getBoundingClientRect().width ?? MIN_IMAGE_WIDTH;
  const commitWidth = (w: number) => {
    // All the way out means "as large as it fits", also in a wider window.
    const full = w >= room() - 2 && (imgRef.current?.naturalWidth ?? 0) >= w;
    onChange?.({ width: full ? null : w });
  };
  const size = dragWidth ?? width;

  return (
    <span
      ref={figureRef}
      className={`image-figure${loaded ? " image-figure--loaded" : ""}${dragWidth !== null ? " image-figure--resizing" : ""}`}
      style={size !== null ? { width: size } : undefined}
    >
      <span className="image-frame">
        {!loaded && <span className="image-placeholder skeleton" role="status" aria-label={`Loading ${name}`} />}
        {url && (
          <img
            ref={imgRef}
            className="attachment-image"
            src={url}
            alt={alt || name}
            data-caption={caption}
            draggable={false}
            onLoad={() => setLoaded(true)}
            onError={() => setUndecodable(true)}
            {...(onOpen
              ? {
                  tabIndex: 0,
                  role: "button",
                  "aria-label": `Open ${alt || name} full size`,
                  onClick: (e: React.MouseEvent<HTMLImageElement>) => onOpen(e.currentTarget),
                  onKeyDown: (e: React.KeyboardEvent<HTMLImageElement>) => {
                    if (e.key !== "Enter" && e.key !== " ") return;
                    e.preventDefault();
                    onOpen(e.currentTarget);
                  },
                }
              : null)}
          />
        )}
        {loaded && onChange && (
          <>
            <span className="image-tools">
              <button type="button" onClick={() => setCaptioning(true)}>
                {caption ? "Edit caption" : "Add caption"}
              </button>
              {onUseAsCover && (
                <button type="button" onClick={onUseAsCover}>
                  Use as cover
                </button>
              )}
            </span>
            <span
              className="image-resize"
              role="slider"
              tabIndex={0}
              aria-label={`Width of ${alt || name}`}
              aria-valuemin={MIN_IMAGE_WIDTH}
              aria-valuemax={2000}
              aria-valuenow={size ?? 2000}
              aria-valuetext={size !== null ? `${size} pixels` : "Full width"}
              title="Drag to resize, double-click for full size"
              onPointerDown={(e) => {
                e.preventDefault();
                e.currentTarget.setPointerCapture?.(e.pointerId);
                drag.current = { x: e.clientX, start: shown() };
              }}
              onPointerMove={(e) => {
                if (drag.current) setDragWidth(fit(drag.current.start + e.clientX - drag.current.x));
              }}
              onPointerUp={() => {
                // A click without movement is no resize.
                if (drag.current && dragWidth !== null) commitWidth(dragWidth);
                drag.current = null;
                setDragWidth(null);
              }}
              onPointerCancel={() => {
                drag.current = null;
                setDragWidth(null);
              }}
              onDoubleClick={() => onChange({ width: null })}
              onKeyDown={(e) => {
                const step = { ArrowRight: 20, ArrowUp: 20, ArrowLeft: -20, ArrowDown: -20 }[e.key];
                if (!step) return;
                e.preventDefault();
                e.stopPropagation();
                commitWidth(fit(shown() + step));
              }}
            />
            {dragWidth !== null && <span className="image-size">{dragWidth} px</span>}
          </>
        )}
      </span>
      {captioning ? (
        <input
          className="image-caption-input"
          aria-label={`Caption for ${name}`}
          placeholder="Describe this image"
          defaultValue={caption}
          autoFocus
          onKeyDown={(e) => {
            e.stopPropagation();
            if (e.key === "Enter") e.currentTarget.blur();
            if (e.key === "Escape") {
              e.currentTarget.value = caption;
              e.currentTarget.blur();
            }
          }}
          onBlur={(e) => {
            setCaptioning(false);
            const text = e.currentTarget.value.trim();
            if (text !== caption) onChange?.({ caption: text });
          }}
        />
      ) : (
        caption && <span className="image-caption">{caption}</span>
      )}
    </span>
  );
}

/**
 * A non-image attachment: clicking downloads it. The blob comes from
 * attachments.objectUrl, so it is typed application/octet-stream and can only
 * ever be saved, never rendered as a document. Also what a `[[file.pdf]]`
 * link to one of the note's files renders as (#566); `children` is its label.
 */
export function AttachmentFileLink({ attachment, children }: { attachment: Attachment; children?: ReactNode }) {
  const [busy, setBusy] = useState(false);

  const download = async () => {
    setBusy(true);
    try {
      const url = await attachmentObjectUrl(attachment);
      startDownload(url, attachment.filename);
    } catch {
      /* leave the link in place so the user can retry */
    } finally {
      setBusy(false);
    }
  };

  return (
    <button
      type="button"
      className="attachment-file"
      onClick={download}
      disabled={busy}
      title={`Download ${attachment.filename}`}
    >
      <span aria-hidden="true">📎</span> {children ?? attachment.filename}
    </button>
  );
}
