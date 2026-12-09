// Boost X Daily entry program (Node 22, standard library only).
// The four X quote posts listed in POSTS.json are the entry; this program
// validates that list and copies it, byte for byte, to the output directory.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const root = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsPath = join(root, "POSTS.json");

const parsed = JSON.parse(readFileSync(postsPath, "utf8"));
if (!parsed || !Array.isArray(parsed.posts)) {
  throw new Error('POSTS.json must be of the form {"posts": [...]}');
}
if (parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must name 1 to 4 posts");
}
for (const url of parsed.posts) {
  if (typeof url !== "string" || !url.startsWith("https://x.com/")) {
    throw new Error(`not an X post URL: ${url}`);
  }
}
mkdirSync(outDir, { recursive: true });
copyFileSync(postsPath, join(outDir, "POSTS.json"));
console.log(`copied ${parsed.posts.length} post URL(s) to ${join(outDir, "POSTS.json")}`);
