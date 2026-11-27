import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { cacheLife } from "next/cache";

/** Read a file from /public and return it as a data URL for use inside ImageResponse. */
export async function publicImage(path: string) {
  "use cache";
  cacheLife("max");
  const data = await readFile(join(process.cwd(), "public", path));
  const ext = path.split(".").pop()?.toLowerCase();
  const mime = ext === "png" ? "image/png" : ext === "webp" ? "image/webp" : "image/jpeg";
  return `data:${mime};base64,${data.toString("base64")}`;
}

export const ogSize = { width: 1200, height: 630 };

/** Font files as base64 (cache-safe), read once. */
async function fontBase64(weight: number) {
  "use cache";
  cacheLife("max");
  const data = await readFile(join(process.cwd(), "src/assets/fonts", `Inter-${weight}.woff`));
  return data.toString("base64");
}

/** Inter (regular / bold / extra-bold) for ImageResponse – same typeface as the site. */
export async function ogFonts() {
  const toArrayBuffer = (b64: string) => {
    const buf = Buffer.from(b64, "base64");
    return buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) as ArrayBuffer;
  };
  const [r, b, xb] = await Promise.all([fontBase64(400), fontBase64(700), fontBase64(800)]);
  return [
    { name: "Inter", data: toArrayBuffer(r), weight: 400 as const, style: "normal" as const },
    { name: "Inter", data: toArrayBuffer(b), weight: 700 as const, style: "normal" as const },
    { name: "Inter", data: toArrayBuffer(xb), weight: 800 as const, style: "normal" as const },
  ];
}

export const brand = {
  navy: "#0a1b2d",
  accent: "#34d399",
  slate: "#cbd5e1",
};
