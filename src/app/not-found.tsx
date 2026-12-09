import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-[1280px] flex-col items-center justify-center px-5 py-20 text-center">
      <p className="font-mono text-xs font-semibold tracking-[0.2em] text-[#277957] uppercase">
        404 — Page Not Found
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold text-[#0f1412] md:text-5xl">
        The requested page could not be found
      </h1>
      <p className="mt-4 max-w-lg text-base text-[#33403a]">
        The resource may have moved, been unpublished in Strapi, or the address may be incorrect.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-lg bg-[#0c291e] px-5 py-3 text-sm font-semibold text-[#faf9f6] transition hover:bg-[#133c2c]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return Home</span>
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center rounded-lg border border-[#e2ded3] bg-[#f2f0ea] px-5 py-3 text-sm font-semibold text-[#0f1412] transition hover:border-[#0c291e]"
        >
          Explore Projects
        </Link>
      </div>
    </section>
  );
}
