#!/usr/bin/env node
/**
 * Restore binary assets that are stored in this repository as base64 text
 * (web/assets-base64/*.b64, see manifest.json there).
 *
 * This runs before every build (web/package.json "prebuild" and "build",
 * and web/vercel.json "buildCommand") so a checkout containing only text
 * files still produces the hero/OGP/PWA-icon binaries. It is idempotent:
 * existing files are overwritten with the decoded bytes and every target
 * is verified against the SHA-256 recorded in the manifest.
 */
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const webDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const repoRoot = resolve(webDir, "..");
const assetsDir = join(webDir, "assets-base64");
const manifest = JSON.parse(
  readFileSync(join(assetsDir, "manifest.json"), "utf8"),
);

let restored = 0;
for (const asset of manifest.assets) {
  const base64 = readFileSync(join(assetsDir, asset.source), "utf8").replace(
    /\s+/g,
    "",
  );
  const bytes = Buffer.from(base64, "base64");
  const sha256 = createHash("sha256").update(bytes).digest("hex");
  if (sha256 !== asset.sha256) {
    console.error(
      `decode-assets: SHA-256 mismatch for ${asset.source}: ` +
        `expected ${asset.sha256}, got ${sha256}`,
    );
    process.exit(1);
  }
  for (const target of asset.targets) {
    const destination = join(repoRoot, target);
    mkdirSync(dirname(destination), { recursive: true });
    writeFileSync(destination, bytes);
    restored += 1;
    console.log(`decode-assets: restored ${target} (${bytes.length} bytes)`);
  }
}
console.log(`decode-assets: ${restored} file(s) restored and verified.`);
