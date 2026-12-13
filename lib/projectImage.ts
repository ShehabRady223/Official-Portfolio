import fs from "node:fs";
import path from "node:path";

const EXT = ["png", "jpg", "jpeg", "webp", "avif"];
const pub = () => path.join(process.cwd(), "public");
const exists = (rel: string) => fs.existsSync(path.join(pub(), rel));

export const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Returns a /public path if the project has an image, otherwise null (a mockup is shown). */
export function resolveProjectImage(title: string, explicit?: string): string | null {
  if (explicit && exists(explicit)) return explicit;
  for (const e of EXT) {
    const rel = `/projects/${slugify(title)}.${e}`;
    if (exists(rel)) return rel;
  }
  return null;
}
