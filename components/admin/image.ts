/* Shrinks a photo in the browser before it is stored: at most 1600px wide,
   turned upright, location data removed. */
export type Picture = { src: string; width: number; height: number };
export async function shrink(file: File): Promise<Picture> {
  let bmp: ImageBitmap;
  try { bmp = await createImageBitmap(file); } catch { throw new Error("This file could not be read as an image. Use a JPG, PNG or WebP."); }
  const k = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const width = Math.max(1, Math.round(bmp.width * k)), height = Math.max(1, Math.round(bmp.height * k));
  const c = document.createElement("canvas");
  c.width = width; c.height = height;
  const g = c.getContext("2d")!;
  g.drawImage(bmp, 0, 0, width, height);
  let src = c.toDataURL("image/webp", 0.82);
  if (!src.startsWith("data:image/webp")) {
    /* Safari cannot write WebP. JPEG has no transparency, so put white behind. */
    g.globalCompositeOperation = "destination-over"; g.fillStyle = "#fff"; g.fillRect(0, 0, width, height);
    src = c.toDataURL("image/jpeg", 0.84);
  }
  bmp.close();
  return { src, width, height };
}
export const pictures = (l?: FileList | null) => [...(l ?? [])].filter((f) => f.type.startsWith("image/"));
