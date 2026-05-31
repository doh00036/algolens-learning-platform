import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="border-t border-teal/10 bg-white/70">
      <div className="section-shell flex flex-col gap-8 py-10 md:flex-row md:items-end md:justify-between">
        <div className="max-w-md">
          <p className="text-2xl font-semibold tracking-tight text-ink">AlgoLens</p>
          <p className="mt-3 text-sm leading-6 text-slate">
            Visual algorithm learning through real-life examples, practical coding, and memorable
            mental models.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-slate">
          <Link href="/topics" className="hover:text-teal">
            Topics
          </Link>
          <Link href="/learning-paths" className="hover:text-teal">
            Learning Paths
          </Link>
          <Link href="/practice" className="hover:text-teal">
            Practice
          </Link>
          <Link href="/about" className="hover:text-teal">
            About
          </Link>
        </div>
      </div>
    </footer>
  );
}
