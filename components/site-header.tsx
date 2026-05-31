import Link from "next/link";
import { navLinks } from "@/data/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-teal/10 bg-[#f7fbfa]/90 backdrop-blur">
      <div className="section-shell flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-semibold tracking-tight text-ink">
          AlgoLens
        </Link>

        <nav className="hidden items-center gap-6 text-sm text-slate md:flex">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href} className="hover:text-teal">
              {link.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/topics"
          className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white hover:bg-teal"
        >
          Start Learning
        </Link>
      </div>
    </header>
  );
}
