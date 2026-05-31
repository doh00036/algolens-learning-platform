import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LessonCard } from "@/components/lesson-card";
import { topics } from "@/data/site";
import { getAllLessons } from "@/lib/lessons";
import { toAbsoluteUrl } from "@/lib/site-config";

export function generateStaticParams() {
  return topics.map((topic) => ({ slug: topic.slug }));
}

export async function generateMetadata({
  params
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = topics.find((item) => item.slug === slug);

  if (!topic) {
    return {
      title: "Topic not found"
    };
  }

  return {
    title: topic.title,
    description: topic.description,
    alternates: {
      canonical: `/topics/${topic.slug}`
    },
    openGraph: {
      title: `${topic.title} | AlgoLens`,
      description: topic.description,
      url: toAbsoluteUrl(`/topics/${topic.slug}`)
    }
  };
}

export default async function TopicDetailPage({
  params
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = topics.find((item) => item.slug === slug);
  const lessons = await getAllLessons();

  if (!topic) {
    notFound();
  }

  const matchingLessons = lessons.filter((lesson) => {
    if (topic.title === "AI and Game Dev") {
      return lesson.category === "AI and Game Dev";
    }

    if (topic.title === "Interview Prep") {
      return lesson.category === "Interview Prep";
    }

    if (topic.title === "Real-World Systems") {
      return lesson.category === "Real-World Systems";
    }

    return lesson.category === "DSA Fundamentals";
  });

  return (
    <div className="section-shell py-20">
      <Link href="/topics" className="text-sm font-semibold text-teal hover:text-ink">
        Back to topics
      </Link>
      <div className="mt-8 rounded-[2rem] border border-teal/10 bg-white p-8 shadow-card md:p-12">
        <span className="eyebrow">Topic focus</span>
        <h1 className="font-heading mt-5 text-4xl font-semibold tracking-tight text-ink md:text-6xl">
          {topic.title}
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate">{topic.description}</p>
        <p className="mt-5 max-w-2xl text-base leading-7 text-ink/80">{topic.accent}</p>
      </div>

      <div className="mt-16">
        <h2 className="text-3xl font-semibold tracking-tight text-ink">Lessons in this track</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {matchingLessons.length > 0 ? (
            matchingLessons.map((lesson) => <LessonCard key={lesson.slug} lesson={lesson} />)
          ) : (
            <div className="rounded-[1.5rem] border border-dashed border-teal/20 bg-white p-8 text-slate">
              More lessons are planned for this track as the library expands.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
