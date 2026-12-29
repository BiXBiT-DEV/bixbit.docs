import { existsSync, readdirSync } from "node:fs";
import { basename, extname, join, resolve } from "node:path";
import sharp from "sharp";

const RASTER_EXT_RE = /\.(png|jpe?g)$/i;
const SKIP_WEBP_FILES = /^og-docs(?:-[a-z]{2})?\.png$/i;

export function getWebpSrcIfLocalImage(docsRoot: string, src: string): string | null {
  if (!src || /^https?:\/\//i.test(src) || src.startsWith("data:")) return null;

  const [pathPart, suffix = ""] = src.split(/(?=[?#])/);
  if (!RASTER_EXT_RE.test(pathPart)) return null;

  const cleanRel = decodeURIComponent(pathPart).replace(/^\/+/, "");
  if (!cleanRel.startsWith("images/")) return null;

  const absPath = resolve(docsRoot, "public", cleanRel);
  if (!existsSync(absPath)) return null;

  return `${pathPart.replace(RASTER_EXT_RE, ".webp")}${suffix}`;
}

function collectRasterFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const results: string[] = [];

  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectRasterFiles(full));
    } else if (
      entry.isFile() &&
      RASTER_EXT_RE.test(extname(entry.name)) &&
      !SKIP_WEBP_FILES.test(basename(entry.name))
    ) {
      results.push(full);
    }
  }
  return results;
}

export async function generateDistWebpImages(outDir: string): Promise<void> {
  const imagesDir = resolve(outDir, "images");
  const files = collectRasterFiles(imagesDir);
  if (files.length === 0) return;

  const concurrency = 8;
  let index = 0;

  async function worker() {
    while (index < files.length) {
      const file = files[index++];
      const outPath = file.replace(RASTER_EXT_RE, ".webp");
      try {
        await sharp(file)
          .resize({ width: 1600, withoutEnlargement: true })
          .webp({ quality: 82, effort: 4 })
          .toFile(outPath);
      } catch (err) {
        console.warn(`[webp] Failed to convert ${file}:`, err);
      }
    }
  }

  await Promise.all(Array.from({ length: Math.min(concurrency, files.length) }, () => worker()));
}
