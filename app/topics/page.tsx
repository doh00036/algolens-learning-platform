import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { TopicsExplorer } from "@/components/topics-explorer";
import { TopicCard } from "@/components/topic-card";
import { topics } from "@/data/site";
import { getAllLessons } from "@/lib/lessons";

export const metadata: Metadata = {
  title: "Topics",
  description:
    "Explore AlgoLens lessons by topic, difficulty, interview prep, real-world systems, AI, and game development."
};

export default async function TopicsPage() {
  const lessons = await getAllLessons();

  return (
    <div className="section-shell py-20">
      <SectionHeading
        eyebrow="Topic library"
        title="Explore AlgoLens by learning path or by lesson"
        copy="This first version keeps the library focused so the experience feels curated instead of overwhelming."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        {topics.map((topic) => (
          <TopicCard key={topic.slug} topic={topic} />
        ))}
      </div>

      <div className="mt-20">
        <SectionHeading
          eyebrow="Lessons"
          title="Current lesson collection"
          copy="Browse the growing library by topic, difficulty, or a quick search when you already know what you want to learn."
        />
        <TopicsExplorer lessons={lessons} />
      </div>
    </div>
  );
}
