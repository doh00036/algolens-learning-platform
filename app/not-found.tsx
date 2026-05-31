import Link from "next/link";

export default function NotFoundPage() {
  return (
    <div className="section-shell py-28">
      <div className="mx-auto max-w-3xl rounded-[2rem] border border-teal/10 bg-white p-10 text-center shadow-card md:p-14">
        <span className="eyebrow">Page not found</span>
        <h1 className="font-heading mt-6 text-4xl font-semibold tracking-tight text-ink md:text-6xl">
          This lesson wandered off the map.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate">
          The page you tried to open does not exist yet, or the link changed while the library was
          growing.
        </p>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/topics"
            className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white hover:bg-teal"
          >
            Browse topics
          </Link>
          <Link
            href="/"
            className="rounded-full border border-teal/20 bg-white px-6 py-3 text-sm font-semibold text-ink hover:border-teal/40 hover:text-teal"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}
