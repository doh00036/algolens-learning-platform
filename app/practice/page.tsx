import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { PracticeExplorer } from "@/components/practice-explorer";
import { PracticeProgressPanel } from "@/components/practice-progress-panel";
import { exercises } from "@/data/exercises";
import { getAllLessons } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Practice",
  description:
    "Reinforce algorithm understanding with short prompts and practice exercises inside AlgoLens."
};

export default async function PracticePage() {
  const lessons = await getAllLessons();
  const lessonIndex = lessons.map((lesson) => ({ slug: lesson.slug, title: lesson.title }));

  return (
    <div className="section-shell py-20">
      <SectionHeading
        eyebrow="Practice"
        title="Practice with real prompts, real shapes, and reference solutions"
        copy="These exercises connect DSA patterns to real systems (caching, rate limiting, analytics, pathfinding) while building interview-ready intuition."
      />

      <PracticeProgressPanel exercises={exercises} lessons={lessonIndex} />
      <PracticeExplorer exercises={exercises} lessons={lessonIndex} />
    </div>
  );
}
