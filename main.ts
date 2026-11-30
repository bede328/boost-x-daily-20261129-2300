// Boost X daily 2300 — entry program.
//
// Reads POSTS.json (the four quote posts published from @Movinfxt for
// competition boost-x-daily-20261129-2300), validates every entry, and copies
// the list to /output/POSTS.json, verifying the copy by reading it back.
// Node 22, standard library only. Deterministic: the same input always
// produces the same output bytes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(repoRoot, "POSTS.json");
const outputDir = "/output";
const outputPath = join(outputDir, "POSTS.json");

// An X post address is https://x.com/<handle>/status/<digits>.
// Parse it with the URL class so a malformed address fails loudly instead
// of slipping through a loose string check.
function parsePostUrl(value: unknown, index: number): string {
  if (typeof value !== "string") {
    throw new Error(`POSTS.json posts[${index}] is not a string`);
  }
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`POSTS.json posts[${index}] is not a valid URL: ${value}`);
  }
  if (url.protocol !== "https:" || url.hostname !== "x.com") {
    throw new Error(
      `POSTS.json posts[${index}] must be an https://x.com URL: ${value}`,
    );
  }
  // A canonical post address carries no query string or fragment; refuse
  // them so the list handed in is exactly what X shows for the post.
  if (url.search !== "" || url.hash !== "") {
    throw new Error(
      `POSTS.json posts[${index}] must not carry a query or fragment: ${value}`,
    );
  }
  const parts = url.pathname.split("/").filter((part) => part.length > 0);
  if (
    parts.length !== 3 ||
    parts[1] !== "status" ||
    !/^[0-9]+$/.test(parts[2])
  ) {
    throw new Error(
      `POSTS.json posts[${index}] must look like https://x.com/<handle>/status/<id>: ${value}`,
    );
  }
  return value;
}

const parsed: unknown = JSON.parse(readFileSync(sourcePath, "utf8"));
if (
  typeof parsed !== "object" ||
  parsed === null ||
  !Array.isArray((parsed as { posts?: unknown }).posts)
) {
  throw new Error('POSTS.json must be an object with a "posts" array');
}
const rawPosts = (parsed as { posts: unknown[] }).posts;
if (rawPosts.length === 0 || rawPosts.length > 4) {
  throw new Error(
    `POSTS.json must list 1 to 4 posts, got ${rawPosts.length}`,
  );
}
const posts = rawPosts.map((post, index) => parsePostUrl(post, index));

// A post named twice counts once for the house, so refuse duplicates here:
// two addresses with the same status id are the same post, even if the
// handle part differs.
const seenIds = new Set<string>();
for (const post of posts) {
  const id = new URL(post).pathname.split("/")[3];
  if (seenIds.has(id)) {
    throw new Error(`POSTS.json names post ${id} more than once`);
  }
  seenIds.add(id);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, JSON.stringify({ posts }, null, 2) + "\n", "utf8");

// Read the copy back and confirm it holds exactly the validated list.
const roundTrip: unknown = JSON.parse(readFileSync(outputPath, "utf8"));
if (
  typeof roundTrip !== "object" ||
  roundTrip === null ||
  JSON.stringify((roundTrip as { posts?: unknown }).posts) !==
    JSON.stringify(posts)
) {
  throw new Error(`Verification failed: ${outputPath} does not match POSTS.json`);
}
console.log(`Wrote ${posts.length} validated post URLs to ${outputPath}`);
