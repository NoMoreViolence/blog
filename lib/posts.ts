import { existsSync } from "fs";
import { readdir, readFile } from "fs/promises";
import matter from "gray-matter";
import path from "path";

const POSTS_DIR = "./public";

/** Korean characters (whitespace excluded) an unhurried reader covers in a minute. */
const CHARS_PER_MINUTE = 500;

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

export interface Post {
  slug: string;
  title: string;
  spoiler: string;
  tags: string[];
  /** yyyy-mm-dd, for <time dateTime> and ordering */
  iso: string;
  year: number;
  /** 1–12; also picks the post's colour */
  month: number;
  day: number;
  /** "수요일" */
  weekday: string;
  /** estimated reading time */
  minutes: number;
}

export function refineTags(tags: unknown): string[] {
  if (typeof tags !== "string") {
    return [];
  }
  return tags
    .split(",")
    .map((tag) => tag.trim())
    .filter((tag) => tag.length > 0);
}

function postFile(slug: string) {
  return path.join(POSTS_DIR, slug, "index.mdx");
}

function toText(value: unknown): string {
  return typeof value === "string" ? value : "";
}

/** Strips control characters some editors leave behind (backspace, group separator). */
function cleanContent(content: string) {
  return content.replaceAll("\b", "").replaceAll(String.fromCharCode(29), "");
}

/** Visible characters a reader actually reads: no whitespace, markup, or link targets. */
export function countChars(markdown: string): number {
  const text = markdown
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/<[^>]+>/g, "")
    .replace(/[#>*_`~|\\-]/g, "")
    .replace(/\s+/g, "");
  return Array.from(text).length;
}

/** A post is a non-underscored folder in `public/` that holds an `index.mdx`. */
export async function getPostSlugs(): Promise<string[]> {
  const entries = await readdir(POSTS_DIR, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
    .map((entry) => entry.name)
    .filter((slug) => existsSync(postFile(slug)));
}

async function readPost(slug: string) {
  const file = await readFile(postFile(slug), "utf8");
  const { content: raw, data } = matter(file);
  const content = cleanContent(raw);
  const date = new Date(toText(data.date));
  if (Number.isNaN(date.getTime())) {
    return undefined;
  }

  const post: Post = {
    slug,
    title: toText(data.title),
    spoiler: toText(data.spoiler),
    tags: refineTags(data.tags),
    iso: date.toISOString().slice(0, 10),
    year: date.getUTCFullYear(),
    month: date.getUTCMonth() + 1,
    day: date.getUTCDate(),
    weekday: `${WEEKDAYS[date.getUTCDay()]}요일`,
    minutes: Math.max(1, Math.round(countChars(content) / CHARS_PER_MINUTE)),
  };
  return { post, content };
}

/** Every dated post, newest first. */
export async function getPosts(): Promise<Post[]> {
  const slugs = await getPostSlugs();
  const sources = await Promise.all(slugs.map(readPost));
  return sources
    .flatMap((source) => (source ? [source.post] : []))
    .sort((a, b) => b.iso.localeCompare(a.iso) || a.slug.localeCompare(b.slug));
}

/** One post with its body and its neighbours in time. */
export async function getPost(slug: string) {
  const posts = await getPosts();
  const index = posts.findIndex((post) => post.slug === slug);
  if (index < 0) {
    return undefined;
  }
  const source = await readPost(slug);
  if (!source) {
    return undefined;
  }
  return {
    ...source,
    newer: posts[index - 1],
    older: posts[index + 1],
  };
}
