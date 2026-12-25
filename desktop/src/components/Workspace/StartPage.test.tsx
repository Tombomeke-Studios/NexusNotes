import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { StartPage } from "./StartPage";
import type { Note } from "../../lib/types";

const note = { id: "n1", title: "Garden plan", path: "Garden", content: "# Garden plan\n\nSow garlic.", updated_at: "2026-01-01" } as Note;

function setup(extra: Partial<React.ComponentProps<typeof StartPage>> = {}) {
  const props = {
    vaultName: "Homestead", notes: [note], recentIds: [], loading: false,
    onOpenNote: vi.fn(), onSearch: vi.fn(), onCreateNote: vi.fn(), onOpenDaily: vi.fn(), ...extra,
  };
  render(<StartPage {...props} />);
  return props;
}

describe("StartPage (#619)", () => {
  it("opens a note from its card", () => {
    const { onOpenNote } = setup();
    expect(screen.getByText("1 note in Homestead")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Garden plan.*Sow garlic\./ }));
    expect(onOpenNote).toHaveBeenCalledWith("n1");
  });

  it("runs the quick actions", () => {
    const p = setup();
    fireEvent.click(screen.getByRole("button", { name: /Create a note/ }));
    fireEvent.click(screen.getByRole("button", { name: /daily note/ }));
    expect(p.onCreateNote).toHaveBeenCalledOnce();
    expect(p.onOpenDaily).toHaveBeenCalledOnce();
  });

  it("shows no cards for an empty vault or while notes load", () => {
    setup({ notes: [] });
    expect(screen.queryByRole("region", { name: "Continue" })).toBeNull();
    setup({ loading: true });
    expect(screen.queryByRole("region", { name: "Continue" })).toBeNull();
  });
});
