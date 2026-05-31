import { cache } from "react";
import { promises as fs } from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { compileMDX } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import type { LessonCategory } from "@/data/site";
import { defaultTagsForLesson } from "@/data/lesson-tags";
import { mdxComponents } from "@/mdx-components";

const lessonsDirectory = path.join(process.cwd(), "content", "lessons");

export type LessonDifficulty = "Beginner" | "Intermediate";

export type LessonMeta = {
  slug: string;
  title: string;
  summary: string;
  difficulty: LessonDifficulty;
  category: LessonCategory;
  tags: string[];
  whyItMatters: string;
  visual: string[];
  useCase: string;
  realWorldExamples: string[];
  whenToUse: string[];
  pitfalls: string[];
  learningGoals?: string[];
  beginnerFocus?: string;
  intermediateFocus?: string;
  performanceNotes?: string[];
  codeExamples?: Array<{
    title: string;
    level: LessonDifficulty;
    scenario: string;
    code: string;
    explanation: string[];
  }>;
  realWorldCases?: Array<{
    title: string;
    description: string;
    whyItFits: string;
  }>;
  code: string;
  practice: string;
  takeaway: string;
  order: number;
  readingTimeMinutes: number;
};

export type Lesson = LessonMeta & {
  content: React.ReactNode;
};

async function readLessonFile(slug: string) {
  const fullPath = path.join(lessonsDirectory, `${slug}.mdx`);
  return fs.readFile(fullPath, "utf8");
}

function estimateReadingTime(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

export const getLessonSlugs = cache(async () => {
  const files = await fs.readdir(lessonsDirectory);
  return files.filter((file) => file.endsWith(".mdx")).map((file) => file.replace(/\.mdx$/, ""));
});

export const getAllLessons = cache(async (): Promise<LessonMeta[]> => {
  const slugs = await getLessonSlugs();

  const lessons = await Promise.all(
    slugs.map(async (slug) => {
      const source = await readLessonFile(slug);
      const { data, content } = matter(source);
      const category = (data as { category: LessonCategory }).category;
      const tags = defaultTagsForLesson(slug, category);
      return {
        ...(data as Omit<LessonMeta, "readingTimeMinutes" | "tags">),
        tags,
        readingTimeMinutes: estimateReadingTime(content)
      } satisfies LessonMeta;
    })
  );

  return lessons.sort((left, right) => left.order - right.order);
});

export const getLessonBySlug = cache(async (slug: string): Promise<Lesson | null> => {
  try {
    const source = await readLessonFile(slug);
    const { content, frontmatter } = await compileMDX<LessonMeta>({
      source,
      components: mdxComponents,
      options: {
        parseFrontmatter: true,
        mdxOptions: {
          remarkPlugins: [remarkGfm]
        }
      }
    });

    return {
      ...frontmatter,
      tags: defaultTagsForLesson(slug, frontmatter.category),
      readingTimeMinutes: estimateReadingTime(source),
      content
    };
  } catch {
    return null;
  }
});
