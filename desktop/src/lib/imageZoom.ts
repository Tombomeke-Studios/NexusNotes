/** Zoom and pan of the image viewer (#627): scale 1 = fitted, x/y = offset from the centre. */
export interface View {
  scale: number;
  x: number;
  y: number;
}

export const FITTED: View = { scale: 1, x: 0, y: 0 };
export const MAX_ZOOM = 8;

interface Size {
  width: number;
  height: number;
}

/** Keeps the image from being dragged out of sight: it can move only as far as it overflows. */
export function clampView(view: View, image: Size, screen: Size): View {
  const reach = (length: number, room: number) => Math.max(0, (length * view.scale - room) / 2);
  const limit = (v: number, max: number) => Math.min(max, Math.max(-max, v)) || 0;
  return {
    scale: view.scale,
    x: limit(view.x, reach(image.width, screen.width)),
    y: limit(view.y, reach(image.height, screen.height)),
  };
}

/** Zooms by `factor`, keeping the point under the pointer (from the centre) where it is. */
export function zoomAt(view: View, factor: number, point: { x: number; y: number }, image: Size, screen: Size): View {
  const scale = Math.min(MAX_ZOOM, Math.max(1, view.scale * factor));
  const k = scale / view.scale;
  return clampView({ scale, x: point.x - (point.x - view.x) * k, y: point.y - (point.y - view.y) * k }, image, screen);
}

/** The size an image gets when fitted: never larger than its own pixels. */
export function fitImage(natural: Size, room: Size): Size {
  const k = Math.min(1, room.width / (natural.width || 1), room.height / (natural.height || 1));
  return { width: natural.width * k, height: natural.height * k };
}
