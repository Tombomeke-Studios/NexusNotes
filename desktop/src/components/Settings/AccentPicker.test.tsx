import { fireEvent, render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { AccentPicker } from "./AccentPicker";

describe("AccentPicker (#618)", () => {
  it("marks the current accent and reports a click", () => {
    const onChange = vi.fn();
    render(<AccentPicker value="mauve" onChange={onChange} />);
    expect(screen.getByRole("radio", { name: "Mauve" })).toHaveAttribute("aria-checked", "true");
    fireEvent.click(screen.getByRole("radio", { name: "Teal" }));
    expect(onChange).toHaveBeenCalledWith("teal");
  });

  it("moves with the arrow keys, wrapping around", () => {
    const onChange = vi.fn();
    render(<AccentPicker value="mauve" onChange={onChange} />);
    fireEvent.keyDown(screen.getByRole("radio", { name: "Mauve" }), { key: "ArrowLeft" });
    expect(onChange).toHaveBeenCalledWith("pink");
    expect(screen.getByRole("radio", { name: "Pink" })).toHaveFocus();
  });
});
