import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";
import { CURRICULUM } from "./chapters";

export interface ChapterFrontmatter {
  title: string;
  part: number;
  slug: string;
  description: string;
  tags: string[];
  hasCode: boolean;
  estimatedMinutes: number;
}

export interface Heading {
  id: string;
  text: string;
  level: number;
}

export interface LoadedChapter {
  frontmatter: ChapterFrontmatter;
  content: string;
  headings: Heading[];
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function extractHeadings(content: string): Heading[] {
  const headings: Heading[] = [];
  for (const line of content.split("\n")) {
    const match = line.match(/^(#{2,4})\s+(.+)$/);
    if (match) {
      const level = match[1].length;
      const text = match[2].replace(/\*\*/g, "").replace(/`/g, "").trim();
      headings.push({ id: slugifyHeading(text), text, level });
    }
  }
  return headings;
}

function getPartNumber(slug: string): number | null {
  for (const part of CURRICULUM) {
    if (part.chapters.some((c) => c.slug === slug)) return part.number;
  }
  return null;
}

async function readMdxFile(
  locale: string,
  partNumber: number,
  slug: string
): Promise<string | null> {
  // Statically prefix with 'content/' so Turbopack doesn't trace the whole project
  const fullPath = path.join(
    process.cwd(),
    "content",
    locale,
    `part-${partNumber}`,
    `${slug}.mdx`
  );
  try {
    return await fs.readFile(fullPath, "utf-8");
  } catch {
    return null;
  }
}

export async function loadChapter(
  slug: string,
  locale: string
): Promise<LoadedChapter | null> {
  const partNumber = getPartNumber(slug);
  if (partNumber === null) return null;

  let raw = await readMdxFile(locale, partNumber, slug);

  // Fall back to English if locale file missing
  if (!raw && locale !== "en") {
    raw = await readMdxFile("en", partNumber, slug);
  }

  if (!raw) return null;

  const { data, content } = matter(raw);
  return {
    frontmatter: data as ChapterFrontmatter,
    content,
    headings: extractHeadings(content),
  };
}
