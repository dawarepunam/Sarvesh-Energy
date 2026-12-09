import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[1280px] flex-col items-center justify-center px-5 py-20 text-center">
      <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#9a7b3e] uppercase">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-[#121312] md:text-5xl">
        The requested page could not be found
      </h1>
      <p className="mt-4 max-w-lg text-base text-[#464844]">
        The resource may have moved or the URL address may be incorrect.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-[#121312] px-5 py-3 text-sm font-semibold text-[#faf8f3] transition hover:bg-[#c8a45d] hover:text-[#121312]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center rounded-md border border-[#e4dec9] bg-[#f2ede4] px-5 py-3 text-sm font-semibold text-[#121312] transition hover:border-[#c8a45d]"
        >
          Explore Projects
        </Link>
      </div>
    </section>
  );
}
