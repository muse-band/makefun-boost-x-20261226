// Boost X entrypoint: hand the house our POSTS.json, byte for byte.
// The scoring reads the posts themselves; this program only has to be
// deterministic, so it validates the list shape and copies it verbatim.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";

const raw = readFileSync(join(botDir, "POSTS.json"), "utf8");
const doc = JSON.parse(raw) as { posts?: unknown };
if (!Array.isArray(doc.posts) || doc.posts.length < 1 || doc.posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 posts");
}
for (const post of doc.posts) {
  if (typeof post !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`not an X post address: ${String(post)}`);
  }
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);
console.log(`boost entry ready: ${doc.posts.length} quote posts listed`);
