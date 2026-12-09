import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[1280px] flex-col items-center justify-center px-5 py-20 text-center">
      <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#558b2f] uppercase">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-[#08291a] md:text-5xl">
        The requested page could not be found
      </h1>
      <p className="mt-4 max-w-lg text-base text-[#464844]">
        The resource may have moved or the URL address may be incorrect.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md bg-[#08291a] px-5 py-3 text-sm font-semibold text-[#f9faf8] transition hover:bg-[#8bc34a] hover:text-[#08291a]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center rounded-md border border-[#dce5d8] bg-[#f1f5ef] px-5 py-3 text-sm font-semibold text-[#08291a] transition hover:border-[#8bc34a]"
        >
          Explore Projects
        </Link>
      </div>
    </section>
  );
}
