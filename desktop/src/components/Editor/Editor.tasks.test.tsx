import { describe, it, expect, vi } from "vitest";
import { render, fireEvent } from "@testing-library/react";
import { Editor } from "./Editor";
import type { Note } from "../../lib/types";

vi.mock("../../lib/api", async (importOriginal) => ({
  ...(await importOriginal<typeof import("../../lib/api")>()),
  attachments: { list: vi.fn().mockResolvedValue([]) },
}));

function setup() {
  const note = { id: "n1", vault_id: "v1", title: "Note", path: "", content: "- [x] one\n- [ ] two", checksum: "c" } as Note;
  const noop = () => {};
  const { container } = render(
    <Editor note={note} notes={[]} mode="preview" onModeChange={noop} onSave={noop} onLiveChange={noop}
      onRename={noop} onRenameCommit={noop} onCreateNote={noop} onNavigateToNote={noop} />,
  );
  return () => Array.from(container.querySelectorAll<HTMLInputElement>(".task-checkbox"));
}
const drawn = (boxes: HTMLInputElement[]) => boxes.map((b) => b.classList.contains("task-checkbox--draw"));

describe("ticking a task (#621)", () => {
  it("animates only the box that was just ticked, not the ones already done", () => {
    const boxes = setup();
    expect(drawn(boxes())).toEqual([false, false]);
    fireEvent.click(boxes()[1]);
    expect(boxes()[1].checked).toBe(true);
    expect(drawn(boxes())).toEqual([false, true]);
  });

  it("does not animate unticking", () => {
    const boxes = setup();
    fireEvent.click(boxes()[0]);
    expect(boxes()[0].checked).toBe(false);
    expect(drawn(boxes())).toEqual([false, false]);
  });
});
