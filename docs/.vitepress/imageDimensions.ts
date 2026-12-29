import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

interface ImageDimensions {
  width: number;
  height: number;
}

const cache = new Map<string, ImageDimensions | null>();

function readPngDimensions(buf: Buffer): ImageDimensions | null {
  if (buf.length < 24 || buf.toString("ascii", 1, 4) !== "PNG") return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function readGifDimensions(buf: Buffer): ImageDimensions | null {
  if (buf.length < 10 || !buf.toString("ascii", 0, 6).startsWith("GIF8")) return null;
  return { width: buf.readUInt16LE(6), height: buf.readUInt16LE(8) };
}

function readJpegDimensions(buf: Buffer): ImageDimensions | null {
  if (buf.length < 4 || buf[0] !== 0xff || buf[1] !== 0xd8) return null;
  let offset = 2;
  while (offset + 9 < buf.length) {
    if (buf[offset] !== 0xff) {
      offset++;
      continue;
    }
    const marker = buf[offset + 1];
    if (marker === 0xd8 || marker === 0xd9 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
      continue;
    }
    const length = buf.readUInt16BE(offset + 2);
    if (
      (marker >= 0xc0 && marker <= 0xc3) ||
      (marker >= 0xc5 && marker <= 0xc7) ||
      (marker >= 0xc9 && marker <= 0xcb) ||
      (marker >= 0xcd && marker <= 0xcf)
    ) {
      return {
        height: buf.readUInt16BE(offset + 5),
        width: buf.readUInt16BE(offset + 7),
      };
    }
    if (length < 2) break;
    offset += 2 + length;
  }
  return null;
}

function readWebpDimensions(buf: Buffer): ImageDimensions | null {
  if (buf.length < 30 || buf.toString("ascii", 0, 4) !== "RIFF" || buf.toString("ascii", 8, 12) !== "WEBP") {
    return null;
  }
  const chunk = buf.toString("ascii", 12, 16);
  if (chunk === "VP8X" && buf.length >= 30) {
    const width = 1 + (buf[24] | (buf[25] << 8) | (buf[26] << 16));
    const height = 1 + (buf[27] | (buf[28] << 8) | (buf[29] << 16));
    return { width, height };
  }
  if (chunk === "VP8 " && buf.length >= 30) {
    return {
      width: buf.readUInt16LE(26) & 0x3fff,
      height: buf.readUInt16LE(28) & 0x3fff,
    };
  }
  if (chunk === "VP8L" && buf.length >= 25) {
    const bits = buf.readUInt32LE(21);
    return {
      width: (bits & 0x3fff) + 1,
      height: ((bits >> 14) & 0x3fff) + 1,
    };
  }
  return null;
}

export function getPublicImageDimensions(
  docsRoot: string,
  src: string,
  maxWidth?: number,
): ImageDimensions | null {
  if (!src || /^https?:\/\//i.test(src) || src.startsWith("data:")) return null;

  const cleanSrc = decodeURIComponent(src.split(/[?#]/)[0]).replace(/^\/+/, "");
  const filePath = resolve(docsRoot, "public", cleanSrc);

  let dims: ImageDimensions | null;
  if (cache.has(filePath)) {
    dims = cache.get(filePath) ?? null;
  } else if (!existsSync(filePath)) {
    cache.set(filePath, null);
    return null;
  } else {
    try {
      const buf = readFileSync(filePath);
      dims =
        readPngDimensions(buf) ??
        readJpegDimensions(buf) ??
        readWebpDimensions(buf) ??
        readGifDimensions(buf);
      cache.set(filePath, dims);
    } catch {
      cache.set(filePath, null);
      return null;
    }
  }

  if (!dims) return null;
  if (maxWidth && dims.width > maxWidth) {
    return {
      width: maxWidth,
      height: Math.round((dims.height * maxWidth) / dims.width),
    };
  }
  return dims;
}
