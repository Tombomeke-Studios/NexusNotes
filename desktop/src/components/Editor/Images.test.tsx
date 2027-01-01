import { beforeEach, describe, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { useState, type ComponentProps } from "react";
import { Editor } from "./Editor";
import { ImageViewer, type ViewerImage } from "./ImageViewer";
import type { Attachment } from "../../lib/api";
import type { Note } from "../../lib/types";

const list = vi.fn<(noteId: string) => Promise<Attachment[]>>();
const upload = vi.fn<(noteId: string, file: File) => Promise<Attachment>>();

vi.mock("../../lib/attachmentClient", () => ({
  listAttachments: (id: string) => list(id),
  uploadAttachment: (id: string, file: File) => upload(id, file),
  attachmentObjectUrl: async (a: Attachment) => `blob:app/${a.id}`,
  onAttachmentsChanged: () => () => {},
}));

const att = (noteId: string, filename: string): Attachment => ({
  id: `id-${filename}`, note_id: noteId, vault_id: "v1", filename, mime_type: "image/png", size_bytes: 1, created_at: "",
});
const note = (id: string, content: string) => ({ id, vault_id: "v1", title: id, path: "", content, checksum: "c" }) as Note;
const png = (name: string) => new File(["x"], name, { type: "image/png" });
const vault = { id: "v1", encryption: "none" } as unknown as NonNullable<ComponentProps<typeof Editor>["vault"]>;

/** An editor whose open note can be switched, like the workspace does. */
function setup(content: string) {
  let open: (n: Note) => void = () => {};
  const onLiveChange = vi.fn();
  function Host() {
    const [current, setCurrent] = useState(note("n1", content));
    open = setCurrent;
    return (
      <Editor
        note={current} notes={[]} mode="split" vault={vault} onLiveChange={onLiveChange}
        onModeChange={() => {}} onSave={() => {}} onRename={() => {}} onRenameCommit={() => {}}
        onCreateNote={() => {}} onNavigateToNote={() => {}}
      />
    );
  }
  const { container } = render(<Host />);
  return {
    onLiveChange,
    open: (n: Note) => act(() => open(n)),
    text: () => container.querySelector<HTMLTextAreaElement>(".editor-textarea")!.value,
    picture: async (name: string) => {
      const img = await waitFor(() => {
        const found = container.querySelector<HTMLImageElement>(`.attachment-image[alt="${name}"]`);
        if (!found) throw new Error(`${name} is not shown`);
        return found;
      });
      fireEvent.load(img);
      return img;
    },
  };
}

describe("images in the editor", () => {
  beforeEach(() => {
    list.mockReset().mockImplementation(async (id) => [att(id, "beds.png"), att(id, "hills.png")]);
    upload.mockReset().mockImplementation(async (id, file) => att(id, file.name));
  });

  it("inserts every image chosen with the button (#626)", async () => {
    const e = setup("Text");
    fireEvent.change(screen.getByTestId("insert-image"), { target: { files: [png("a.png"), png("b.png")] } });
    await waitFor(() => expect(e.text()).toMatch(/!\[\[b\.png\]\]/));
    expect(e.text()).toMatch(/!\[\[a\.png\]\]/);
  });

  it("leaves the next note alone when an upload finishes after switching (#630)", async () => {
    let finish: (a: Attachment) => void = () => {};
    upload.mockImplementation(() => new Promise((resolve) => (finish = resolve)));
    const e = setup("First");
    fireEvent.change(screen.getByTestId("insert-image"), { target: { files: [png("a.png")] } });
    await waitFor(() => expect(upload).toHaveBeenCalledWith("n1", expect.anything()));
    e.open(note("n2", "Second"));
    await act(async () => finish(att("n1", "a.png")));
    expect(e.text()).toBe("Second");
    expect(e.onLiveChange).not.toHaveBeenCalled();
  });

  it("writes a caption and a new width into the embed (#628)", async () => {
    const e = setup("![[beds.png]]");
    await e.picture("beds.png");
    fireEvent.click(await screen.findByRole("button", { name: "Add caption" }));
    const input = screen.getByRole("textbox", { name: "Caption for beds.png" });
    fireEvent.change(input, { target: { value: "South beds" } });
    fireEvent.blur(input);
    expect(e.text()).toBe("![[beds.png|South beds]]");
    fireEvent.keyDown(screen.getByRole("slider"), { key: "ArrowRight" });
    expect(e.text()).toMatch(/^!\[\[beds\.png\|South beds\|\d+\]\]$/);
  });

  it("sets and removes the cover (#629)", async () => {
    const e = setup("Hello");
    fireEvent.change(screen.getByTestId("cover-image"), { target: { files: [png("sky.png")] } });
    await waitFor(() => expect(e.text()).toBe('---\ncover: "[[sky.png]]"\n---\nHello'));
    fireEvent.click(await screen.findByRole("button", { name: "Remove cover" }));
    expect(e.text()).toBe("Hello");
  });

  it("opens an image full size (#627)", async () => {
    const e = setup("![[beds.png]]\n\n![[hills.png]]");
    fireEvent.click(await e.picture("beds.png"));
    expect(screen.getByRole("dialog", { name: "beds.png" })).toBeInTheDocument();
  });
});

describe("ImageViewer (#627)", () => {
  const image = (alt: string): ViewerImage => ({
    src: `blob:${alt}`, alt, caption: `About ${alt}`,
    rect: { left: 0, top: 0, width: 100, height: 50 }, natural: { width: 2000, height: 1000 },
  });

  it("walks through the images, zooms and closes from the keyboard", () => {
    const onClose = vi.fn();
    render(<ImageViewer images={[image("one"), image("two")]} start={0} onClose={onClose} />);
    const key = (k: string) => fireEvent.keyDown(screen.getByRole("dialog"), { key: k });
    key("ArrowLeft");
    expect(screen.getByText("About two")).toBeInTheDocument();
    key("+");
    expect(screen.getByText("140%")).toBeInTheDocument();
    key("ArrowRight");
    expect(screen.getByText("100%")).toBeInTheDocument();
    key("Escape");
    expect(onClose).toHaveBeenCalledOnce();
  });
});
