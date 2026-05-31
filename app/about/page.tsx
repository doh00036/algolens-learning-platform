import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "About AlgoLens",
  description:
    "Learn why AlgoLens exists and how it teaches algorithms through real systems, visuals, AI, and game development."
};

export default function AboutPage() {
  return (
    <div className="section-shell py-20">
      <SectionHeading
        eyebrow="About AlgoLens"
        title="A friendlier way to learn algorithms"
        copy="AlgoLens was shaped around one belief: algorithms become easier to learn when they feel visual, practical, and connected to systems people actually care about."
      />

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <article className="rounded-[1.75rem] border border-teal/10 bg-white p-8 shadow-card">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">Why this product exists</h2>
          <p className="mt-4 text-base leading-8 text-slate">
            Many learners can repeat a definition but still do not really understand the idea. The
            mission here is to close that gap with cleaner explanations, stronger visuals, and
            examples from software systems, AI, and game development.
          </p>
        </article>

        <article className="rounded-[1.75rem] border border-teal/10 bg-white p-8 shadow-card">
          <h2 className="text-2xl font-semibold tracking-tight text-ink">What makes it different</h2>
          <p className="mt-4 text-base leading-8 text-slate">
            AlgoLens is not trying to be a giant question bank on day one. The first release is
            intentionally focused on strong lesson structure, practical use cases, and a visual
            identity that makes difficult ideas feel more approachable.
          </p>
        </article>
      </div>
    </div>
  );
}
