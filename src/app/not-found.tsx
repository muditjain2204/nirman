import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="editorial-grid-lines flex min-h-[75vh] items-center bg-[#130c08] py-20 text-[#f7f5f0]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <span className="font-mono text-xs tracking-[0.16em] text-[#ff633e] uppercase">
          Error 404 · Page Not Found
        </span>
        <h1 className="mt-4 font-display text-7xl leading-[0.88] tracking-tight text-[#f7f5f0] uppercase sm:text-9xl">
          Off the grid.
        </h1>
        <p className="mt-5 max-w-lg text-base leading-relaxed text-[#a69f96]">
          The page you are looking for has moved or does not exist. Explore our core
          services, sample work, or start a conversation with Nirman Studio.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#f24e1e] px-6 py-3 text-sm font-semibold text-[#f7f5f0] transition-colors hover:bg-[#ff633e]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-medium text-[#f7f5f0] transition-colors hover:border-[#ff633e]"
          >
            <span>Explore Our Work</span>
            <ArrowUpRight className="h-4 w-4 text-[#ff633e]" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
