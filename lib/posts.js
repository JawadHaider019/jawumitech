import crypto from "crypto";
import fs from "fs";
import path from "path";
import { getDb } from "@/lib/mongodb";

const COLLECTION = "posts";

function readFallbackPosts() {
  try {
    const file = path.join(process.cwd(), "data", "posts.json");
    if (!fs.existsSync(file)) return [];
    const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function serializePost(doc) {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return rest;
}

function cleanStr(val, maxLen = 500) {
  return String(val || "").trim().slice(0, maxLen);
}

function slugify(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function readPosts() {
  try {
    const db = await getDb();
    const docs = await db
      .collection(COLLECTION)
      .find({})
      .sort({ createdAt: -1 })
      .limit(200)
      .toArray();
    if (docs.length > 0) return docs.map(serializePost);
  } catch (err) {
    console.error("readPosts error:", err?.message || err);
  }
  return readFallbackPosts();
}

export async function getPublishedPosts() {
  try {
    const db = await getDb();
    const docs = await db
      .collection(COLLECTION)
      .find({ published: { $ne: false } })
      .sort({ createdAt: -1 })
      .limit(200)
      .toArray();
    if (docs.length > 0) return docs.map(serializePost);
  } catch (err) {
    console.error("getPublishedPosts error:", err?.message || err);
  }
  return readFallbackPosts().filter((p) => p.published !== false);
}

export async function getPostBySlug(slug) {
  const target = String(slug || "");
  try {
    const db = await getDb();
    const doc = await db
      .collection(COLLECTION)
      .findOne({ slug: target });
    if (doc) return serializePost(doc);
  } catch (err) {
    console.error("getPostBySlug error:", err?.message || err);
  }
  return readFallbackPosts().find((p) => p.slug === target) || null;
}

export async function createPost(input) {
  const db = await getDb();
  const baseSlug = slugify(input.slug || input.title) || `post-${Date.now()}`;
  const existing = await db.collection(COLLECTION).findOne({ slug: baseSlug });
  const finalSlug = existing
    ? `${baseSlug}-${Date.now().toString().slice(-4)}`
    : baseSlug;

  const rawContent = cleanStr(input.content, 20000);
  const blocks = rawContent
    .split(/\n\s*\n/)
    .map((b) => b.trim())
    .filter(Boolean);

  const sections = blocks.map((block, idx) => {
    const lines = block.split("\n");
    if (lines[0]?.startsWith("## ")) {
      return {
        heading: cleanStr(lines[0].replace(/^##\s+/, ""), 180),
        body: lines.slice(1).join(" ").trim(),
      };
    }
    return {
      heading: idx === 0 ? "Overview" : `Section 0${idx + 1}`,
      body: block,
    };
  });

  const wordCount = rawContent.split(/\s+/).filter(Boolean).length;
  const readTime = `${Math.max(2, Math.ceil(wordCount / 180))} min read`;

  const newPost = {
    id: crypto.randomUUID(),
    slug: finalSlug,
    title: cleanStr(input.title, 200),
    excerpt: cleanStr(input.excerpt, 400),
    category: cleanStr(input.category || "Engineering", 80),
    coverImage: cleanStr(input.coverImage || "/blog/ecommerce-cover.jpg", 300),
    readTime: cleanStr(input.readTime || readTime, 40),
    author: "Jawad Haider",
    authorRole: "Founder & Chief Systems Architect",
    published: true,
    featured: Boolean(input.featured),
    createdAt: new Date().toISOString(),
    sections:
      sections.length > 0
        ? sections
        : [{ heading: "Overview", body: cleanStr(input.excerpt, 400) }],
  };

  await db.collection(COLLECTION).insertOne({ ...newPost });
  return newPost;
}

export async function deletePost(id) {
  const db = await getDb();
  const result = await db.collection(COLLECTION).deleteOne({ id: String(id) });
  return result.deletedCount > 0;
}
