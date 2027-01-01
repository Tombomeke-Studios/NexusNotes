import { useEffect, useState } from "react";
import type { Attachment } from "../lib/api";
import type { VaultLike } from "../lib/vaultKeys";
import { listAttachments } from "../lib/attachmentClient";
import { useAttachmentUrl } from "../lib/useAttachmentUrl";
import "./NoteCover.css";

/** A note's cover photo (#629), given the note's attachments. Decorative: the title names the note. */
export function CoverImage({ name, list }: { name: string; list: Attachment[] }) {
  const { url } = useAttachmentUrl(list.find((a) => a.filename === name));
  const [loaded, setLoaded] = useState(false);
  return (
    <span className={`note-cover-photo${loaded ? " note-cover-photo--loaded" : ""}`}>
      {!loaded && <span className="note-cover-wait skeleton" />}
      {url && <img src={url} alt="" draggable={false} onLoad={() => setLoaded(true)} />}
    </span>
  );
}

/** The same for a note that is not open: looks its attachments up first. Shows nothing when the image is gone. */
export function NoteCover({ noteId, name, vault }: { noteId: string; name: string; vault: VaultLike }) {
  const [list, setList] = useState<Attachment[] | null>(null);
  useEffect(() => {
    let active = true;
    listAttachments(noteId, vault)
      .then((l) => active && setList(l))
      .catch(() => active && setList([]));
    return () => {
      active = false;
    };
  }, [noteId, vault]);
  if (list && !list.some((a) => a.filename === name)) return null;
  return <CoverImage name={name} list={list ?? []} />;
}
