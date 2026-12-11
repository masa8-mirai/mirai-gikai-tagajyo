// GitHub snapshot push cannot carry binary files, so runtime images are
// stored as base64 text under web/assets-b64/ and restored before build.
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const webRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = join(webRoot, "..");
const assetsDir = join(webRoot, "assets-b64");

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

for (const file of walk(assetsDir)) {
  if (!file.endsWith(".b64")) continue;
  const rel = relative(assetsDir, file).replace(/\.b64$/, "");
  const dest = join(repoRoot, rel);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, Buffer.from(readFileSync(file, "utf8").trim(), "base64"));
}
