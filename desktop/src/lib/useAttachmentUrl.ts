import { useEffect, useRef, useState } from "react";
import type { Attachment } from "./api";
import { isInlineImageType } from "./api";
import { attachmentObjectUrl } from "./attachmentClient";

/**
 * An attached image's bytes as an object URL, loaded with authentication (and
 * decrypted on the device in e2ee vaults) and revoked when no longer shown.
 * Null while loading, and for anything that is not a raster image.
 */
export function useAttachmentUrl(attachment: Attachment | undefined): { url: string | null; failed: boolean } {
  const [state, setState] = useState<{ id?: string; url: string | null; failed: boolean }>({ url: null, failed: false });
  const latest = useRef(attachment);
  latest.current = attachment;
  // By id: the list is re-read after every upload, and its entries are new
  // objects each time; the image on screen must not load again for that.
  const id = attachment && isInlineImageType(attachment.mime_type) ? attachment.id : undefined;
  useEffect(() => {
    if (!id || !latest.current) return;
    let objectUrl: string | null = null;
    let cancelled = false;
    attachmentObjectUrl(latest.current)
      .then((url) => {
        if (cancelled) return URL.revokeObjectURL(url);
        objectUrl = url;
        setState({ id, url, failed: false });
      })
      .catch(() => !cancelled && setState({ id, url: null, failed: true }));
    return () => {
      cancelled = true;
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [id]);
  return state.id === id ? state : { url: null, failed: false };
}
