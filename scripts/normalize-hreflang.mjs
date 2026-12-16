// Next.js 16 serialises metadata alternates as `hrefLang="…"` (camelCase).
// HTML attribute names are case-insensitive for browsers, but the frozen
// acceptance contract (i18n-spec.md §6.2) greps the literal lowercase string
// `hreflang="`. Normalise the static export after `next build` so both the
// browser and the acceptance commands see the expected markup.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, extname } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = fileURLToPath(new URL("../out/", import.meta.url));

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.isFile() && extname(entry.name) === ".html") yield path;
  }
}

let changed = 0;
for await (const file of htmlFiles(OUT)) {
  const source = await readFile(file, "utf8");
  let normalised = source.replace(/hrefLang="/g, 'hreflang="');
  // The global 404 has no root layout (two root layouts in route groups), so
  // Next emits a bare <html>. Restore the pre-i18n language declaration.
  if (file.endsWith("404.html") && normalised.includes("<html>")) {
    normalised = normalised.replace("<html>", '<html lang="en">');
  }
  if (normalised !== source) {
    await writeFile(file, normalised, "utf8");
    changed += 1;
  }
}
console.log(`[i18n] normalised hrefLang casing in ${changed} HTML file(s)`);
