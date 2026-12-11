// Decodes the base64-encoded pronunciation audio in audio-b64/ into
// public/audio/verbs/<word>.mp3, served by Next.js as static files.
// The MP3s are stored base64-encoded in the repo and decoded at build
// time (via the prebuild/predev npm hooks) so the app never depends on
// a device speech-synthesis voice or an external dictionary API.
// Run: node scripts/decode-audio.mjs
import { Buffer } from "node:buffer";
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const appDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const srcDir = join(appDir, "audio-b64");
const outDir = join(appDir, "public", "audio", "verbs");

mkdirSync(outDir, { recursive: true });

const files = readdirSync(srcDir).filter((f) => f.endsWith(".mp3.b64"));
for (const file of files) {
  const word = file.replace(/\.mp3\.b64$/, "");
  const b64 = readFileSync(join(srcDir, file), "utf8").trim();
  writeFileSync(join(outDir, `${word}.mp3`), Buffer.from(b64, "base64"));
}
