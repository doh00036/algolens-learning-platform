import type { Metadata } from "next";
import Link from "next/link";
import { HeroVisual } from "@/components/hero-visual";
import { LessonCard } from "@/components/lesson-card";
import { SectionHeading } from "@/components/section-heading";
import { TopicCard } from "@/components/topic-card";
import { differentiators, topics, valueStrip } from "@/data/site";
import { getAllLessons } from "@/lib/lessons";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: siteConfig.title,
  description: siteConfig.description
};

export default async function HomePage() {
  const lessons = await getAllLessons();
  const pathfinding = lessons.find((lesson) => lesson.slug === "pathfinding-in-games");
  const featuredLessons = pathfinding
    ? lessons.slice(0, 5).concat(pathfinding)
    : lessons.slice(0, 6);

  return (
    <div>
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(15,118,110,0.16),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(245,158,11,0.18),transparent_30%)]" />
        <div className="section-shell relative grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="eyebrow">Algorithms, made clear</span>
            <h1 className="font-heading mt-6 max-w-3xl text-5xl font-semibold tracking-tight text-ink md:text-7xl">
              Learn algorithms by seeing where they are actually used.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate md:text-xl">
              AlgoLens is a visual learning platform that teaches data structures and algorithms
              through real-world systems, coding practice, AI, and game development.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/topics"
                className="rounded-full bg-ink px-6 py-3 text-center text-sm font-semibold text-white hover:bg-teal"
              >
                Start Learning
              </Link>
              <Link
                href="/learning-paths"
                className="rounded-full border border-teal/20 bg-white px-6 py-3 text-center text-sm font-semibold text-ink hover:border-teal/40 hover:text-teal"
              >
                Explore Topics
              </Link>
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      <section className="section-shell pb-10">
        <div className="grid gap-4 rounded-[1.75rem] border border-teal/10 bg-white/80 p-5 shadow-card md:grid-cols-4">
          {valueStrip.map((item) => (
            <div key={item} className="rounded-2xl bg-mist px-4 py-4 text-sm font-semibold text-ink">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <span className="eyebrow">Why it exists</span>
            <h2 className="section-title mt-5">Algorithms are often taught the wrong way.</h2>
          </div>
          <div className="grid gap-5">
            <p className="section-copy max-w-none">
              Too many resources make algorithms feel abstract, memorization-heavy, and disconnected
              from real software. AlgoLens helps you understand the ideas clearly through visuals,
              practical examples, and step-by-step lessons.
            </p>
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ["Dry theory", "Visual understanding"],
                ["Memorization", "Practical intuition"],
                ["Isolated problems", "Real-world context"]
              ].map(([from, to]) => (
                <div key={from} className="rounded-[1.5rem] border border-teal/10 bg-white p-5 shadow-card">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate">{from}</p>
                  <p className="mt-4 text-lg font-semibold text-teal">{to}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Core pillars"
            title="Learn through the topics that matter"
            copy="The platform is designed to be broad enough for real growth, but still focused around practical algorithm understanding."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {topics.map((topic) => (
              <TopicCard key={topic.slug} topic={topic} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="How it works"
            title="Every lesson is built for clarity"
            copy="Each page follows the same learning rhythm so users know what to expect and can focus on the idea itself."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-5">
            {[
              ["01", "Understand the concept", "Start with a simple explanation in plain language."],
              ["02", "See how it works", "Follow visuals and step-by-step walkthroughs."],
              ["03", "Connect it to real life", "Discover where the algorithm appears in real systems."],
              ["04", "Study the code", "Learn from clean, beginner-friendly implementations."],
              ["05", "Practice the idea", "Reinforce what you learned with a small challenge."]
            ].map(([number, title, text]) => (
              <div key={number} className="rounded-[1.5rem] border border-teal/10 bg-white p-5 shadow-card">
                <span className="text-sm font-semibold uppercase tracking-[0.2em] text-teal">{number}</span>
                <h3 className="mt-5 text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Featured lessons"
            title="Start with these lessons"
            copy="The first wave mixes foundational DSA with one standout creative example so the product feels both practical and exciting."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {featuredLessons.map((lesson) => (
              <LessonCard key={lesson.slug} lesson={lesson} />
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <SectionHeading
            eyebrow="Why AlgoLens"
            title="Built for understanding, not just memorization"
            copy="The product direction is intentionally different from dry textbooks and endless question banks."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {differentiators.map((item) => (
              <div key={item.title} className="rounded-[1.75rem] bg-ink p-6 text-white shadow-card">
                <h3 className="text-2xl font-semibold tracking-tight">{item.title}</h3>
                <p className="mt-4 text-sm leading-6 text-white/75">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="section-shell">
          <div className="rounded-[2rem] border border-teal/10 bg-white p-8 shadow-card md:p-12">
            <span className="eyebrow">Mission</span>
            <h2 className="section-title mt-5">Understand algorithms, not just memorize them.</h2>
            <p className="section-copy mt-5 max-w-3xl">
              AlgoLens exists to make algorithms less intimidating and more meaningful. Whether
              you&apos;re studying for interviews, learning computer science, or exploring AI and game
              development, this platform is built to show why these ideas matter.
            </p>
          </div>
        </div>
      </section>

      <section className="pb-24 pt-4">
        <div className="section-shell">
          <div className="rounded-[2rem] bg-[linear-gradient(135deg,#10212c,#0f766e)] px-8 py-14 text-center text-white shadow-card md:px-14">
            <h2 className="font-heading mx-auto max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">
              Start learning algorithms in a way that finally makes sense.
            </h2>
            <Link
              href="/topics"
              className="mt-8 inline-flex rounded-full bg-white px-6 py-3 text-sm font-semibold text-ink hover:bg-mist"
            >
              Browse Lessons
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
