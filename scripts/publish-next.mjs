#!/usr/bin/env node
/**
 * Publish the next approved article.
 *
 * Reads the first file in content-queue/approved/ (sorted by filename), turns
 * it into a Post object and inserts it at the end of the posts array in
 * src/content/posts.ts, then deletes the queue file.
 *
 * Usage: node scripts/publish-next.mjs [--dry-run]
 * Prints the published slug, or "queue empty" when there is nothing to do.
 */
import { readFileSync, writeFileSync, readdirSync, unlinkSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const queueDir = join(root, "content-queue", "approved");
const postsPath = join(root, "src", "content", "posts.ts");
const dryRun = process.argv.includes("--dry-run");

const esc = (s) => s.replace(/\\/g, "\\\\").replace(/"/g, '\\"');

function blockToTs(block) {
  const t = block.type;
  if (t === "p" || t === "h2" || t === "h3") {
    return `      {\n        type: "${t}",\n        text: "${esc(block.text)}",\n      },`;
  }
  if (t === "ul" || t === "ol") {
    const items = block.items.map((i) => `          "${esc(i)}",`).join("\n");
    return `      {\n        type: "${t}",\n        items: [\n${items}\n        ],\n      },`;
  }
  if (t === "note") {
    return `      {\n        type: "note",\n        title: "${esc(block.title)}",\n        text: "${esc(block.text)}",\n      },`;
  }
  if (t === "link") {
    return `      {\n        type: "link",\n        title: "${esc(block.title)}",\n        text: "${esc(block.text)}",\n        href: "${esc(block.href)}",\n      },`;
  }
  throw new Error(`unknown block type: ${t}`);
}

function postToTs(p) {
  const required = ["slug", "title", "description", "category", "date", "modified", "readingMinutes", "icon", "accent", "relatedService", "blocks"];
  for (const key of required) {
    if (p[key] === undefined) throw new Error(`missing field ${key} in ${p.slug ?? "?"}`);
  }
  const faqs = Array.isArray(p.faqs) && p.faqs.length > 0
    ? [
        "    faqs: [",
        ...p.faqs.map(
          (f) => `      { q: "${esc(f.q)}", a: "${esc(f.a)}" },`,
        ),
        "    ],",
      ]
    : [];
  return [
    "  {",
    `    slug: "${p.slug}",`,
    `    title: "${esc(p.title)}",`,
    "    description:",
    `      "${esc(p.description)}",`,
    `    category: "${p.category}",`,
    `    date: "${p.date}",`,
    `    modified: "${p.modified}",`,
    `    readingMinutes: ${p.readingMinutes},`,
    `    icon: "${p.icon}",`,
    `    accent: "${p.accent}",`,
    `    relatedService: "${p.relatedService}",`,
    "    blocks: [",
    p.blocks.map(blockToTs).join("\n"),
    "    ],",
    ...faqs,
    "  },",
  ].join("\n");
}

if (!existsSync(queueDir)) {
  console.log("queue empty (no content-queue/approved directory)");
  process.exit(0);
}

const files = readdirSync(queueDir).filter((f) => f.endsWith(".json")).sort();
if (files.length === 0) {
  console.log("queue empty");
  process.exit(0);
}

const file = files[0];
const post = JSON.parse(readFileSync(join(queueDir, file), "utf8"));
let source = readFileSync(postsPath, "utf8");

if (source.includes(`slug: "${post.slug}"`)) {
  console.log(`already published: ${post.slug} (removing queue file)`);
  if (!dryRun) unlinkSync(join(queueDir, file));
  process.exit(0);
}

const marker = "];\n\nexport const getPostBySlug";
if (!source.includes(marker)) throw new Error("could not find the end of the posts array");
source = source.replace(marker, postToTs(post) + "\n" + marker);

if (!dryRun) {
  writeFileSync(postsPath, source);
  unlinkSync(join(queueDir, file));
}
console.log(`published ${post.slug} from ${file}`);
