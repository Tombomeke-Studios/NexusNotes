import { describe, it, expect } from "vitest";
import { clampView, fitImage, FITTED, MAX_ZOOM, zoomAt } from "./imageZoom";

const image = { width: 800, height: 600 };
const screen = { width: 1000, height: 700 };

describe("image viewer zoom (#627)", () => {
  it("keeps the point under the pointer in place", () => {
    const p = { x: 200, y: 100 };
    const v = zoomAt(FITTED, 3, p, image, screen);
    // The image point that was under p is (p - offset) / scale, before and after.
    expect((p.x - v.x) / v.scale).toBeCloseTo(200);
    expect((p.y - v.y) / v.scale).toBeCloseTo(100);
  });
  it("stays between fitted and the maximum, and centres again when zoomed out", () => {
    expect(zoomAt(FITTED, 100, { x: 0, y: 0 }, image, screen).scale).toBe(MAX_ZOOM);
    expect(zoomAt({ scale: 2, x: 300, y: 200 }, 0.1, { x: 0, y: 0 }, image, screen)).toEqual(FITTED);
  });
  it("lets the image move only as far as it overflows the screen", () => {
    expect(clampView({ scale: 2, x: 9999, y: -9999 }, image, screen)).toEqual({ scale: 2, x: 300, y: -250 });
  });
  it("fits large images and leaves small ones at their own size", () => {
    expect(fitImage({ width: 4000, height: 2000 }, screen)).toEqual({ width: 1000, height: 500 });
    expect(fitImage({ width: 64, height: 64 }, screen)).toEqual({ width: 64, height: 64 });
  });
});
